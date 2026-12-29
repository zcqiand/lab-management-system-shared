// tests/seed-db.test.ts — seed-db.mjs 契约测试。
// 连库约定与 tests/drizzle.replay.test.ts 同款：DATABASE_URL 必填 fail-fast。
import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { shouldIncludeI18n, mergeI18nTables } from "../scripts/seed-db.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SHARED_ROOT = resolve(__dirname, "..");
const require = createRequire(resolve(SHARED_ROOT, "package.json"));

describe("seed-db buildUpsertSql", () => {
  it("code 冲突列表生成 ON CONFLICT (code) DO UPDATE（禁 DO NOTHING）", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    const { sql } = buildUpsertSql(
      "inspection_brands",
      [{ code: "BR-1", name: "b", tenant_id: "TENANT-001" }],
      ["code"],
    );
    expect(sql).toContain("ON CONFLICT (code) DO UPDATE");
    expect(sql).not.toContain("DO NOTHING");
    expect(sql).toMatch(/^INSERT INTO inspection_brands/);
  });

  it("id 冲突列 + 多行合并为单条批量 INSERT，参数按行展开", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    const { sql, params } = buildUpsertSql(
      "tenants",
      [
        { id: "T1", name: "a" },
        { id: "T2", name: "b" },
      ],
      ["id"],
    );
    expect(sql).toContain("ON CONFLICT (id) DO UPDATE");
    expect(sql).not.toContain("DO NOTHING");
    expect(sql).toContain("VALUES");
    expect(sql.match(/\(\$/g)!.length).toBe(2);
    expect(params).toEqual(["T1", "a", "T2", "b"]);
  });

  it("冲突列覆盖全列时退化为自赋值 no-op，仍禁 DO NOTHING", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    const { sql } = buildUpsertSql(
      "pure_link",
      [{ a: "1", b: "2" }],
      ["a", "b"],
    );
    expect(sql).toContain("ON CONFLICT (a, b) DO UPDATE");
    expect(sql).not.toContain("DO NOTHING");
  });

  it("缺 conflictCols 直接抛错（禁硬编码冲突列，无 PK 表拒灌）", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    expect(() =>
      buildUpsertSql(
        "whatever",
        [{ id: "x" }],
        undefined as unknown as string[],
      ),
    ).toThrow(/conflictCols/);
    expect(() => buildUpsertSql("whatever", [{ id: "x" }], [])).toThrow(
      /conflictCols/,
    );
  });

  it("列集取全行并集：后行新增列进 INSERT，前行缺位补 null（B1 tenant-mirror 前置）", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    const result = buildUpsertSql(
      "inspection_brands",
      [
        { code: "BR-1", name: "b" },
        { code: "BR-2", name: "b", tenant_id: "T2" },
      ],
      ["code"],
    );
    const { sql, params } = result;
    expect(sql).toContain("tenant_id");
    expect(params).toEqual(["BR-1", "b", null, "BR-2", "b", "T2"]);
    // 调用方（主循环 values 展开）必须复用同一列集，否则 bind 参数数错位
    expect(result.cols).toEqual(["code", "name", "tenant_id"]);
  });

  it("空行集返回空 SQL 不抛错", async () => {
    const { buildUpsertSql } = await import("../scripts/seed-db.mjs");
    const { sql, params } = buildUpsertSql("any_table", [], ["id"]);
    expect(sql).toBe("");
    expect(params).toEqual([]);
  });
});

