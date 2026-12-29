#!/usr/bin/env node
// scripts/seed-db.mjs — 把 seeds/*.json（DB 快照形状）upsert 到目标 PG。
//
// saas 家族姊妹脚本（saas-identity-platform-shared/scripts/seed-db.mjs）语义为
// TRUNCATE 全量重灌，与本脚本 upsert 幂等不同，改种子语义时两处勿混。
//
// 与 lab-nextjs/scripts/seed-from-snapshot.mjs 的差异（2026-09-15 移植时定）：
//   - SEEDS_DIR = <shared>/seeds（不再读 nextjs src/seeds）
//   - 默认 upsert ON CONFLICT (<PK>) DO UPDATE（可重跑、不动目标库其他行）；
//     冲突列运行时从 information_schema introspect PK 得出——24 表里 20 张
//     inspection_* 的 PK 是 code / 复合列，禁硬编码 (id)；无 PK 的表报错拒灌；
//     2026-11-30 起无 PK 表回退 UNIQUE 约束列（pil_links 作用域唯一批，多 UNIQUE
//     候选即歧义拒灌）
//   - --reset 才 TRUNCATE ... RESTART IDENTITY CASCADE（破坏性，需显式要求）
//   - DATABASE_URL 缺失 fail-fast（禁兜底，ADR-0019）
//   - 摘要输出只含表名+行数（确定性，重跑两次输出逐字节一致，供幂等断言）
// 用法：
//   DATABASE_URL=postgresql://...lab_test node scripts/seed-db.mjs
//   DATABASE_URL=... node scripts/seed-db.mjs --dry-run
//   DATABASE_URL=... node scripts/seed-db.mjs --reset

import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync, readdirSync, existsSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SHARED_ROOT = resolve(__dirname, "..");
const require = createRequire(resolve(SHARED_ROOT, "package.json"));
const pg = require("pg");

const DRY_RUN = process.argv.includes("--dry-run");
const RESET = process.argv.includes("--reset");
const SEEDS_DIR = resolve(SHARED_ROOT, "seeds");

// ── i18n 种子分文件（2026-12-28 人裁 B 案）─────────────────────────────────
// 语言副本行住 seeds-i18n/（seeds/ 保持 base 口径，数量护栏/CI/CT 数据面确定性
// 不变）。灌库侧按目标库名分流：*_test 只灌 base；dev/prod 演示库把 seeds-i18n
// 副本行按表追加到 base 之后（upsert 冲突锚同 base 逐表 PK）。无库名段 fail-fast。
const SEEDS_I18N_DIR = resolve(SHARED_ROOT, "seeds-i18n");

export function shouldIncludeI18n(databaseUrl) {
  const m = /\/([A-Za-z0-9_]+)(\?|$)/.exec(databaseUrl);
  if (!m) {
    throw new Error(
      `[seed-db] DATABASE_URL 无库名段，拒绝判定 i18n 加灌与否: ${databaseUrl}`,
    );
  }
  return !m[1].endsWith("_test");
}

function loadI18nTables() {
  if (!existsSync(SEEDS_I18N_DIR)) return null;
  const tables = {};
  for (const file of readdirSync(SEEDS_I18N_DIR)) {
    if (
      file === "_meta.json" ||
      file === "manifest.json" ||
      !file.endsWith(".json")
    )
      continue;
    tables[file.replace(/\.json$/, "")] = JSON.parse(
      readFileSync(resolve(SEEDS_I18N_DIR, file), "utf8"),
    );
  }
  return Object.keys(tables).length ? tables : null;
}

// 副本行按表追加；i18n 出现 base 没有的表名 = 表名拼错，fail-fast
export function mergeI18nTables(base, i18n) {
  const out = Object.fromEntries(
    Object.entries(base).map(([k, rows]) => [k, [...rows]]),
  );
  for (const [table, rows] of Object.entries(i18n)) {
    if (!(table in out)) {
      throw new Error(`[seed-db] seeds-i18n 表在 base 快照不存在: ${table}`);
    }
    out[table] = [...out[table], ...rows];
  }
  return out;
}

