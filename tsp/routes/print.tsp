using TypeSpec.Http;

// M06.F11 报告打印渲染（print 服务，独立 Java 渲染服务 :5215；2026-12-01 人批三端点提案）。
// 契约 A 案（单一通用端点）：fields 不透明 map，消费方装载期经 manifest 反查 code；
// 鉴权全端点 requireTenant（Bearer JWT，401/403 按 print 语义锁形，R16 人裁）。
// 契约形状逐字登记自 lab-management-system-print PrintController（Task 8 已过审）。
@route("/print")
@tag("print")
namespace Lab.Management.Shared.Print {
  // M06.F11.I01 render 端点
  @post
  @route("/render")
  op renderPrint(@body body: PrintRenderRequest):
    | PrintRenderOk
    | PrintFieldSchemaMismatchError
    | PrintTemplateNotFoundError
    | PrintUnauthorizedError
    | PrintForbiddenError;

  // M06.F11.I02 templates 端点
  @get
  @route("/templates")
  op listPrintTemplates():
    | PrintTemplateManifestItem[]
    | PrintUnauthorizedError
    | PrintForbiddenError;

  // M06.F11.I03 schema 端点
  @get
  @route("/templates/{code}/schema")
  op getPrintTemplateSchema(@path code: string):
    | PrintTemplateSchema
    | PrintTemplateNotFoundError
    | PrintUnauthorizedError
    | PrintForbiddenError;
}
