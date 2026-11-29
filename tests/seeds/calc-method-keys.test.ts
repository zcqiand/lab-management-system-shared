// calc_methods 列退役护栏（spec 2026-11-24-calc-evaluate-lookup-design 裁定 5，
// 先红后绿 2026-11-24）。report_name_code 列退役（死机制：84 行仅 2 行绑定且
// 为纯归属注记、零行为消费方），种子面键集同步收敛——任何种子行不得再携带
// report_name_code 键。本测试不挂功能 ID：纯种子不变式守卫，零树变更零 trace 影响。
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const here = (rel: string) => resolve(HERE, "../..", rel);

const load = <T>(file: string): T[] =>
  JSON.parse(readFileSync(here(file), "utf-8")) as T[];

describe("inspection_calculation_methods 列退役不变式（report_name_code）", () => {
  it("seed 面无 report_name_code 键（列退役，spec 裁定 5）", () => {
    const rows = load<Record<string, unknown>>(
      "seeds/inspection_calculation_methods.json",
    );
    // 2026-11-25 A 批（直录参数判定缺口，人批）：IP-0550/0551/0552（GB/T 1346-2024）
    // + IP-0549（GB/T 1345-2026）manual 四行 → 84→88
    // 2026-11-25 MgO 三参数三卡批（人批）：IP-0006 翻型 + IP-0678/0679 新行
    // → 88→90
    // 2026-11-27 批R31（JG/T 494-2016 引用展开 12 行，P3 细骨料，人批四答）→ 90→102
    // 2026-11-28 批R33（calc 回补批桶A 16 行，P2/P7/P10，人批四裁）→ 102→118
    // 2026-11-30 缺专属卡修复批（人批扩 PK 连新卡批）：IP-0059@494 + IP-0549@1596
    // formula 两行 → 118→120
    expect(rows.length).toBe(120);
    expect(rows.filter((r) => "report_name_code" in r)).toEqual([]);
  });
});
