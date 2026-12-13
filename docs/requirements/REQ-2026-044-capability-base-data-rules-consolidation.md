# REQ-2026-044 检测能力/基础数据收敛 rules（M06 全域 + M04 四码表，前端直连）

> 状态：**规划**（2026-12-13 立案）
> 决策凭证：ADR-0061（2026-12-13 用户裁决 + scope 四问对齐）；诱因 = 5.138 镜像批执行中翻转（遗留总账 5.138 条记终局）。

## 1. 需求描述

检测能力域（M06：专项/项目/参数/标准/计算方法/技术要求/报告名称/参数界面/报告名称界面）与基础数据域（M04 四码表：品牌/型号/规格/等级）当前在 7+ 后端栈重复实现，面漂移反复实证（5.138：2026-11-22 CT live 13 红 = aspnetcore+springboot 缺 F09 面）。

用户裁决（2026-12-13）：**这些域全部收敛 rules 服务**（X18 槽，2026-11-22 已上线 lab-rules.xiangru.uk），前端直连 rules，各栈后端不再保留这些端点及相关代码。B3 流程域（合同/接样/样品/检测记录）留各栈不动。

## 2. Scope 对齐记录（2026-12-13 人裁四问）

1. 范围 = **M06 全域 + M04 四码表**（M05 查询统计不收敛）。
2. B3 流程域**留各栈**（其对检测项目/参数/报告名称/界面 config 的引用照旧）。
3. 前端形态 = **直连 rules**（rules 补 CORS 白名单覆盖全部前端 origin，同 JWT 直传；不走 BFF）。
4. 节奏 = **分三批**，每批全门绿再推进。

## 3. 批次计划

### 批① rules 承接面补齐 + CT 断言面重写

- rules 补齐 M06.F01/F02/F04-F08 + M04 四码表面（现状仅 M06.F03/F10 落地；语义基准 =
  nextjs 已落实现 / springboot F01-F08 正典——F09 按 rules 原实现保留）。
- 注意 rules 状态面分叉在案（rules 201 vs 契约 200/204）——承接面统一收敛到 shared 契约
  状态面（create 200 / link·unlink·delete 204），旧 201 形状随批改。
- CT：M06+M04 面 op 只保留 rules target 断言（per-target domain applicability，与 5.128(b)
  治理候选同源，本批以 CT 仓内 target×domain 过滤最小实现，不动 stack.json）。
- 树面：rules 树镜像登记承接的 F/I 行（免批类①）；shared BASE 树 F09 等行状态推进随验收走。

### 批② shared 契约摘面 regen + 各栈后端删除

- shared 契约摘除 M06/M04 route 面（消费栈 tsp 生成面摘除；rules 的面**不摘**——rules
  保留为该域实现仓；摘面只针对消费栈，rules 自有契约文件保留）。
  ⚠ 摘面形状须批内定谳（候选：a. shared 消费 tsp 面摘 route 节点；b. 消费栈 stack.json
  排除面——stack.json 禁改，须人批）。**摘面方案先报人裁再动手。**
- 各栈后端删除 controller/service/store/entity/EF 映射/测试/码表种子消费点——删除清单
  per 栈盘点后进批计划；react/vue 等前端仓暂不切换（批③做）——过渡期前端打的本栈端点
  没了，**批②落地后前端 M06/M04 页面即断**，故批②与批③须背靠背（或同批）执行。
- B3 流程域端点不动；B3 页面对字典的消费改打 rules（随批③前端切换一并落）。

### 批③ 前端切换

- 全前端仓（nextjs/react/vue/angular/flutter/…在架消费 M06/M04 的仓）数据层 base URL
  切 rules：rules 补 CORS 白名单（全部前端 origin，dev+prod）；同 JWT 直传（rules 鉴权
  形状核对——现行 token 是否与 lab 各栈同签发/同校验，批①先核）。
- nextjs 仓内 B3 域 API routes 保留（流程域仍走本栈），字典域 proxy routes 摘除或转直连。

## 4. 验收

- 批①：rules 全门绿 + CT live（rules target）全绿；rules 树承接行登记齐。
- 批②：摘面 regen 后 7 栈 L0-L5 绿（route-parity 与摘后面一致）；CT 非 rules target 对
  M06/M04 面 404 断言。
- 批③：前端切换后 lab e2e 绿；CT live 全 target 收敛；prod 部署波探活。

## 5. 风险与挂账

- 契约描述×生成器指纹域在册（一处描述=全消费仓漂移）——摘面 regen 波按指纹域配方执行。
- 树 M06/M04 行处置（废弃 vs 摘除）与 shared BASE 行状态推进，走人批正门（ADR-0061 即凭证）。
- CT per-target domain applicability 治理改动（TARGETS 加 face 声明）是 5.128(b) 候选，
  本批仅做仓内最小过滤实现，stack.json/TARGETS 治理面不动。
