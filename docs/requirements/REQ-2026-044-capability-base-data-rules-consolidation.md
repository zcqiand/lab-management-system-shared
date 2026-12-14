# REQ-2026-044 检测能力/基础数据收敛 rules（M06 全域 + M04 四码表，前端直连）

> 状态：**规划**（2026-12-13 立案）
> 决策凭证：ADR-0061（2026-12-13 用户裁决 + scope 四问对齐）；诱因 = 5.138 镜像批执行中翻转（遗留总账 5.138 条记终局）。

## 1. 需求描述

检测能力域（M06：专项/项目/参数/标准/计算方法/技术要求/报告名称/参数界面/报告名称界面）与基础数据域（M04 四码表：型号/规格/等级/牌号）当前在 7+ 后端栈重复实现，面漂移反复实证（5.138：2026-11-22 CT live 13 红 = aspnetcore+springboot 缺 F09 面）。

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

> **批① 收官（2026-12-13）**：验收三项齐——rules 全门绿（vitest 1539/1539 + 门 L0-L5 exit 0）
>
> - CT `CONTRACT_TARGETS=rules` live 全量 42 文件 246 tests 全绿 + rules 树镜像登记
>   M06.F01（I01-I07）/ M06.F02（I01-I10）19 行（免批类①正门两段提案）。实现批 commit：
>   rules 063da49..（specialties/objects/inspection-links 三 routes + 状态面 200/204 统一 +
>   catalog 三族测试）+ CT ace896d（断言面收窄）。rules 鉴权形状核对（批③前置）：rules
>   requireTenant 消费家族同款 HS256 家族 JWT（LAB_JWT_SECRET 同源 nextjs），批③直传 token
>   可校验，无阻。**遗留人裁项**：shared 树 M06.F01.I06/F02.I06/I08 行文「unlink 404」与
>   REQ-2026-001 幂等 204 漂移（实现按 204，见 rules CHANGELOG 批①段注记）；ADR-0061/
>   REQ 措辞「品牌/型号/规格/等级」宜订正为「型号/规格/等级/牌号」（M04 F06 models/F07
>   specs/F08 grades/F09 brands）。
>
> **遗留人裁项处置（2026-12-13 用户批「待人批清单 1=4 按推荐推进」）**：
> ①shared 树 links 族「unlink 404」行文已订正幂等 204——同缺陷同批扩入全部 8 行
> links 族（F01.I06/F02.I06/F02.I08/F03.I06/F03.I07/F04.I05-I07；绑定权威=openapi
> 全 /links DELETE responses=200/204 无 404；资源 DELETE「404 if 不存在」行文是正典
> 不动），tree-change 正门单令牌单写一焚；②措辞已订正「型号/规格/等级/牌号」（本段
> 与 ADR-0061 两处；M04 树行文本就作「牌号」无需动）。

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

## 6. 执行记录（收官 2026-12-14）

- **批①**：rules 门 L0-L5 exit 0；CT 八 target 对 M06/M04 面 404 断言收窄 rules target
  （135f46a）；rules 树承接行 mirror 登记完成（tree_change --apply 免批类①）。
- **批②**：摘面 regen 后 12 栈（nextjs/aspnetcore/springboot/rails/fastapi/kotlin/
  laravel/go/django/angular/flutter/vue）门 L0-L5 exit 0（SDD ledger 全数在案）；
  CT 非 rules target 断言面随批收窄。
- **批③**：前端 rules 直连落地（react e625725 / vue 97fe120 / nextjs d4a9f9e，B3 流程域
  保留本栈）+ rules CORS 全集收口（c98aa1a）。**lab CT CI 历史首次绿**（run
  49190305725，45 连红终结；4 后端 live + saas IdP 真化基座；根修链=42704
  postgres.js URL 启动参数 f63a9d9 + L5 不可达 gate 步撤除 aee1f08〔待人批候选〕）。
  **lab e2e CI 绿**（run 49198416204，132 用例全绿；根修链=gen:shared 步补装 4537805
  ——orval 生成物 gitignored 全新克隆缺失〔nextjs Module not found 打坏 dev server、
  vue Pre-transform error〕+ react/vue env 补 VITE_SAAS_CLIENT_ID 0467b22——LoginPage
  ADR-0019 fail-fast throw，react eager import 整 app 死 38 例 / vue 懒加载仅 login
  死 3 例，本地 fresh-clone sim 复现定性）。
- **prod 部署波**：rules v0.1.4-20261214 先行（M06/M04 面 + CORS 收口在前端仓之前）
  → nextjs / react / vue 随后；探活结果随波补注记。
  **首航三连红根修**：前端仓 Dockerfile 只 clone shared sibling，批② labRules
  orval entry 读 `../lab-management-system-rules/generated/openapi/openapi.yaml`
  → vue v0.3.59 / nextjs v0.3.98 docker build orval ENOENT（run 49200243627 /
  49200222659）；react v0.3.35 deploy 未走到（CI test job L4 牌号弹窗 30s waitFor
  超时=负载假红，本地复跑 21/21 绿定性）。根修=三仓 Dockerfile 追加 rules
  sibling clone（vue ad37615 / nextjs 1252529 / react 4516f25）。
  **复航全绿（2026-12-14）**：vue v0.3.60 / nextjs v0.3.99 / react v0.3.36
  deploy run 49201337111 / 49201346088 / 49201354743 全绿；prod 探活（Mozilla
  UA）lab-vue / lab-nextjs / lab-react `GET /` 200 + lab-rules `/healthz`
  `{"ok":true}` + nextjs `/api/health` 200——REQ-2026-044 全案收官。
- **批③ RN 项（2026-12-14）**：react-native 消费面直连 rules 落地（orval 双源 + mutator 分流 + RN_LAB_RULES_API_URL fail-fast；鉴权零改动直传），挂账批③ 清账。