export function buildUpsertSql(tableName, rows, conflictCols) {
  if (!Array.isArray(conflictCols) || conflictCols.length === 0) {
    throw new Error(
      `buildUpsertSql(${tableName}): conflictCols required（禁硬编码 (id)；无 PK 表应拒灌）`,
    );
  }
  if (rows.length === 0) return { sql: "", params: [] };
  // 列集 = 全行并集（保首行键序，后行新增列追加在尾）。快照形状同表同列，
  // 但不假设首行列集=全集（种子手工维护/镜像步都可能产生键差）——取 rows[0]
  // 键集会把后行新增列静默丢掉（B1 Phase2 tenant-mirror 前置修复）。
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const missing = conflictCols.filter((c) => !cols.includes(c));
  if (missing.length > 0) {
    throw new Error(
      `buildUpsertSql(${tableName}): conflictCols [${missing.join(", ")}] not in row columns`,
    );
  }
  const tuples = rows.map(
    (_, i) =>
      `(${cols.map((_, j) => `$${i * cols.length + j + 1}`).join(", ")})`,
  );
  let updates = cols.filter((c) => !conflictCols.includes(c));
  if (updates.length === 0) {
    // 冲突列覆盖全表列（纯 junction 形状）：退化为对首冲突列自赋值 no-op——
    // 仍保 ON CONFLICT DO UPDATE 语义（家族硬规则禁 DO NOTHING）
    updates = [conflictCols[0]];
  }
  return {
    sql:
      `INSERT INTO ${tableName} (${cols.join(", ")})\nVALUES ${tuples.join(", ")}\n` +
      `ON CONFLICT (${conflictCols.join(", ")}) DO UPDATE SET ` +
      updates.map((c) => `${c} = EXCLUDED.${c}`).join(", "),
    params: rows.flatMap((r) => cols.map((c) => r[c] ?? null)),
    cols, // 调用方（主循环 jsonb/values 展开）必须复用同一列集，否则 bind 数错位
  };
}

// 大表分批：单条多值 INSERT 的 bind 参数数超过 PG 协议上限会炸
// （Int16 参数计数溢出 → "bind message has N parameter formats but 0 parameters"，
// seeds-i18n technical_requirements 7905 行×25 列实付 2026-12-29）。
// 每批 params ≤ MAX_BIND_PARAMS（30000，安全余量 < Int16 上限 32767）。
// 行序稳定：按顺序切批，批间不重叠不遗漏。
export const MAX_BIND_PARAMS = 30000;
export function buildUpsertBatches(
  tableName,
  rows,
  conflictCols,
  maxParams = MAX_BIND_PARAMS,
) {
  if (rows.length === 0) return [];
  const { cols } = buildUpsertSql(tableName, rows, conflictCols);
  const rowsPerBatch = Math.max(1, Math.floor(maxParams / cols.length));
  const batches = [];
  for (let i = 0; i < rows.length; i += rowsPerBatch) {
    const slice = rows.slice(i, i + rowsPerBatch);
    batches.push({
      ...buildUpsertSql(tableName, slice, conflictCols),
      rows: slice,
    });
  }
  return batches;
}

// 种子面 PK 去重（B1 Phase2 等值验证 2026-11-14 补）：种子文件允许同 PK 变体行
// 共存（calc 报告级 vs 对象级，E2 半账挂账），单条多值 INSERT 撞 PG
// "cannot affect row a second time"。语义照抄 lab-nextjs seed-db.ts dedupe()：
// 非空字段数最多的行胜（后行往往补全 variant 信息），平局保首行（稳定）。
export function dedupeByPk(table, rows, pkCols) {
  const fullness = (r) =>
    Object.values(r).filter((v) => v !== undefined && v !== null && v !== "")
      .length;
  const best = new Map();
  const dropped = new Set();
  for (let i = 0; i < rows.length; i++) {
    const k = pkCols.map((c) => String(rows[i][c])).join(" ");
    const cur = best.get(k);
    if (cur === undefined) {
      best.set(k, i);
      continue;
    }
    if (fullness(rows[i]) > fullness(rows[cur])) {
      dropped.add(cur);
      best.set(k, i);
    } else {
      dropped.add(i);
    }
  }
  if (dropped.size === 0) return rows;
  const kept = rows.filter((_, i) => !dropped.has(i));
  console.warn(
    `  dedupe ${table}: dropped ${dropped.size} variant rows (PK granularity)`,
  );
  return kept;
}

