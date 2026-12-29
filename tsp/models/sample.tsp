using TypeSpec.Http;

// Sample — 样品（M03.F02/F03）。model/spec/grade/brand 为逻辑字符串引用。
namespace Lab.Management.Shared;

/** 样品（挂在接样单下，数据录入与检测记录的载体） */
model Sample {
  /** 样品 ID */
  id: string;
  /** 租户 ID */
  tenantId: string;
  /** 所属接样单 ID（逻辑 FK → sample_receipts） */
  receiptId: string;
  /** 样品编号（业务唯一标识，如 YP-2026-0001） */
  sampleCode: string;
  /** 样品名称 */
  sampleName?: string;
  /** 样品名称五语孪生（refdata-i18n ①数据孪生：键=locale（en/zh-TW/ja/de/es），值=译文；可空=未灌译文回落基列） */
  sampleNameI18n?: Record<string>;

  // 逻辑 FK → inspection_models/specs/grades/brands（M04），不强制
  /** 型号（逻辑引用 M04 检测字典型号码表，不强制） */
  "model"?: string;
  /** 规格（逻辑引用 M04 规格码表） */
  specification?: string;
  /** 规格五语孪生（refdata-i18n ①） */
  specificationI18n?: Record<string>;
  /** 等级（逻辑引用 M04 等级码表） */
  grade?: string;
  /** 品牌（逻辑引用 M04 品牌码表） */
  brand?: string;

  /** 生产单位 */
  manufacturer?: string;
  /** 生产单位五语孪生（refdata-i18n ①） */
  manufacturerI18n?: Record<string>;
  /** 结构部位 */
  structuralPart?: string;
  /** 结构部位五语孪生（refdata-i18n ①） */
  structuralPartI18n?: Record<string>;
  /** 代表数量（该样品代表的工程量，如 250 m³） */
  representQuantity?: string;
  /** 代表数量五语孪生（refdata-i18n ①） */
  representQuantityI18n?: Record<string>;
  /** 样品数量 */
  sampleQuantity?: string;
  /** 样品数量五语孪生（refdata-i18n ①） */
  sampleQuantityI18n?: Record<string>;
  /** 批号 */
  batchNumber?: string;
  /** 供应单位 */
  supplyUnit?: string;
  /** 供应单位五语孪生（refdata-i18n ①） */
  supplyUnitI18n?: Record<string>;
  /** 进场日期 */
  arrivalDate?: string;
  /** 取样日期 */
  samplingDate?: string;

  /** 扩展属性（jsonb；报告名称级界面 ReportNameInterface 采集面落此） */
  ext: Record<string>;

  /** 备注 */
  remark?: string;

  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
}

/** 创建样品请求（字段语义同 Sample 实体） */
model CreateSampleRequest {
  receiptId: string;
  sampleCode: string;
  sampleName?: string;
  "model"?: string;
  specification?: string;
  grade?: string;
  brand?: string;
  manufacturer?: string;
  structuralPart?: string;
  representQuantity?: string;
  sampleQuantity?: string;
  batchNumber?: string;
  supplyUnit?: string;
  arrivalDate?: string;
  samplingDate?: string;
  ext?: Record<string>;
  remark?: string;
}

/** 更新样品请求（仅传字段更新，未传字段保持不变） */
model UpdateSampleRequest {
  receiptId?: string;
  sampleCode?: string;
  sampleName?: string;
  "model"?: string;
  specification?: string;
  grade?: string;
  brand?: string;
  manufacturer?: string;
  structuralPart?: string;
  representQuantity?: string;
  sampleQuantity?: string;
  batchNumber?: string;
  supplyUnit?: string;
  arrivalDate?: string;
  samplingDate?: string;
  ext?: Record<string>;
  remark?: string;
}

// M03.F01.I07 ext 字段补录（独立端点 PUT /samples/{id}/ext 专用）
/** 样品扩展属性整体替换请求（PUT 语义：整体覆盖，非合并） */
model UpdateSampleExtRequest {
  ext: Record<string>;
}
