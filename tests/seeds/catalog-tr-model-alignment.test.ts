// 四码表↔技术要求 导入端对齐守卫（2026-12-02 用户指令：「四个码表是服务技术
// 要求，导入端要与技术要求那边对齐」）。码表（inspection_models 等）是给 TR
// 导面与录入下拉供货的；TR 导入端写入的四维值必须能在对应码表该项目的行名中
// 找到，否则录入端选不到导入面引用的值（水泥 P·I 缺失事故本尊）。
//
// 匹配规则（2026-12-02 用户裁定：TR 导入端 model 值也按「品种全名 + 代号」
// 格式填充）——全等匹配，禁任何模糊形态（endsWith / 含「值 型」均不认；
// "P·O" 是合成行 "P·O 42.5" 的子串，模糊会掩盖缺行）。两侧同格式、逐字相等。
//
// 维度演进：本钉首版只钉 model（2026-12-02 对齐批 +15 行后全对齐）；同日
// 用户指令「参考水泥，对其他类的进行重新通过标准灌入」——grade/spec/brand
// 存量缺口（108/156/6 值）经 TR 值域确定性补种收口（catalog-auto-register
// 同款码形，shared _work/backfill-catalog-from-tr.py），守卫随批扩到四维
//（brand/model/grade/spec 各一 it）。sieve 不在四码表内，不钉。
//
// 本测试不挂功能 ID：纯种子不变式守卫，零树变更零 trace 影响
//（calc-method-keys.test.ts 同款纪律）。
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const here = (rel: string) => resolve(HERE, "../..", rel);

const load = <T>(file: string): T[] =>
  JSON.parse(readFileSync(here(file), "utf-8")) as T[];

const DIM_FILES = {
  brand: "seeds/inspection_brands.json",
  model: "seeds/inspection_models.json",
  grade: "seeds/inspection_grades.json",
  spec: "seeds/inspection_specs.json",
} as const;

describe("四码表↔TR 导入端对齐（brand/model/grade/spec 四维）", () => {
  for (const [dim, file] of Object.entries(DIM_FILES)) {
    it(`TR 导入端 ${dim} 值域 ⊆ ${dim} 码表同名行（按项目）`, () => {
      const tr = load<Record<string, unknown>>(
        "seeds/inspection_technical_requirements.json",
      );
      const catalog = load<Record<string, unknown>>(file);
      const catalogByObject = new Map<string, Set<string>>();
      for (const r of catalog) {
        const obj = String(r["inspection_object_code"] ?? "");
        if (!obj) continue;
        if (!catalogByObject.has(obj)) catalogByObject.set(obj, new Set());
        catalogByObject.get(obj)!.add(String(r["name"] ?? ""));
      }
      const gaps = new Map<string, Set<string>>();
      for (const r of tr) {
        const v = r[dim];
        if (v === null || v === undefined || v === "") continue;
        const obj = String(r["inspection_object_code"] ?? "");
        const allowed = catalogByObject.get(obj) ?? new Set<string>();
        const value = String(v);
        // 对齐规则（2026-12-02 用户裁定：TR 导入端值与码表行名两侧字符串
        // 全等对齐；禁模糊匹配——"P·O" 是合成行 "P·O 42.5" 的子串，模糊
        // 会掩盖缺行）。
        if (!allowed.has(value)) {
          if (!gaps.has(obj)) gaps.set(obj, new Set());
          gaps.get(obj)!.add(value);
        }
      }
      expect(
        [...gaps.entries()].map(
          ([obj, vals]) => `${obj}: ${[...vals].sort().join("、")}`,
        ),
      ).toEqual([]);
    });
  }
});