// SSO 租户镜像（B1 Phase2 前置件，语义照抄 lab-nextjs seed-db.ts mirrorTenantScopedRows
// 2026-09-23 引入）：业务 fixtures 全挂 demo 租户 TENANT-001（密码直登世界），SSO 登录
// （token 租户=SAAS_TENANT_ID，家族统一 env 键）后按租户过滤的端点会空数据。镜像在灌库转换层做：
// 4 张租户隔离表复制一份 id 加 "-sso" 后缀挂 SSO 租户，FK 沿 receipt.contractId →
// sample.receiptId → test_record.sampleId 链重映射。
// catalog 4 表（brands/models/specs/grades）**不镜像**（2026-11-17 人裁）：平台级全局
// 码表、无 tenant 列、端点无租户过滤——镜像副本对任何登录形态都是同一份可见数据，
// 只会在码表维护页产生成对重复行（等/型/规/牌 四页 live 实证）。env 不设则跳过（lab_test
// 等共享库不灌镜像面；禁兜底不等于禁分支——env 是显式开关，无默认值）。
const SSO_ID_SUFFIX = "-sso";
// B 案语言副本行租户后缀（seeds-i18n/_meta.json locales：zh-TW→tw、en/ja/de/es）。
// 副本行是语言租户（acme-tw 等）的展示面，不镜像进 SSO 租户——同 contract_code/
// commission_code/sample_code 会撞 (tenant, code) 唯一索引（2026-12-29 lab_dev 实付）。
const I18N_TENANT_SUFFIXES = ["-tw", "-en", "-ja", "-de", "-es"];
export const SSO_MIRROR_TABLES = {
  contracts: { idCol: "id", fkCols: [], tenant: true },
  sample_receipts: { idCol: "id", fkCols: ["contract_id"], tenant: true },
  samples: { idCol: "id", fkCols: ["receipt_id"], tenant: true },
  test_records: { idCol: "id", fkCols: ["sample_id"], tenant: true },
};

export function mirrorTenantRows(table, rows, tenantId) {
  const spec = SSO_MIRROR_TABLES[table];
  if (!spec) return null;
  return rows
    .filter(
      (r) =>
        !r.tenant_id ||
        !I18N_TENANT_SUFFIXES.some((s) => String(r.tenant_id).endsWith(s)),
    )
    .map((r) => ({
      ...r,
      [spec.idCol]: `${r[spec.idCol]}${SSO_ID_SUFFIX}`,
      ...(spec.tenant ? { tenant_id: tenantId } : {}),
      ...Object.fromEntries(
        spec.fkCols
          .filter((f) => r[f]) // 空 FK 值（""/null）不重映射
          .map((f) => [f, `${r[f]}${SSO_ID_SUFFIX}`]),
      ),
    }));
}

function loadSnapshot() {
  const metaPath = resolve(SEEDS_DIR, "_meta.json");
  if (!existsSync(metaPath)) {
    throw new Error(
      `_meta.json not found in ${SEEDS_DIR}; seed snapshot must be placed first`,
    );
  }
  const meta = JSON.parse(readFileSync(metaPath, "utf8"));
  const tables = {};
  for (const file of readdirSync(SEEDS_DIR)) {
    if (file === "_meta.json" || !file.endsWith(".json")) continue;
    const table = file.replace(/\.json$/, "");
    tables[table] = JSON.parse(readFileSync(resolve(SEEDS_DIR, file), "utf8"));
  }
  return { meta, tables };
}

