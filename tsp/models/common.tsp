using TypeSpec.Http;

// Common enums shared across M03 flow pipeline.
namespace Lab.Management.Shared;

// M03 试验流程 8 阶段（与 backup FlowStageEnum 一致）
/** 试验流程 8 阶段状态 */
enum FlowStatus {
  /** 接样 */
  receiving,
  /** 任务分配 */
  task_assignment,
  /** 数据录入 */
  data_entry,
  /** 复核 */
  review,
  /** 审批 */
  approval,
  /** 签发 */
  issuance,
  /** 归档 */
  archived,
  /** 完成 */
  completed,
}

// M03 流程动作（submit / return / withdraw）
/** 流程动作 */
enum FlowAction {
  /** 提交（推进到下一阶段） */
  submit,
  /** 退回（打回上一阶段） */
  "return",
  /** 撤回（收回已提交动作） */
  withdraw,
}

// 接样单检测结果（空串 = 未评定）
/** 接样单检测结果 */
enum ReceiptResult {
  @doc("通过")
  "pass",
  @doc("不通过")
  "fail",
  @doc("未评定")
  "",
}

// 流程历史条目（flow_history jsonb 数组元素）
/** 流程历史条目（flow_history jsonb 数组元素，append-only） */
model FlowHistoryEntry {
  /** 动作类型 */
  action: FlowAction;
  /** 动作前阶段 */
  from: FlowStatus;
  /** 动作后阶段 */
  to: FlowStatus;
  /** 操作人 */
  operator: string;
  /** 动作时间 */
  at: string;
  /** 退回/撤回原因 */
  reason?: string;
}

// 流程动作结果
/** 流程批量动作逐单结果 */
model FlowActionResult {
  /** 接样单 ID */
  id: string;
  /** 本单动作是否成功 */
  ok: boolean;
  /** 失败原因（ok=false 时给出） */
  message?: string;
  /** 动作后的流程状态 */
  flowStatus?: FlowStatus;
}
