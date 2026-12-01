using TypeSpec.Http;

// print 服务契约段模型（2026-12-01 人批三端点提案；契约 A 案，spec
// xr-code-suite/docs/superpowers/specs/2026-12-01-print-service-design.md）。
// 实现参考 = lab-management-system-print PrintController/TemplateRegistry（Task 8 已过审，
// 本契约逐字登记）。R18：错误体锁 status + code 字符串 + {code,message} 形状（message
// 文案不锁，description 写法克制）；R16：401/403 按 print 语义登记（resource server 形状，
// 家族 token 面归 print 仓后续接线批）。

/** fields 值元素类型（A 案）。 */
alias PrintFieldValue = string | float64;

/** fields 值类型全集（A 案：string | number | (string|number)[]；收拢为单一 alias 供 Record 模板参数）。 */
alias PrintFieldValueAny = string | float64 | PrintFieldValue[];

/** render 请求体（A 案：fields 是不透明 map，键对账归服务端 400 对称差 fail-fast）。 */
model PrintRenderRequest {
  /** 模板码（= 模板 PDF 文件名词干，如 "105"；未知 → 404 TEMPLATE_NOT_FOUND） */
  templateCode: string;
  /** 字段键值表：值 = string | number | (string|number)[]（值类型 A 案；boolean/null/object → 400） */
  fields: Record<PrintFieldValueAny>;
}

/** render 成功响应：application/pdf 二进制（拍平成品 PDF 字节流）。 */
model PrintRenderOk {
  @statusCode _: 200;
  @header contentType: "application/pdf";
  @bodyRoot pdf: bytes;
}

/** 未知模板码（render/schema 共用；404 锁形）。 */
@error
model PrintTemplateNotFoundError {
  @statusCode _: 404;
  code: "TEMPLATE_NOT_FOUND";
  message: string;
}

/** 字段键对账失败（缺键/多键对称差；400 锁形，附缺失键清单）。 */
@error
model PrintFieldSchemaMismatchError {
  @statusCode _: 400;
  code: "FIELD_SCHEMA_MISMATCH";
  message: string;
  /** 缺失键全量清单（fail-fast 先于渲染给全量对账） */
  missingKeys: string[];
}

/** Bearer 缺失/无效/不可解析（resource server entry point；401 锁形）。 */
@error
model PrintUnauthorizedError {
  @statusCode _: 401;
  code: "UNAUTHORIZED";
  message: string;
}

/** token 有效但缺 tenant_id claim（requireTenant 短路；403 锁形）。 */
@error
model PrintForbiddenError {
  @statusCode _: 403;
  code: "FORBIDDEN";
  message: string;
}

/** 模板清单单条（manifest 四字段；version ≥1）。 */
model PrintTemplateManifestItem {
  /** 模板码（渲染面唯一键） */
  code: string;
  /** 模板 PDF 文件名（RN templatePath 反查键） */
  fileName: string;
  /** 模板显示名 */
  name: string;
  /** 模板版本（manifest 声明，≥1） */
  version: int32;
}

/** 模板字段键面（schema 端点响应；fieldKeys 启动期从 PDF AcroForm text 域派生，升序）。 */
model PrintTemplateSchema {
  code: string;
  fieldKeys: string[];
}