async function main() {
  const DATABASE_URL = process.env.DATABASE_URL; // 无兜底，缺了就炸
  if (!DATABASE_URL) {
    console.error("[seed-db] DATABASE_URL env required（禁兜底，ADR-0019）");
    process.exit(1);
  }

  const { meta, tables: baseTables } = loadSnapshot();
  // i18n 加灌（2026-12-28 B 案）：非 *_test 库把 seeds-i18n 副本行按表追加
  let tables = baseTables;
  if (shouldIncludeI18n(DATABASE_URL)) {
    const i18n = loadI18nTables();
    if (i18n) {
      const before = Object.values(tables).reduce((a, r) => a + r.length, 0);
      tables = mergeI18nTables(tables, i18n);
      const after = Object.values(tables).reduce((a, r) => a + r.length, 0);
      console.log(
        `[seed-db] i18n 加灌（非 test 库）：seeds-i18n +${after - before} 行`,
      );
    } else {
      console.log("[seed-db] i18n 加灌跳过：seeds-i18n/ 不存在或为空");
    }
  }
  console.log(
    `Snapshot: ${meta.table_count} tables / ${meta.total_rows} rows / dumped_at=${meta.dumped_at} / source=${meta.source_db}`,
  );

  const client = new pg.Client({
    connectionString: DATABASE_URL,
    connectionTimeoutMillis: 8000,
  });
  await client.connect();

  const tableNames = Object.keys(tables);
  if (tableNames.length === 0) {
    throw new Error("snapshot has no tables");
  }

  // PK introspect（information_schema 同款手法，FK 拓扑 introspect 的姊妹查询）——
  // upsert 冲突列唯一来源；无 PK 的表报错拒灌（禁 DO NOTHING，也无冲突锚点）
  const pkRes = await client.query(
    `SELECT tc.table_name, kcu.column_name
       FROM information_schema.table_constraints tc
       JOIN information_schema.key_column_usage kcu
         ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
      WHERE tc.constraint_type = 'PRIMARY KEY'
        AND tc.table_schema = 'public'
      ORDER BY tc.table_name, kcu.ordinal_position`,
  );
  const pkByTable = new Map();
  for (const r of pkRes.rows) {
    if (!pkByTable.has(r.table_name)) pkByTable.set(r.table_name, []);
    pkByTable.get(r.table_name).push(r.column_name);
  }
  const noPk = tableNames.filter((t) => !pkByTable.has(t));
  if (noPk.length > 0) {
    // PK 回退 UNIQUE（2026-11-30 pil_links 作用域唯一批）：无 PK 表改用
    // UNIQUE 约束列作冲突锚（NULLS NOT DISTINCT 使全局 NULL 行也可 ON CONFLICT）。
    // 同表多 UNIQUE 候选即歧义，报错拒灌（冲突锚必须唯一确定）。
    const uqRes = await client.query(
      `SELECT tc.table_name, kcu.column_name
         FROM information_schema.table_constraints tc
         JOIN information_schema.key_column_usage kcu
           ON tc.constraint_name = kcu.constraint_name
          AND tc.table_schema = kcu.table_schema
        WHERE tc.constraint_type = 'UNIQUE'
          AND tc.table_schema = 'public'
          AND tc.table_name = ANY($1)
        ORDER BY tc.table_name, tc.constraint_name, kcu.ordinal_position`,
      [noPk],
    );
    const uqByTable = new Map();
    for (const r of uqRes.rows) {
      if (!uqByTable.has(r.table_name)) uqByTable.set(r.table_name, []);
      uqByTable.get(r.table_name).push(r.column_name);
    }
    const ambiguous = [];
    for (const t of noPk) {
      const cols = uqByTable.get(t);
      if (!cols) {
        throw new Error(
          `tables without PRIMARY KEY, refuse to seed: ${noPk.join(", ")}`,
        );
      }
      if (
        new Set(
          uqRes.rows
            .filter((r) => r.table_name === t)
            .map((r) => r.constraint_name),
        ).size > 1
      ) {
        ambiguous.push(t);
      }
      pkByTable.set(t, cols);
    }
    if (ambiguous.length > 0) {
      throw new Error(
        `tables with multiple UNIQUE constraints, conflict target ambiguous: ${ambiguous.join(", ")}`,
      );
    }
  }

  // 拓扑排序：parents 先于 children。introspect pg_constraint 找「本表 → 引用的表」
  // 的边，再做 Kahn / DFS topo-sort。默认 upsert 分支也按此序执行，保证 FK 先有父行。
  const fkRes = await client.query(
    `SELECT conrelid::regclass::text AS tbl,
            confrelid::regclass::text AS ref
       FROM pg_constraint
      WHERE contype = 'f'
        AND connamespace = 'public'::regnamespace`,
  );
  const deps = new Map();
  for (const t of tableNames) deps.set(t, new Set());
  for (const r of fkRes.rows) {
    const tbl = r.tbl.replace(/^"|"$/g, "");
    const ref = r.ref.replace(/^"|"$/g, "");
    if (deps.has(tbl) && deps.has(ref) && tbl !== ref) deps.get(tbl).add(ref);
  }
  // DFS topo-sort（带 visited 标记）
  const ordered = [];
  const visiting = new Set();
  const visit = (t) => {
    if (visiting.has(t)) return; // 环就忽略（CASCADE 处理）
    visiting.add(t);
    for (const d of deps.get(t) ?? []) visit(d);
    ordered.push(t);
  };
  for (const t of tableNames) visit(t);
  // ordered 现在是 parent → child 拓扑序；保持与 tableNames 的相对关系
  // （FSM 反向遍历保证这一点）

  // 预扫描：哪些列是 jsonb（pg driver 不会自动把数组/对象转 jsonb 字面量，
  // 需要显式 JSON.stringify 后再传。对象字面量它能处理，array-of-object 不行。）
  const jsonbColsByTable = new Map();
  for (const table of tableNames) {
    const r = await client.query(
      `SELECT column_name FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = $1
          AND data_type = 'jsonb'`,
      [table],
    );
    jsonbColsByTable.set(table, new Set(r.rows.map((x) => x.column_name)));
  }

  if (DRY_RUN) {
    console.log("[dry-run] no writes will be issued");
  } else if (RESET) {
    // TRUNCATE ... RESTART IDENTITY CASCADE — PG 自己按 FK 反向拓扑处理
    const quoted = tableNames.map((t) => `"${t}"`).join(", ");
    console.log(`→ TRUNCATE ${quoted} RESTART IDENTITY CASCADE`);
    await client.query(`TRUNCATE ${quoted} RESTART IDENTITY CASCADE`);
  }

  // upsert：默认分支逐表 buildUpsertSql 执行（幂等，不删目标库快照外的行）。
  // dedupedCount 记去重+镜像后行数——post-flight 对账基线（灌库实况）。
  const ssoTenantId = process.env.SAAS_TENANT_ID;
  const dedupedCount = new Map();
  for (const table of ordered) {
    let rows = dedupeByPk(table, tables[table], pkByTable.get(table));
    if (ssoTenantId) {
      const mirrored = mirrorTenantRows(table, rows, ssoTenantId);
      if (mirrored) {
        rows = rows.concat(mirrored);
        console.log(
          `  sso mirror ${table}: +${mirrored.length} rows → ${ssoTenantId}`,
        );
      }
    }
    dedupedCount.set(table, rows.length);
    if (rows.length === 0) {
      console.log(`  ${table}: 0 rows (empty in snapshot, skipped)`);
      continue;
    }
    const batches = buildUpsertBatches(table, rows, pkByTable.get(table));
    const jsonbCols = jsonbColsByTable.get(table) ?? new Set();
    for (const batch of batches) {
      const values = batch.rows.flatMap((r) =>
        batch.cols.map((c) => {
          const v = r[c];
          if (v === null || v === undefined) return null;
          // jsonb：只要不是 string 都 JSON.stringify（pg driver 不会自动做）
          if (jsonbCols.has(c)) {
            return typeof v === "string" ? v : JSON.stringify(v);
          }
          return v;
        }),
      );
      if (DRY_RUN) {
        console.log(
          `[dry-run] would upsert ${batch.rows.length} rows into ${table}`,
        );
      } else {
        try {
          await client.query(batch.sql, values);
        } catch (e) {
          console.error(`  ✗ ${table}: ${e.message}`);
          console.error(`    sql: ${batch.sql.slice(0, 200)}...`);
          throw e;
        }
      }
    }
    if (!DRY_RUN) {
      console.log(
        `  ${table}: ${rows.length} rows upserted${batches.length > 1 ? ` (${batches.length} batches)` : ""}`,
      );
    }
  }

  // post-flight：不信中间 exit code，逐表 SELECT count(*) 对账。
  //   --reset：TRUNCATE 后重灌，必须与快照逐表相等；
  //   默认 upsert：不删快照外行，校验 actual >= expected（漏灌才红）。
  if (!DRY_RUN) {
    const mismatches = [];
    for (const table of tableNames) {
      const expected = dedupedCount.get(table) ?? tables[table].length;
      const { rows } = await client.query(
        `SELECT count(*)::int AS n FROM "${table}"`,
      );
      const actual = Number(rows[0].n);
      const ok = RESET ? actual === expected : actual >= expected;
      if (!ok) {
        mismatches.push(
          `  ${table}: expected ${RESET ? "=" : ">="} ${expected}, got ${actual}`,
        );
      }
    }
    if (mismatches.length > 0) {
      await client.end();
      throw new Error(
        `post-flight row count mismatch:\n${mismatches.join("\n")}`,
      );
    }
    console.log(
      `\n✓ done. ${tableNames.length} tables seeded; post-flight count(*) verified against snapshot.`,
    );
  }
  await client.end();
}

// 仅 CLI 直跑时执行（被测试 import 时不连库、不触发 DATABASE_URL fail-fast）
const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
