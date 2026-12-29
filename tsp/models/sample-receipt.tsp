using TypeSpec.Http;

// SampleReceipt — 接样单（M03.F01/F02/F05-F09）。报告字段已并入。
namespace Lab.Management.Shared;

// M03 复验方式（2026-11-10 人裁）：double = 双倍取样复验；original = 原样数量复验
/** 复验方式 */
enum RetestMode {
  /** 无复验 */
  none,
  /** 双倍取样复验 */
  double,
  /** 原样数量复验 */
  original,
}

/** 接样单（M03 流程主实体，试验流程 8 阶段状态机 + 报告字段并入） */
model SampleReceipt {
  /** 接样单 ID */
  id: string;
  /** 租户 ID */
  tenantId: string;
  /** 所属合同 ID（逻辑 FK → contracts） */
  contractId: string;

  /** 委托编号 */
  commissionCode: string;
  /** 委托日期 */
  commissionDate: string;
  /** 委托登记编号 */
  commissionRegisterCode?: string;
  /** 委托登记日期 */
  commissionRegisterDate?: string;

  // 逻辑 FK → inspection_report_names（M06，不强制）
  /** 检测类别 code（逻辑引用 M06 报告名称，不强制） */
  categoryCode: string;

  /** 工程名称 */
  projectName?: string;
  /** 五语孪生（refdata-i18n ①数据孪生：键=locale（en/zh-TW/ja/de/es），值=译文；可空=未灌译文回落基列） */
  projectNameI18n?: Record<string>;
  /** 委托单位 */
  clientUnit?: string;
  /** clientUnit五语孪生（refdata-i18n ①） */
  clientUnitI18n?: Record<string>;
  /** 建设单位 */
  buildingUnit?: string;
  /** buildingUnit五语孪生（refdata-i18n ①） */
  buildingUnitI18n?: Record<string>;
  /** 监理单位 */
  supervisorUnit?: string;
  /** supervisorUnit五语孪生（refdata-i18n ①） */
  supervisorUnitI18n?: Record<string>;
  /** 施工单位 */
  constructionUnit?: string;
  /** constructionUnit五语孪生（refdata-i18n ①） */
  constructionUnitI18n?: Record<string>;
  /** 见证单位 */
  witnessUnit?: string;
  /** witnessUnit五语孪生（refdata-i18n ①） */
  witnessUnitI18n?: Record<string>;
  /** 取样地点 */
  samplingLocation?: string;
  /** samplingLocation五语孪生（refdata-i18n ①） */
  samplingLocationI18n?: Record<string>;
  /** 见证人 */
  witness?: string;
  /** witness五语孪生（refdata-i18n ①） */
  witnessI18n?: Record<string>;
  /** 见证人电话 */
  witnessPhone?: string;
  /** 取样人 */
  inspector?: string;
  /** inspector五语孪生（refdata-i18n ①） */
  inspectorI18n?: Record<string>;
  /** 取样人电话 */
  inspectorPhone?: string;

  /** 接样人 */
  receivedBy: string;
  /** receivedBy五语孪生（refdata-i18n ①） */
  receivedByI18n?: Record<string>;
  /** 样品来源 */
  sampleSource: string;
  /** sampleSource五语孪生（refdata-i18n ①） */
  sampleSourceI18n?: Record<string>;
  /** 检测类别（业务分类文案） */
  testCategory: string;
  /** testCategory五语孪生（refdata-i18n ①） */
  testCategoryI18n?: Record<string>;

  /** 检测环境 */
  testEnvironment?: string;
  /** testEnvironment五语孪生（refdata-i18n ①） */
  testEnvironmentI18n?: Record<string>;
  /** 主要设备 */
  mainEquipment?: string;
  /** mainEquipment五语孪生（refdata-i18n ①） */
  mainEquipmentI18n?: Record<string>;
  /** 检测人员 */
  testOperator?: string;
  /** testOperator五语孪生（refdata-i18n ①） */
  testOperatorI18n?: Record<string>;
  /** 检测开始日期 */
  testStartDate?: string;
  /** 检测结束日期 */
  testEndDate?: string;
  /** 原始记录编号 */
  originalRecordNo?: string;
  // 复验方式：double = 双倍取样复验（数据录入侧界面 config 翻倍 rows/count ×2，
  // 2026-11-20 收敛批）；original = 原样数量复验（常规行数，仅标记供报告特殊处理）
  /** 复验方式 */
  retestMode?: RetestMode;
  /** 备注 */
  remark?: string;
  /** remark五语孪生（refdata-i18n ①） */
  remarkI18n?: Record<string>;

  // jsonb：标准码数组 / 检测依据 / 参数码数组（FK → InspectionParameter.code）
  /** 判定依据标准 code 数组 */
  judgmentBasis?: string[];
  /** 检测依据标准 code 数组 */
  testingBasis?: string[];
  /** 检测参数 code 数组 */
  testParameters?: string[];

  /** 试验流程状态（8 阶段状态机） */
  flowStatus: FlowStatus;
  /** 流程历史（动作流水，append-only） */
  flowHistory: FlowHistoryEntry[];

  /** 最近一次提交人 */
  lastSubmittedBy?: string;
  /** lastSubmittedBy五语孪生（refdata-i18n ①） */
  lastSubmittedByI18n?: Record<string>;

  // M03.F02 任务分配
  /** 检测任务负责人 ID */
  assigneeId?: string;
  /** 检测任务负责人姓名 */
  assigneeName?: string;
  /** assigneeName五语孪生（refdata-i18n ①） */
  assigneeNameI18n?: Record<string>;
  /** 计划检测日期 */
  plannedTestDate?: string;

  // 报告字段（并入接样单）
  /** 报告编号 */
  reportCode?: string;
  /** 报告日期 */
  reportDate?: string;
  /** 报告结论 */
  conclusion?: string;
  /** conclusion五语孪生（refdata-i18n ①） */
  conclusionI18n?: Record<string>;
  /** 检测结果（通过/不通过/未评定） */
  result?: ReceiptResult;
  /** 报告签发时间 */
  issuedAt?: string;

  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
}