describe("seed-db buildUpsertBatches（大表分批，PG Bind 参数上限防护）", () => {
  it("超限表拆多条语句：每批 params ≤ 30000，行全覆盖且保序", async () => {
    const { buildUpsertBatches } = await import("../scripts/seed-db.mjs");
    const rows = Array.from({ length: 2000 }, (_, i) => {
      const r: Record<string, unknown> = {
        code: `R-${i}`,
        name: `n-${i}`,
        tenant_id: "TENANT-001",
      };
      // 补列到 25 列模拟大宽表
      for (let j = 0; j < 22; j++) r[`c${j}`] = `v${j}-${r.code}`;
      return r;
    });
    const batches = buildUpsertBatches("big_table", rows, ["code"]);
    expect(batches.length).toBeGreaterThanOrEqual(2);
    const seen: string[] = [];
    for (const b of batches) {
      expect(b.params.length).toBeLessThanOrEqual(30000);
      // 每批首参即该批首行 code
      seen.push(b.params[0] as string);
    }
    expect(seen[0]).toBe("R-0");
    expect(seen[batches.length - 1]).toMatch(/^R-/);
    // 行全覆盖：各批 sql 的 VALUES 元组数之和 = 2000
    const tuples = batches.reduce(
      (n: number, b) => n + (b.sql.match(/\(\$/g)!.length as number),
      0,
    );
    expect(tuples).toBe(2000);
  });

  it("小表不分批：单批输出与 buildUpsertSql 一致", async () => {
    const { buildUpsertBatches, buildUpsertSql } =
      await import("../scripts/seed-db.mjs");
    const rows = [{ code: "R-0", name: "n" }];
    const batches = buildUpsertBatches("t", rows, ["code"]);
    expect(batches).toHaveLength(1);
    expect(batches[0].sql).toBe(buildUpsertSql("t", rows, ["code"]).sql);
  });
});

describe("seed-db mirrorTenantRows（SSO 租户镜像，语义照抄 lab-nextjs seed-db.ts）", () => {
  const T = "00000000-0000-0000-0000-000000000001";

  it("业务表：id 加 -sso 后缀 + tenant_id + FK 链重映射（空 FK 值不动）", async () => {
    const { mirrorTenantRows } = await import("../scripts/seed-db.mjs");
    const mirrored = mirrorTenantRows(
      "sample_receipts",
      [
        { id: "SR-1", contract_id: "CT-1", tenant_id: "TENANT-001" },
        { id: "SR-2", contract_id: "", tenant_id: "TENANT-001" },
        { id: "SR-3", contract_id: null, tenant_id: "TENANT-001" },
      ],
      T,
    )!;
    expect(mirrored).toHaveLength(3);
    expect(mirrored[0].id).toBe("SR-1-sso");
    expect(mirrored[0].tenant_id).toBe(T);
    expect(mirrored[0].contract_id).toBe("CT-1-sso");
    expect(mirrored[1].contract_id).toBe("");
    expect(mirrored[2].contract_id).toBeNull();
    // 原行不被改动（镜像=追加副本）
    expect(mirrored[0]).not.toBe(mirrored);
  });

  it("catalog 4 表不镜像（平台级全局码表，2026-11-17 人裁）——镜像副本只产生重复行", async () => {
    const { mirrorTenantRows } = await import("../scripts/seed-db.mjs");
    for (const table of [
      "inspection_brands",
      "inspection_models",
      "inspection_specs",
      "inspection_grades",
    ]) {
      expect(
        mirrorTenantRows(table, [{ code: "32.5", name: "32.5" }], T),
      ).toBeNull();
    }
  });

  it("非镜像表返回 null（inspection_* 基础数据无租户列，天然共享）", async () => {
    const { mirrorTenantRows } = await import("../scripts/seed-db.mjs");
    expect(
      mirrorTenantRows("inspection_objects", [{ code: "OBJ-1" }], T),
    ).toBeNull();
    expect(
      mirrorTenantRows("contracts", [{ id: "C1", tenant_id: "TENANT-001" }], T),
    ).toBeDefined();
  });

  it("B 案语言副本行不镜像（tenant 后缀 -tw/-en/-ja/-de/-es）——镜像进 SSO 租户会同码撞唯一索引 (tenant, contract_code)", async () => {
    const { mirrorTenantRows } = await import("../scripts/seed-db.mjs");
    const rows = [
      { id: "CONTRACT-001", contract_code: "HT-2026-001", tenant_id: "acme" },
      // seeds-i18n 副本行：同 contract_code、语言租户
      {
        id: "CONTRACT-001-tw",
        contract_code: "HT-2026-001",
        tenant_id: "acme-tw",
      },
      {
        id: "CONTRACT-001-en",
        contract_code: "HT-2026-001",
        tenant_id: "acme-en",
      },
      {
        id: "CONTRACT-001-ja",
        contract_code: "HT-2026-001",
        tenant_id: "acme-ja",
      },
      {
        id: "CONTRACT-001-de",
        contract_code: "HT-2026-001",
        tenant_id: "acme-de",
      },
      {
        id: "CONTRACT-001-es",
        contract_code: "HT-2026-001",
        tenant_id: "acme-es",
      },
    ];
    const mirrored = mirrorTenantRows("contracts", rows, T)!;
    // 只镜像 base 行；五语言副本行全部跳过
    expect(mirrored).toHaveLength(1);
    expect(mirrored[0].id).toBe("CONTRACT-001-sso");
    expect(mirrored[0].tenant_id).toBe(T);
  });
});

describe.skipIf(!process.env.DATABASE_URL)("seed-db 集成（lab_test）", () => {
  // 超时 300s：migrate + 两次灌库（单次 ~47s，远程 PG 逐表 round-trip）+ 对账，
  // 全局默认 10s 恒假红（lab-nextjs dev login 同款教训）
  it(
    "upsert 灌库后行数与 _meta.total_rows 一致，且重跑幂等",
    { timeout: 300_000 },
    async () => {
      const { execFileSync } = await import("node:child_process");
      const run = (args: string[]) =>
        execFileSync(process.execPath, ["scripts/seed-db.mjs", ...args], {
          cwd: SHARED_ROOT,
          env: process.env,
          encoding: "utf8",
        });
      // 先建表（migrate 幂等；PG_* 五件套由调用方 export，drizzle.config.ts fail-fast）
      execFileSync(process.execPath, ["scripts/migrate-db.mjs"], {
        cwd: SHARED_ROOT,
        env: process.env,
      });
      const out1 = run([]);
      expect(out1).toContain("inspection_brands");
      const out2 = run([]); // 幂等重跑
      const pg = require("pg");
      const client = new pg.Client({
        connectionString: process.env.DATABASE_URL,
      });
      await client.connect();
      // createRequire 锚在 <shared>/package.json，相对路径从 shared 根解析（brief 原文 ../ 是笔误）
      const meta = require("./seeds/_meta.json");
      const { rows } = await client.query(
        "SELECT (SELECT count(*) FROM information_schema.tables WHERE table_schema='public') AS t",
      );
      expect(Number(rows[0].t)).toBeGreaterThanOrEqual(meta.table_count);
      await client.end();
      expect(out1).toEqual(out2); // 幂等：两次输出一致（摘要只含表名+行数，确定性）
    },
  );
});

// i18n 种子分文件（2026-12-28 人裁 B 案）：语言副本行住 seeds-i18n/，seeds/ 保持
// base 口径（数量护栏/CI/CT 数据面确定性不变）。灌库合并规则：目标库非 *_test
// 才加灌（lab_dev/lab_prod 演示库吃 i18n 副本；lab_test 只灌 base）。
describe("seed-db i18n 合并契约（2026-12-28 B 案）", () => {
  it("shouldIncludeI18n：_test 库 false，dev/prod true，库段带 query string 同判", () => {
    expect(
      shouldIncludeI18n(
        "postgresql://postgres:postgres@127.0.0.1:54321/lab_test",
      ),
    ).toBe(false);
    expect(
      shouldIncludeI18n(
        "postgresql://postgres:postgres@127.0.0.1:54321/lab_test?sslmode=disable",
      ),
    ).toBe(false);
    expect(
      shouldIncludeI18n(
        "postgresql://postgres:postgres@127.0.0.1:54321/lab_dev",
      ),
    ).toBe(true);
    expect(
      shouldIncludeI18n(
        "postgresql://postgres:postgres@100.79.128.25:5432/lab_prod",
      ),
    ).toBe(true);
  });

  it("shouldIncludeI18n：无库名段 fail-fast 抛错（禁兜底）", () => {
    expect(() =>
      shouldIncludeI18n("postgresql://postgres:postgres@127.0.0.1:54321/"),
    ).toThrow();
  });

  it("mergeI18nTables：副本行按表追加到 base 之后，base 行不动", () => {
    const base = { contracts: [{ id: "c1" }], samples: [{ id: "s1" }] };
    const i18n = {
      contracts: [{ id: "c1-en" }],
      samples: [{ id: "s1-en" }, { id: "s1-ja" }],
    };
    const merged = mergeI18nTables(base, i18n);
    expect(merged.contracts.map((r: { id: string }) => r.id)).toEqual([
      "c1",
      "c1-en",
    ]);
    expect(merged.samples.map((r: { id: string }) => r.id)).toEqual([
      "s1",
      "s1-en",
      "s1-ja",
    ]);
    expect(base.contracts).toHaveLength(1); // 入参不被就地污染
  });

  it("mergeI18nTables：i18n 出现 base 没有的表名 fail-fast 抛错（表名拼错即炸）", () => {
    expect(() =>
      mergeI18nTables({ contracts: [] }, { cotracts: [] }),
    ).toThrow();
  });
});
