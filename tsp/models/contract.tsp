using TypeSpec.Http;

// Contract — 合同/委托（M02.F01）。平台级（实验室单租户，无 tenant_id）。
namespace Lab.Management.Shared;

/** 合同状态 */
enum ContractStatus {
  /** 在用 */
  active,
  /** 已归档 */
  archived,
}

/** 检测委托合同（M02 委托登记主实体） */
model Contract {
  /** 合同 ID */
  id: string;

  /** 租户 ID */
  tenantId: string;

  /** 合同编号 */
  contractCode: string;

  /** 委托单位 */
  clientUnit: string;
  /** 委托单位五语孪生（refdata-i18n ①数据孪生：键=locale（en/zh-TW/ja/de/es），值=译文；可空=未灌译文回落基列） */
  clientUnitI18n?: Record<string>;

  /** 工程名称 */
  projectName: string;
  /** 工程名称五语孪生（refdata-i18n ①） */
  projectNameI18n?: Record<string>;

  /** 工程地点 */
  projectLocation?: string;
  /** 工程地点五语孪生（refdata-i18n ①） */
  projectLocationI18n?: Record<string>;

  /** 施工单位 */
  constructionUnit: string;
  /** 施工单位五语孪生（refdata-i18n ①） */
  constructionUnitI18n?: Record<string>;

  // 逻辑 FK → inspection_specialties（M06 已废弃，不强制）
  /** 检测专项 code（逻辑引用 M06 检测专项，不强制） */
  inspectionSpecialtyCode?: string;

  /** 建设单位 */
  buildingUnit?: string;
  /** 建设单位五语孪生（refdata-i18n ①） */
  buildingUnitI18n?: Record<string>;
  /** 监理单位 */
  supervisorUnit?: string;
  /** 监理单位五语孪生（refdata-i18n ①） */
  supervisorUnitI18n?: Record<string>;
  /** 送样人员 */
  inspectionPerson?: string;
  /** 送样人员五语孪生（refdata-i18n ①） */
  inspectionPersonI18n?: Record<string>;
  /** 送样人员电话 */
  inspectionPhone?: string;

  /** 见证单位 */
  witnessUnit: string;
  /** 见证单位五语孪生（refdata-i18n ①） */
  witnessUnitI18n?: Record<string>;
  /** 见证人 */
  witness: string;
  /** 见证人五语孪生（refdata-i18n ①） */
  witnessI18n?: Record<string>;
  /** 见证人电话 */
  witnessPhone?: string;

  /** 联系人 */
  contactPerson?: string;
  /** 联系人五语孪生（refdata-i18n ①） */
  contactPersonI18n?: Record<string>;
  /** 联系电话 */
  contactPhone?: string;

  /** 签订日期 */
  entrustedDate?: string;

  /** 合同状态 */
  status: ContractStatus;

  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
}

/** 创建合同请求（字段语义同 Contract 实体） */
model CreateContractRequest {
  contractCode: string;
  clientUnit: string;
  projectName: string;
  projectLocation?: string;
  constructionUnit: string;
  inspectionSpecialtyCode?: string;
  buildingUnit?: string;
  supervisorUnit?: string;
  inspectionPerson?: string;
  inspectionPhone?: string;
  witnessUnit: string;
  witness: string;
  witnessPhone?: string;
  contactPerson?: string;
  contactPhone?: string;
  entrustedDate?: string;
  status?: ContractStatus;
}

/** 更新合同请求（仅传字段更新，未传字段保持不变） */
model UpdateContractRequest {
  contractCode?: string;
  clientUnit?: string;
  projectName?: string;
  projectLocation?: string;
  constructionUnit?: string;
  inspectionSpecialtyCode?: string;
  buildingUnit?: string;
  supervisorUnit?: string;
  inspectionPerson?: string;
  inspectionPhone?: string;
  witnessUnit?: string;
  witness?: string;
  witnessPhone?: string;
  contactPerson?: string;
  contactPhone?: string;
  entrustedDate?: string;
  status?: ContractStatus;
}