/** 创建接样单请求（字段语义同 SampleReceipt 实体；流程状态由服务端初始化） */
model CreateSampleReceiptRequest {
  contractId: string;
  commissionCode: string;
  commissionDate: string;
  commissionRegisterCode?: string;
  commissionRegisterDate?: string;
  categoryCode: string;
  projectName?: string;
  clientUnit?: string;
  buildingUnit?: string;
  supervisorUnit?: string;
  constructionUnit?: string;
  witnessUnit?: string;
  samplingLocation?: string;
  witness?: string;
  witnessPhone?: string;
  inspector?: string;
  inspectorPhone?: string;
  receivedBy: string;
  sampleSource: string;
  testCategory: string;
  testEnvironment?: string;
  mainEquipment?: string;
  testOperator?: string;
  testStartDate?: string;
  testEndDate?: string;
  originalRecordNo?: string;
  retestMode?: RetestMode;
  remark?: string;
  judgmentBasis?: string[];
  testingBasis?: string[];
  testParameters?: string[];
}

/** 更新接样单请求（仅传字段更新，未传字段保持不变） */
model UpdateSampleReceiptRequest {
  contractId?: string;
  commissionCode?: string;
  commissionDate?: string;
  commissionRegisterCode?: string;
  commissionRegisterDate?: string;
  categoryCode?: string;
  projectName?: string;
  clientUnit?: string;
  buildingUnit?: string;
  supervisorUnit?: string;
  constructionUnit?: string;
  witnessUnit?: string;
  samplingLocation?: string;
  witness?: string;
  witnessPhone?: string;
  inspector?: string;
  inspectorPhone?: string;
  receivedBy?: string;
  sampleSource?: string;
  testCategory?: string;
  testEnvironment?: string;
  mainEquipment?: string;
  testOperator?: string;
  testStartDate?: string;
  testEndDate?: string;
  originalRecordNo?: string;
  retestMode?: RetestMode;
  remark?: string;
  judgmentBasis?: string[];
  testingBasis?: string[];
  testParameters?: string[];
}

// M03.F02 任务分配请求
/** 任务分配请求（分配/改派检测负责人） */
model AssignTaskRequest {
  /** 负责人 ID */
  assigneeId?: string;
  /** 负责人姓名 */
  assigneeName?: string;
  /** 计划检测日期 */
  plannedTestDate?: string;
}

// M03.F05-F08 流程批量动作请求
/** 流程批量动作请求（提交/退回/撤回，对 ids 逐单生效） */
model FlowActionRequest {
  /** 接样单 ID 列表 */
  ids: string[];
  /** 流程动作 */
  action: FlowAction;
  /** 操作人（写入流程历史） */
  operator: string;
  /** 退回/撤回原因 */
  reason?: string;
}
