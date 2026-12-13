// Snapshot test: lock OpenAPI spec output
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const OPENAPI_PATH = resolve(import.meta.dirname, "../../generated/openapi/openapi.yaml");

describe("OpenAPI snapshot", () => {
  it("emits openapi.yaml with paths", () => {
    expect(existsSync(OPENAPI_PATH)).toBe(true);
    const content = readFileSync(OPENAPI_PATH, "utf-8");
    expect(content).toMatch(/^openapi:\s+3\.0\.0$/m);
    expect(content).toContain("/api/auth/login");
    expect(content).toContain("/api/contracts");
    expect(content).toContain("/api/receipts");
    // REQ-2026-044 批②（ADR-0061）：M06/M04 面已摘——四码表自此不在 shared SSOT。
    expect(content).not.toContain("/api/catalog/brands");
  });

  it("contains all route groups", () => {
    const content = readFileSync(OPENAPI_PATH, "utf-8");
    for (const path of [
      "/api/auth/login",
      "/api/auth/me",
      "/api/auth/switch-tenant",
      "/api/contracts",
      "/api/contracts/{id}",
      "/api/receipts",
      "/api/receipts/{id}",
      "/api/receipts/{id}/task",
      "/api/receipts/{id}/history",
      // 2026-09-17 ADR-0035 act 模式：/api/receipts/flow 删除，换 7 个状态机 act 端点（此处抽代表）
      "/api/receipts/receiving/act",
      "/api/receipts/review/act",
      "/api/samples",
      "/api/samples/{id}/ext",
      "/api/test-records",
      "/api/test-records/{id}/verdict",
      "/api/summary",
      "/api/summary/stats",
      // print 三端点（2026-12-01 人批；M06.F11，独立 Java 渲染服务 :5215）
      "/api/print/render",
      "/api/print/templates",
      "/api/print/templates/{code}/schema",
    ]) {
      expect(content, `missing path: ${path}`).toContain(path);
    }
  });

  it("M06/M04 面已摘除（REQ-2026-044 批②，SSOT 迁 rules）", () => {
    const content = readFileSync(OPENAPI_PATH, "utf-8");
    for (const path of [
      "/api/catalog/brands",
      "/api/catalog/models",
      "/api/catalog/specs",
      "/api/catalog/grades",
      "/api/technical-requirements",
      "/api/summary/stats2", // 相邻前缀粘连哨兵：保证 not.toContain 无误伤
      "/api/inspection/specialties",
      "/api/inspection/objects",
      "/api/inspection/parameters",
      "/api/inspection/standards",
      "/api/inspection/links/specialty-object",
      "/api/report-names",
      "/api/report-names/links/object",
      "/api/calculation-methods",
      "/api/param-interfaces",
      "/api/param-interfaces/links",
      "/api/calc/evaluate",
      "/api/calc/records/{recordId}",
    ]) {
      expect(content, `M06/M04 面应已摘除: ${path}`).not.toContain(path);
    }
    // 哨兵面必须仍在（保证上面的 not.toContain 测的是这份文件而非读错）
    expect(content).toContain("/api/print/render");
    expect(content).toContain("/api/summary/stats");
  });
});
