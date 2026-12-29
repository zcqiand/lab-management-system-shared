using TypeSpec.Http;

// TestRecord — 单个样品单条检测记录（M03.F03 数据录入）。
// parameter/standard 为逻辑 FK 到已废弃 M06，不强制。
namespace Lab.Management.Shared;

// ADR-0056：requirementCode 退役；新增 ext —— 动态表单采集原值（Schema/Data
// 解耦，结构定义在 ParamInterface.config；2026-11-10 人裁列名 data→ext，与
// sample_receipts.ext 命名对齐）。requirement/result/verdict 保留为
// 汇总快照列（报告/列表直读）。
/** 检测记录（样品 × 检测参数一条实测记录，动态表单采集原值落 ext） */
model TestRecord {
  /** 记录 ID */
  id: string;
  /** 租户 ID */
  tenantId: string;
  /** 所属样品 ID（逻辑 FK → samples） */
  sampleId: string;

  // 逻辑 FK → inspection_parameters（M06，不强制）
  /** 检测参数 code（逻辑引用 M06，不强制） */
  parameterCode: string;
  // 逻辑 FK → inspection_standards（M06，不强制）
  /** 检测依据标准 code（逻辑引用 M06，不强制） */
  standardCode?: string;

  @doc("动态表单采集数据（key-value 原值 + 计算产物快照），缺省 {}。")
  ext: Record<unknown>;

  /** 技术要求快照（录入时点的要求文案，报告/列表直读） */
  requirement: string;
  /** 技术要求快照五语孪生（refdata-i18n ①数据孪生：键=locale（en/zh-TW/ja/de/es），值=译文；可空=未灌译文回落基列） */
  requirementI18n?: Record<string>;
  /** 实测结果快照 */
  result: string;
  /** 判定结论快照（自动/人工判定产物） */
  verdict?: string;

  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
}

/** 创建检测记录请求（字段语义同 TestRecord 实体） */
model CreateTestRecordRequest {
  sampleId: string;
  parameterCode: string;
  standardCode?: string;
  ext?: Record<unknown>;
  requirement: string;
  result: string;
  verdict?: string;
}

/** 更新检测记录请求（仅传字段更新，未传字段保持不变） */
model UpdateTestRecordRequest {
  sampleId?: string;
  parameterCode?: string;
  standardCode?: string;
  ext?: Record<unknown>;
  requirement?: string;
  result?: string;
  verdict?: string;
}
