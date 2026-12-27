// scripts/seed-db.d.ts — seed-db.mjs 的类型声明（L3 tsc 门：tests/seed-db.test.ts
// import 该 .mjs 时无声明即 TS7016）。
export function buildUpsertSql(
  tableName: string,
  rows: Array<Record<string, unknown>>,
  conflictCols: string[],
): { sql: string; params: unknown[]; cols: string[] };
export const SSO_MIRROR_TABLES: Record<
  string,
  { idCol: string; fkCols: string[]; tenant: boolean }
>;
export function mirrorTenantRows(
  table: string,
  rows: Array<Record<string, unknown>>,
  tenantId: string,
): Array<Record<string, unknown>> | null;

/**
 * i18n 种子分流判定（2026-12-28 人裁 B 案）：目标库名 *_test 结尾 → false（只灌 base）；
 * dev/prod → true（seeds-i18n 副本行按表追加）。无库名段抛错（禁兜底）。
 */
export function shouldIncludeI18n(databaseUrl: string): boolean;

/**
 * seeds-i18n 副本行按表追加到 base 快照之后（不就地污染入参）；
 * i18n 出现 base 没有的表名 = 表名拼错，抛错。
 */
export function mergeI18nTables<T extends Record<string, unknown[]>>(
  base: T,
  i18n: Record<string, unknown[]>,
): T;
