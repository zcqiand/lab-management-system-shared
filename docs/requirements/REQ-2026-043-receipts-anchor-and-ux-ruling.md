# REQ-2026-043 接样页锚位重排 + UX 反馈补齐 + react 顶栏追平（2026-12-05 人裁批）

> 立案 2026-12-05：用户对四项挂账「按推荐修复」+ react 顶栏截图裁定「没有与 nextjs 对齐」。
> 本文件是该人裁批的流水记录（方向：需求文档记流水，功能清单记余额）。

## 裁定内容（2026-12-05 用户）

1. **接样页锚位错位修正**（nextjs/react 两仓同批）：新建→M03.F01.I03（创建接口）、
   编辑→I04（更新接口）、删除→I05（删除接口）、三态过滤器→**新树行 I11**（原错挂 I06 流程历史接口）。
2. **废弃锚回活**：取消任务按钮挂 M03.F02.I03（2026-09-17 废弃理由「无 entry/tests 挂载」
   已失效——两仓取消按钮 data-fn=I03 + 测试断言在案），树行废弃→已上线。
3. **`??`→`||`**：任务取消后人员列空串不回退「待安排」，两仓同批改 `||`（react 1123c51 / nextjs 5b3a36f）。
4. **基线级 UX 缺口**：表单保存/删除失败无 UI 反馈 + fetchContracts 无 catch——两仓同批补
   toast（sonner）catch，react 挂 Toaster（app/layout 同款）。
5. **react 顶栏追平 nextjs**（2026-11-18 UserMenu 形状）：用户名收进下拉触发器、登出收进菜单项
   （M01.F05.I05），原独立登出按钮退役。

## 树变更

- M03.F01.I11 接样三态过滤器：新增（仅前端，镜像 M03.F02.I04 / M03.F03.I15）→ 开发中。
- M03.F02.I03 任务取消（清空分配）：废弃→已上线（人裁回活）。

## 实施批次

- plan: `xr-code-suite docs/superpowers/plans/2026-12-05-react-human-ruling-fixes-and-header-alignment.md`
- Tasks 1-3 已落（react/nextjs 两仓 `??`→`||` + UX catch + UserMenu），Task 4 树人批本 REQ 锚定，
  Task 5 锚位重排，Task 6 收官。
- vue 仓回放挂账（CHANGELOG 同步清单）。
