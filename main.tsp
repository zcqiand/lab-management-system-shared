import "@typespec/http";
import "@typespec/openapi3";
import "@typespec/rest";

// --- Models ---
import "./tsp/models/common.tsp";
import "./tsp/models/contract.tsp";
import "./tsp/models/sample-receipt.tsp";
import "./tsp/models/sample.tsp";
import "./tsp/models/test-record.tsp";
import "./tsp/models/inspection-catalog.tsp";
import "./tsp/models/technical-requirement.tsp";
import "./tsp/models/inspection-dictionary.tsp";
import "./tsp/models/report-name.tsp";
import "./tsp/models/calculation-method.tsp";
import "./tsp/models/param-interface.tsp";
import "./tsp/models/calc.tsp";
import "./tsp/models/print.tsp";

// --- Frontend Bind Contracts (Sprint 1) ---
import "./tsp/contracts/frontend-bind.tsp";

// --- Routes ---
import "./tsp/routes/auth.tsp";
import "./tsp/routes/contracts.tsp";
import "./tsp/routes/sample-receipts.tsp";
import "./tsp/routes/samples.tsp";
import "./tsp/routes/test-records.tsp";
import "./tsp/routes/summary.tsp";
import "./tsp/routes/print.tsp";
// REQ-2026-044 批④（ADR-0062，2026-12-14 人裁）：M06/M04 route 面 SSOT 回归本仓
//（翻批②候选 a 的既成执行；route 文件批② 未删，与 rules fork 字节相同）。
// 各后端栈 gen-shared 在 codegen 前对 M06/M04 tag 做 drop 过滤（gen 面维持批②
// 摘面形状）；rules 与前端直接消费本 spec。批②注记见 git 历史。
import "./tsp/routes/inspection-dictionary.tsp";
import "./tsp/routes/inspection-catalog.tsp";
import "./tsp/routes/technical-requirements.tsp";
import "./tsp/routes/calculation-methods.tsp";
import "./tsp/routes/report-names.tsp";
import "./tsp/routes/param-interfaces.tsp";
import "./tsp/routes/report-name-interfaces.tsp";
import "./tsp/routes/calc.tsp";
// REQ-2026-044 批②注记已随批④（ADR-0062）SSOT 回归本仓退役——route 面已回挂，见上方批④块。
using TypeSpec.Http;

// ============================================================
// Lab Management System — 建筑工程实验室管理系统 TypeSpec SSOT
// 唯一真源。产 OpenAPI → orval (TS api-client/msw)
//                       → openapi-generator-java (Spring)
//                       → NSwag (ASP.NET Core)
// 范围：M01 认证 / M02 资源 / M03 试验过程 / M04 基础数据(码表)
//       / M05 统计 / M06 检测能力(专项/项目/参数/标准/计算方法/技术要求/报告名称/参数界面)。
// ============================================================

@service
@server("https://api.example.com", "Production")
@route("/api")
namespace Lab.Management.Shared;


// ============================================================
// Common error response
// ============================================================
@error
model ErrorResponse {
  @example("BAD_REQUEST") code: string;
  message: string;
  details?: Record<unknown>;
}

// ============================================================
// Pagination wrapper
// ============================================================
model Page<T> {
  items: T[];
  @doc("通用分页参数；具体语义以各 op 级 @doc 为准。") @example(1) page: int32;
  @doc("通用分页参数；具体语义以各 op 级 @doc 为准。") @example(20) pageSize: int32;
  @example(0) total: int64;
}

// ============================================================
// Generic ID wrapper
// ============================================================
model CreatedResponse {
  id: string;
}
