# CHANGELOG — lab-management-system-shared

格式参照 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

## [Unreleased]

- **5.147 分页 @doc 事实校准（2027-01-01 人裁窗口，commit 0888649）**：通用 `Page<T>`
  page/pageSize @doc 中性化（「具体语义以各 op 级 @doc 为准」，2026-11-01 人裁文案）；
  切片域 8 op @doc 改 1 基切片语义（旧文案「回显不切片」已与实现事实相反）——
  contracts/samples/test-records/sample-receipts（nextjs oracle：page 缺省 1、pageSize 缺省 20）、
  inspection-catalog 四码表（rules oracle：page 缺省 1、pageSize 缺省=total，显式传正整数才切片）；
  回显域 7 op（dictionary ×4 / param-interfaces / report-names / report-name-interfaces）
  现文案与实现一致不动。纯描述零线格式漂移。tracker 5.147 勘误记 Ruling：旧定稿表
  （2026-11-01，24 op）写于 M06 摘面波前，现契约 15 op。兄弟仓同步清单：17 消费仓 regen
  镜像（nextjs/react/vue/react-native/rules/springboot/aspnetcore/kotlin/go/django/rails/
  fastapi/flutter/harmonyos/android/laravel/swift；nextjs/vue/django/harmonyos 生成面零
  diff 仅 marker 推进）。


- feat(seeds): **refdata-i18n 批 Task 10——①参考数据译文全量落库：12 表 2789 行 `<col>_i18n` 五语孪生值（术语表组合引擎管线）**：12 域 24 ①类列（objects name+source_project_name / standards+brands+models+specs+grades name+remark / param_interfaces+report_name_interfaces name+description / report_names name+full_name+summary_name+description / calc_methods remark+rounding_rule / parameters name+unit / tech_req clause）经 `_work/i18n-refdata/` 管线产出——term-glossary.json **2087 词条五语术语表**（多字碎片全收+整句词条逃生舱+单字上下文定译，13 批 gloss 文件合并，24 列贪心分解缺口=0）→ p2-build.mjs 贪心分解组合（en/de/es 空格 join+全角标点归一、ja/zh-TW 直连）→ validateTranslations **ALL-GREEN**（keyCountOk/CJK 残留/术语一致性三查零缺）→ p2-apply.mjs 查表写入 2789 行（brands 51+calc_methods 120+grades 386+models 98+objects 111+param_interfaces 76+parameters 725+report_name_interfaces 5+report_names 30+specs 125+standards 108+tech_req 954；纯 ASCII cell 不补丁自然回退基列）。无 code/id 复合键表（calc_methods/technical_requirements）行定位=键函数（自然键+被补丁列基值，build/validate/apply 三方同一函数）。lab_dev 重灌后 live 探针 8 域 `Accept-Language: ja` 全见日文（parameters 725/objects 111/standards 108/tech_req 954 clause/calc_methods 118 remark/param_interfaces 76/report_names 30/catalog specs+grades+brands remark）。en 长句为逐词组合机械味=方案 A 案设计内取舍。门禁全绿（rules）。兄弟仓同步清单：无代码面改动（消费仓 Task 7 已接 i18n 字段，本批纯种子数据）。

- feat(contract): **refdata-i18n 批 Task 7——①孪生字段全量进契约（66 字段，只加不改）**：`tsp/models/` 10 文件实体 DTO 加 `*I18n?: Record<string>`（objects 2+parameters 2+standards 1+junction remark 2+catalog 四码表 8+report_names 4+report_name_standards 1+report_name_interfaces 2+param_interfaces 2+calc_methods 2+tech_req 3+contracts 10+sample_receipts 19+samples 7+test_records 1；+Task 4 specialties 1=67 面对齐 schema 67 列）；Create/Update 请求模型不加（翻译走种子管线非写端点，Task 4 先例）；`npm run emit:openapi` generated/openapi.yaml 67 I18n 落面。消费仓 regen 同批：rules（api-types 30 处 I18n）/react/vue/angular/react-native orval（nextjs 生成面不入库零 diff）/kotlin jvm-ktor/android/harmonyos/swift/flutter 四栈。**伴生真缺陷（rules 实付 TDD 红先修）**：rules objects list 漏包 toDto——`*_i18n` null 直出违 optional 语义，修复在 rules 仓。CT 四域断言（objects/parameters/grades/tech_req 存在形状）同批。门禁全绿（shared）。兄弟仓同步清单：rules/contract-test/react/vue/angular/react-native/nextjs/kotlin/android/harmonyos/swift/flutter（codegen+断言各归本仓）。

- feat(db): **refdata-i18n 批 Task 6——①数据孪生全量 DDL：67 列 jsonb 就位（schema+migration 0002）+ ③类零孪生护栏 + seed-db 语言副本行镜像修复**：`src/db/schema.ts` ①类 20 表 66 新列（`<col>_i18n jsonb` nullable，{en,zh-TW,ja,de,es} 缺键回落基列；+Task 3 specialties.name_i18n=67）；`drizzle/0002_refdata_i18n_columns.sql` 纯 66 条 ADD COLUMN（无类型意外，lab_dev/lab_test 双库已应用，lab_dev `--reset` 重灌 post-flight 对账过）；③类零孪生护栏=`_work/i18n-refdata/check-no-engine-twins.mjs`（tech_req expression/comparison/conditions/target_value/value_type/judgment_mode/grade/spec/model/brand/sieve + calc formula/algorithm_type + report_names.template_path + samples.model/grade + 电话/日期模式，扫 schema.ts+drizzle/*.sql，PASS）。**①清单「等」封闭裁定**：recon cjk>0 自然语言列减③减码值/电话/日期（spec 未点名三处入①=sample_receipts.assignee_name/conclusion、samples.specification、tech_req.unit 同 parameters.unit 显示单位原则；samples.model/grade 与 tech_req.sieve 值域列不建=③同理）。seeds 不加空占位（seed-db 行键派生，缺键=NULL 行为零变化，译文 Task 10/11 直写真键）。**seed-db 修复（TDD 红先修）**：`mirrorTenantRows` 对 B 案语言副本行（tenant 后缀 -tw/-en/-ja/-de/-es，正典 seeds-i18n/_meta.json locales）跳过镜像——副本行同 contract_code 镜像进 SSO 租户撞 (tenant,code) 唯一索引（lab_dev --reset 实付 dup key，B 案 2026-12-28 遗留 latent bug，本批首灌全量 i18n+mirror 组合暴露）；`tests/seed-db.test.ts` 新钉 1 例（红→绿）。门禁全绿（shared/rules 双仓）；rules 全量 vitest 1590/1590 verdict 分布零变化。兄弟仓同步清单：rules（gen-shared schema pull 镜像 67 列同批 commit）。

- feat(contract): **refdata-i18n 批 Task 4——InspectionSpecialty 契约出参加 nameI18n 五语孪生（方案 A 案①数据孪生首字段）**：`tsp/models/inspection-dictionary.tsp` InspectionSpecialty 加 `nameI18n?: Record<string>`（optional object，emit 为 additionalProperties: string——键=locale（en/zh-TW/ja/de/es），值=译文；可空=未灌译文行）+ `npm run emit:openapi` generated/openapi/openapi.yaml 随批。**只加不改**（既有字段零触碰，消费仓无 breaking）。消费仓 regen 归属：rules 本批已 gen-shared（api-types+schema pull 同批）；nextjs/aspnetcore/springboot/react/vue 五仓 marker 落后=Task 7 codegen 四栈正批面（CT gate L2 §3 staleness 中间态，Ruling 在 SDD 台账）。门禁全绿。兄弟仓同步清单：rules（gen 产物，本批主仓随批）、contract-test（断言同批）。

- feat(db): **P0 试金石——inspection_specialties.name_i18n 五语孪生列（refdata-i18n 五语批 Task 3，2026-12-29 人批 plan）**——schema.ts 加 `nameI18n: jsonb("name_i18n")`（nullable：种子未补键的行照常出库，契约层回落基列）；drizzle-kit generate 正门产 `drizzle/0001_specialties_name_i18n.sql`（仅 ADD COLUMN）+ meta snapshot/journal 同步；seeds/inspection_specialties.json 9 行补 `name_i18n`（en/zh-TW/ja/de/es，单源=`_work/i18n-refdata/term-glossary.json` 108 条术语表查表写入，不手写译文；zh-TW 简繁校对）。lab_dev 迁移+`--reset` 重灌：9 基行 `name_i18n->>'en'` 全非空（en 空值 45 行 = seeds-i18n B 案语言副本行 `-en/-ja/...` 后缀，译文住基列 name、孪生列 NULL 属预期形状，两机制并存）。**lab_test 同批补迁移+重灌**（seeds 现携带 name_i18n 键，test 库未迁移则下次灌库 42703）。shared vitest 32/32 + tsc 绿。镜像面：rules ORM pull-schema 延后 Task 4（rules 仓 2026-12-28 在途 locale-scope 批阻塞 L3，exit 2 已报人）。兄弟仓同步清单：rules（Task 4）、契约（Task 4）。

- feat(seeds): **P1a 码值规范化——code/official_no 中文段 → 通用英文 kebab-case（refdata-i18n 五语批 Task 2，2026-12-29 人批 plan）**——seeds/ 11 文件 1379 格段级替换（37 独立中文段 slug-map，按 `-_/` 切段防子串误伤；official_no 一~九 → 1~9），幂等复跑 0 变更；FK 合图对照 HEAD 悬挂集逐字节一致（unique 578 全为 seeds 外表引用的固有业务流水号，零新增）。`seeds-i18n/` 11 文件 6895 行由生成器重生成（`_work/2026-12-27-i18n-data/base-lab-seeds` 快照先同步新 base 再 `build-lab-seeds.mjs` 重跑——生成器保持正典，直改会被下次再生成冲回）。fix(scripts)：**seed-db.mjs 大表分批 buildUpsertBatches（MAX_BIND_PARAMS=30000）**——seeds-i18n technical_requirements 7905 行 × 25 列单条 INSERT 40542 bind 参数炸 PG 协议（"bind message has 40542 parameter formats but 0 parameters"，dev/prod 加灌 i18n 后必炸的真缺陷）；TDD：tests/seed-db.test.ts 增 2 例（超限拆批/小表单批，红证在案 15/15 绿）。lab_dev `--reset` 重灌后码列非 ASCII = 0。镜像面：lab-angular `src/data/generated` 11 文件 672 格同款替换（camelCase 键）；lab-nextjs/CT fixtures/契约 examples 码形扫描零命中免改；nextjs 测试锚 `IP-0001-凝结时间` 为「参数码-name 基列」合成断言不受码值规范化影响。兄弟仓同步清单：lab-angular（同批已改）。

- feat(seeds-i18n): **en trim 连带回放——技术要求 label 大小写对齐（2026-12-28 人批收尾批 Task 1 连带）**——cache-en.json 30 目标键 trim（菜单标题瘦身为 ≤28 紧凑名词，正典表与全过程见 saas-identity-platform-shared CHANGELOG 同批条）后 `build-lab-seeds.mjs` 确定性重生成，本仓唯一连带 = `seeds-i18n/inspection_param_interfaces.json` 46 行 label「Technical requirements」→「Technical Requirements」（参考数据 label 与检测能力菜单标题共用 zh 键「技术要求」，trim 大小写方向一致；diff 对账 uniq 计数实证无其他键混入）。base `seeds/` 一行不动。
- feat(seeds): **i18n 种子分文件 B 案（2026-12-28 人裁）**——语言副本行退役混排进
  `seeds/`（混排会冲全家族种子数量护栏：nextjs 种子护栏 12 件 + rules 孪生 helper +
  CT 断言面），改住独立 `seeds-i18n/`：26 表全量 5 语副本行 32,270 行 + `_meta.json`
  （生成器 `_work/2026-12-27-i18n-data/build-lab-seeds.mjs`，validate ALL OK）。
  `seeds/` 保持 base 口径，护栏/CI/CT 零触碰。`scripts/seed-db.mjs` 增
  `shouldIncludeI18n`（库段 *_test→false / dev·prod→true，无库名段 fail-fast）与
  `mergeI18nTables`（副本行按表追加、不就地污染入参、未知表名炸）；CLI 按库名分流
  加灌（upsert 冲突锚同 base 逐表 PK 不变）。TDD：tests 增 4 例契约（红证在案）+
  d.mts 两函数声明。兄弟仓同步清单：saas-shared（同款 mergeI18nRows）、lab-nextjs。
- docs(req): **REQ-2026-044 §6 追加批③ RN 项执行记录（2026-12-14）**——react-native
  消费面直连 rules 落地（orval 双源 + mutator 分流 + RN_LAB_RULES_API_URL fail-fast；
  鉴权零改动直传），挂账批③ 清账。shared 侧仅 REQ §6 追加一行，契约面零改动。
  兄弟仓同步清单：react-native（CHANGELOG + session.json 同批入账）。
- docs(req): **REQ-2026-044 部署波收官补注（2026-12-14）**——§6 补首航三连红根修
  （前端仓 Dockerfile 补 clone rules sibling：vue ad37615/nextjs 1252529/react
  4516f25）+ 复航 v0.3.60/v0.3.99/v0.3.36 deploy 三绿 + prod 探活全绿（lab-vue/
  lab-nextjs/lab-react `/` 200 + lab-rules `/healthz` ok）。REQ-2026-044 全案收官。

- docs(req): **REQ-2026-044 收官注记（批②+批③背靠背 2026-12-14）**——§6 执行记录落档：
  批② 12 栈 L0-L5 exit 0 + CT 404 断言面；批③ 前端 rules 直连（react/vue/nextjs）+
  rules CORS 收口 + **lab CT CI 历史首次绿**（run 49190305725，45 连红终结：42704
  postgres.js URL 启动参数根修 f63a9d9 + L5 不可达 gate 步撤除 aee1f08〔待人批候选〕）
  + **lab e2e CI 绿 132 用例**（run 49198416204：gen:shared 步补装 4537805 +
  VITE_SAAS_CLIENT_ID 补键 0467b22，根因链见 §6）。prod 部署波（rules 先行）随波补注记。
  兄弟仓同步清单：contract-test/e2e/react/vue/nextjs/rules（各自 CHANGELOG 已同批入账）。
- fix(scripts): migrate-db.mjs DATABASE_URL 形态反向解析 PG_*（2026-12-14）——drizzle.config.ts
  只认 PG_*（fail-fast，ADR-0019），DATABASE_URL 形态入口（两家族 e2e ci.yml 的
  `DATABASE_URL="$E2E_DATABASE_URL" node scripts/migrate-db.mjs`）此前 drizzle-kit 子进程
  读到空 PG_HOST 直接退出=`PG_HOST env required`，两家族 e2e 定时 CI 连红 5 天
  （lab run 49077478941 / saas 同形状）。修：DATABASE_URL 在场时解析 hostname/port/
  user/password/dbname 灌 PG_*（显式 PG_* 优先不覆盖）。red→green 本机实证：lab_test/
  saas_test 双库 `PG_HOST env required`→`migrations applied successfully`。
  兄弟仓同步清单：saas shared 同款同批。

- feat(contract)!: **REQ-2026-044 批② Task 2——M06/M04 route 面摘除（ADR-0061 人裁候选 a）**：
  main.tsp 删 8 行 route import（inspection-dictionary/catalog/technical-requirements/
  calculation-methods/report-names/param-interfaces/report-name-interfaces/calc），emit 后
  摘面路径 0、B3 十路径 + print 三路径在位；models/*.tsp 源文件保留（omit-unreachable-types
  自动剪）。契约快照测试同批重钉：M06/M04 面负断言（not.toContain + 哨兵面在位防误伤）+
  B3/print 正断言。门 L0-L5 exit 0（L5 端点↔树 1:1 绑定 PASS）。**M06/M04 SSOT 自此迁
  lab-management-system-rules 仓本地 tsp（rules 27f0dcb）**——M06/M04 演进只改 rules 仓。
  兄弟仓同步清单：rules（Task 1 已落 27f0dcb）；全消费仓 regen+删除=本批 Task 3-17
  （推送波次见 suite 计划 Task 18）。

- docs(tree): **links 族 8 行「unlink 404」行文订正幂等 204（2026-12-13 用户批「待人批清单 1=4
  按推荐推进」）**——REQ-2026-044 批① 收官注记人裁项①落地：tree-change 正门（单令牌单写一焚，
  --status「无待处理提案」亲见），F01.I06/F02.I06/F02.I08（批①注记原点名 3 行）+ 同缺陷同批
  扩入 F03.I06/F03.I07/F04.I05-I07 共 **8 行 links 族**；绑定权威=shared openapi 全 /links
  DELETE responses=200/204 无 404（亲见），CT 正典「重复 unlink 未命中同样 204（REQ-2026-001
  语义）」；资源 DELETE/GET/PUT「404 if 不存在」行文（M02.F01.I02/M04.F06.I03）是正典不动。
  同批 REQ-2026-044 措辞订正「品牌/型号/规格/等级」→「型号/规格/等级/牌号」（人裁项②；M04
  树行文本就作「牌号」无需动）+ 批① 收官注记补人裁处置记录。

- docs(contract): **tsp/models 中文 @doc 全量补齐（2026-12-12 人裁 A 案「@doc 进契约 + 全家波浪」）**——
  models 13 文件全量中文 doc：8 零注释文件（sample/contract/sample-receipt/calculation-method/
  inspection-catalog/inspection-dictionary/technical-requirement/test-record）+ 5 部分缺口
  （common/report-name/param-interface 补缺、calc/print 校对达标）。**用户三处措辞修正随批**
  （contract.tsp）：inspectionPerson/inspectionPhone 检测人员→**送样人员**（电话）、
  entrustedDate 委托日期→**签订日期**。model 级全覆盖 + 字段级只写
  「不写看不懂」的（逻辑 FK/jsonb/状态语义/选行键），request 模型一句模型级说明（仅传字段更新
  等更新语义）；`//` meta/历史注记不动。编译验证零报错；openapi.yaml diff = +377/−19，减行
  全部定性为「enum 增成员 doc 触发 emitter 标准 `$ref`→`allOf` 包裹」19 处 1:1（语义等价，
  OpenAPI 组合正典形态），零意外变更。**同步清单（18 消费仓 regen 随批）**：nextjs/react/vue/
  react-native/rules（gen:shared）+ springboot/aspnetcore/go/kotlin/django/laravel/flutter/
  swift/rails/fastapi/android/harmonyos（gen-shared.sh）逐仓 regen→gate→commit。

- chore(db): **drizzle 全量 re-baseline——0000_target_ddl.sql refresh（2026-12-10 人批
  「两项待人裁 按推荐推进」，go CI 建库快照过旧挂账 #13 解挂批）**——`drizzle/` 全删重出
  单件 `0000_target_ddl.sql`（621 行）+ 单 snapshot，journal 0000 恢复 `0000_target_ddl`
  正典 tag（先例 2026-11-09 批 / ae121e7）。DB 真源 `src/db/schema.ts` 零改动——本批只让
  0000 文件追上 0002-0016 已应用态（tech_req 九键 PK 含 conditions、0013 参数三键摘列、
  0007 对象↔专项 junction、0008 样品摘列、0006 data→ext 改名、0002 摘列等全部烘进
  CREATE TABLE 形状），无 TYPE churn 无破坏性迁移，本地双库与 prod 不需要 rebaseline。
  验证链：再生后二次 `db:generate` 零 diff（"No schema changes"）+ 门 L0-L5 exit 0
  （L4.db.idempotent "Drizzle schema is idempotent." PASS）。消费面影响：唯一 raw 消费者
  lab-go ci.yml 只取 0000（其 0001_early_quasimodo.sql 引用在 master 已 404、curl -f
  失败被 psql 管道尾吞掉=长期静默单件态，随批改 ci.yml 摘死行并注记）；rules ci.yml 按
  `[0-9]*.sql` 顺序全链应用，单件形状天然兼容零改动。

- chore(templates): **sync-templates CONSUMERS 摘 react/vue 四消费位（2026-12-03 docx 兜底退役镜像批随批，上批 1be8f22 预告位）**——react `src/data/templates`/`public/templates`（react 已转 print SPA 直连，manifests/inject 本地自治同 nextjs）与 vue 两消费位（vue 模板资产整体退役 36a3fc3）从 CONSUMERS/ALLOWED_EXTRA 摘除。**四位全空：assets/templates docx 单源零消费，parity 门与 docx 资产整体退役待人裁**（本批不动 assets，parity --check 空集 exit 0 实测）。ARCHITECTURE.md 模板同步行同步改述。
- chore(templates): **sync-templates CONSUMERS 摘 nextjs 两消费位（2026-12-03 docx 兜底退役批随批，人裁「不要兜底了，模板交给 print」）**——nextjs `src/data/templates` 与 `public/templates` 两消费位从 CONSUMERS/ALLOWED_EXTRA 摘除：nextjs docx×30+public/templates 整目录已 git rm（模板渲染面唯一路径=print 渲染服务），inject.json×29+manifests.ts 为 nextjs 本地自治（grid manifest 真源，print 链取数源装配 SSOT 消费）。react/vue 四消费位暂留，待其镜像退役批同摘（届时评估 assets/templates docx 单源与 parity 门整体退役）。同步清单：nextjs 退役批同 commit；react/vue 挂镜像批。
- feat(tree): **M03.F01.I07 措辞改述（2026-12-03，tree_change --approve 人批）**——「接样单 ext 字段补录」→「接样单 ext 字段维护」，描述去「补录」改「持久化到 Sample.ext（录入面=样品维护 extDefs 表单）」；PUT /api/samples/{id}/ext 与 ext:<key> 取数链语义不变，行不废弃只改述。令牌焚账 `.state/tree-change.applied.json`（applied_at 2026-12-03T13:24）。
- chore(templates): **110 inject 死源 repoint shared 单源份 + sync-templates 积欠漂移收口（2026-12-03）**——assets/templates 两份 110 inject 补 repoint（IP-0023→IP-0757 ×3 / IP-0012→IP-0022 ×3，④ 批消费仓六份已改、shared 份漏改被本仓门 templates-parity 咬出）；随批 sync-templates 全量分发清偿积欠：react/vue 各 58 docx（84150f7 docx 源修复批起只回放 nextjs 的欠账）+ nextjs inject ×16（判定依据单值收口等批的行差欠账）。parity --check 0，门 L0-L5 绿——12-03 前批照录的「templates-parity 既有 foreign 红」随之销账。同步清单：nextjs/react/vue 同批回放提交。

- fix(seeds): **sample_receipts 判定/检测依据数量约束批（2026-12-03 用户令「判定依据最多 1 个和检测依据最多 2 个」）**：收样单基依据数组全表面整理——判定依据本就合规（161 行 1 个/14 行 0 个，零改动）；检测依据 70/175 行超限（5~13 个不等，10 个 RN × 7 行同 RN 七行完全一致——生成器当初把该 RN 全部方法标准堆进数组，RN-101 水泥 13 个/RN-110-1 卷材 11 个最重）。**裁剪规则（2026-12-03 人裁「按运行时覆盖度留」）**：每行保留「被该 RN 参数计算方法命中最多的 2 个标准」（并列按现顺序；零命中如 RN-103-2 退现序前 2）——运行时检测依据=接样单数组∩参数 calc 标准集（DataEntryPage 双标准解耦 2026-11-25 人裁），覆盖度优先即运行时损失最小化；RN-101→1346+176/RN-103-1→JG/T 494+JGJ 52 等 10 RN 映射由 `_work/trim-receipts-testing-basis.py`（rules 仓过程件）确定性产出，dry-run 预览→--write 直写唯一源。护栏随批：rules 仓新件 `tests/seeds/sample-receipts-basis-limits.test.ts` 两钉（判定 ≤1 允许 0 / 检测 ≤2 允许 0-1，仅数量不变量不钉内容），红目击 1F（检测 70 违例行在册，gate L4 FAIL 10:00 落 gate.partial.json）→ 裁剪 → 绿。验证链：rules/nextjs 门全绿（nextjs 经 loadSharedSeedCamel 直读唯一源无副本，测试零内容钉实证不破）；shared 唯一红=templates-parity 既有 foreign 红照录；lab_dev+lab_test 双库 --reset 重浇 + seed:check clean + DB 探针（双库 testing_basis>2=0/judgment_basis>1=0/RN-101 实值 1346+176/lab_test 租户面 acme×175 全对）。契约面核证：testingBasis?: string[] 无数量约束，纯数据收敛不触契约（CT 免同步）。

- feat(seeds): **批R58 JC/T 483 拆码挂链收尾批（2026-12-02，用户贴 RN-110-2 UI 粘贴单→定性=2026-12-02 拆码批执行面漏改）**：2026-12-02 拆码批清零 IP-0023 的 TR 行（→IP-0757 最大拉伸强度 + IP-0017 断裂伸长率复用），但 rnp/junction/pi_links 挂链没跟——importedParams=sp∪tr 口径下 IP-0023 导入痕迹零 → RN-110-2「缺导入 1」复发。本批四链面纯值换指零增删行（`_work/r58-split-relink.py` 文本级替换保留行尾风格）：`inspection_report_name_parameters` RN-110-2 × IP-0023→**IP-0757**、`inspection_object_parameters` OBJ-SP01-P10 / OBJ-SP07-P15 × IP-0023→**IP-0757**、`inspection_param_interface_links` IP-0023 default→**IP-0757**（default link 一行随迁非摘除，coverage 守卫 R24 清单摘 IP-0023 出列 68→67）。症链：批R50 缺导入 2→1 → 批R54 IP-0023 出列 RN-110-2 归零 → 2026-12-02 拆码批链面漏改 → 本批归零（全产品线闭环）。验证链：rules coverage 守卫新钉真红目击（新钉红/其余 5 钉绿）→ 种子换指 → rules seeds 1141/1141 → 双库 --reset 重浇 + seed:check clean + DB 探针（四链面落位、IP-0023 全库零残留、TR 1581 不变）→ v3 探针缺导入全集=0 → rules 门全绿，shared 门 L4 红=templates-parity 既有 foreign 红照录。**范围外挂账**：nextjs 110 报告 p3 取值源 param:IP-0023 ×3 死源（src inject + manifests.ts + vendor 副本）+ react/vue 镜像（含批R49 欠账 IP-0012 同欠）——随模板/PDF 批收口，禁顺手动模板领地。
- feat(seeds): **IP-0715 拆码批（2026-12-02 用户裁「拆码」）**：GB/T 19250-2013 表3 可溶性重金属按元素拆码——TR 4 行（spec=铅Pb/镉Cd/铬Cr/汞Hg）改挂四子码 **IP-0758 可溶性铅 ≤90 / IP-0759 可溶性镉 ≤75 / IP-0760 可溶性铬 ≤60 / IP-0761 可溶性汞 ≤60**（unit mg/kg，元素出 spec 轴，spec 轴回归纯规格语义）；IP-0715 拆码后零引用随批摘码（批R49 摘 IP-0012 先例）；object_parameters 绑定 1→4 行改挂子码。执行偏差在案：本批提到批次提交前先行——shared 四码表↔TR 对齐守卫（catalog-tr-model-alignment）报元素行 spec 缺字典为真阳性，拆码即正解，放宽守卫属禁区故提前执行。counts 随批：parameters 724→**727**（+4−1）、object_parameters 1079→**1082**、TR 1581 不变。验证链：新护栏 wp-heavy-metal-element-split-20261202 四钉 + 批R34-批4 元素四钉翻面 + wp-coating KEEP_SPEC 白名单收口——红目击 9/9→绿；双库 --reset + seed:check clean + 探针全对（四码 90/75/60/60、IP-0715 清零）→ rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录（nextjs 侧模板批所致非本批面）。
- feat(seeds): **卷材/涂料域规格轴重塑批（2026-12-02 用户四裁：A 厚度留 spec 轴 / B 条件族迁 conditions / C 类别·型号迁 model / D JC/T 483 拆码）**：①B 族 157 行 spec→conditions（处理/老化/温度档/基面部位/方向/时点，规格轴回归纯规格语义，remark 带批溯源后缀）；②C 族 9 行 spec→model（GB 50208 涂料类别 反应型/水乳型/聚合物水泥 ×6 + 防水毯工艺型号 针刺法/覆膜法/胶粘法 ×3，判定表按类别/型号分列故越维门无险）；③D 族 6 行 IP-0023 拉伸粘结性双子指标拆码——最大拉伸强度新立 **IP-0757**（unit MPa，执行偏差在案：断裂伸长率复用通用码 IP-0017 免同语义双码，取代「两个新码」原案）、试验条件（标准条件/28d浸水后）迁 conditions；④specs 字典 P10 73→5（3mm/4mm/5mm/PE/S，68 行退役——三面零引用实证 samples/records 全零）；⑤models 字典按需供货 6 行（涂料类别 3 + 土工合成材料防水毯型号 3，GB 50208-2011 表A.2.1/A.4.3 溯源）。**范围外挂账**：GB 18242-2008 PE/S 上表面材料 ×2（建议同构迁 model）、IP-0715 有害物质按元素分列 ×4（建议另批拆码）。counts 快照随批：parameters 723→**724**、specs 193→**125**（TR 1581 不变——纯键值迁移零增行）。验证链：新护栏 wp-coating-spec-axis-reshape-20261202 七钉红目击 7/7→绿 + 9 生成守卫轴分派 helper 随批翻面（AXIS_CONDITIONS 61 值 + AXIS_MODEL 6 值，R54 拆码改参数实参 IP-0757/IP-0017）→ rules 1496/1496 → 双库 --reset + seed:check clean + 探针全对（B 锚 9/C 6+3/D 清零 IP-0757×3/P10 残留 0/specsP10 5/models 6）→ rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录。
- feat(seeds): **规格轴批（2026-12-02 用户两裁：检验批分段 TR 逐档展开；交货形态+机械连接条件迁 conditions 轴）**：①TR 50 检验批分段/交货/条件 spec 行 → 245 逐档Φ实值子行（分段按公称直径档 Φ6~Φ50 展开，运行时 spec 严格等值匹配修复——样品选 Φ22 实值即命中；remark 带展开批溯源后缀）+17 条件行 spec→conditions 迁移（spec 归空；定尺交货/定尺倍尺/d≤32·d>32/高应力反复拉压/大变形反复拉压u4·u8；remark 带迁移批溯源后缀）；②specs P2 34→15（仅公称直径 15 档，分段/交货/条件字典行退役）；③**TR 表 PK 8→9 列**（conditions 进 PK，'' 哨兵=无条件，同 V020 形状）：migration 0016_spec_axis_conditions_pk.sql（V020 同款 NULL→'' 人工回填 + PK 重建），drizzle/meta journal idx 16；④seed-counts 快照随批：technical_requirements 1386→**1581**、specs 212→**193**。验证链：rules rebar-surface/16 守卫文件 9 键随批翻面 → seeds 1129/1129 → 全测试 1489/1489 → 双库 migrate 0016 + --reset 重浇 + seed:check clean + 探针（TR 1581/PK 9 列 conditions/IP-0154 14 行全迁 conditions/IP-0428 3 行/分段零残留/specs P2=15）→ rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录。挂账：其余后端仓 ORM 镜像 9 键回放；lab_prod 0016 随 deploy 链。
- feat(seeds): **钢筋域维度重排批（2026-12-02 用户三裁：型号=类别、牌号=brand、规格=公称直径；范围=全量对齐；连接工艺行删；废止牌号删）**：①models P2 15 行机械连接工艺（TR 零引用，连接方式语义由 sri-mech-joint jointType 承接）退役 → 类别 6 行（热轧光圆钢筋 GB/T 1499.1 / 普通·细晶粒热轧带肋 GB 1499.2-2024 表1 / 余热处理 GB/T 13014 / 冷轧带肋 GB 13788-2024 / 预应力钢棒 GB/T 20065-2016）；②brands P2 41→25 纯牌号（「热轧带肋 HRB400」类前缀混写与 auto 三重重复归一；废止牌号 HPB235/HRB335 族 5 行退役；CRB×6/PSB×5 自 grades 迁入）；③grades P2 18→3（Ⅰ/Ⅱ/Ⅲ级=JGJ 107 接头等级保留；CRB/PSB 牌号混形迁 brand；A~E 六行双零引用脏行删）；④specs P2 Φ22 档原已在案（守卫钉确认非补种）；⑤TR 53 行 CRB/PSB grade→brand 键迁移（GB 13788 31 + GB/T 20065 22）。**中途翻案在案**：初版随水泥批先例给 TR model 填类别（199 行），nextjs param-dimension-deps 越维门真红拦下（REQ-2026-038，2026-11-11 人裁「GB 1499.2 判定表无型号维度，不是猜的」）→ TR model 全量回空，类别信息由 brand 前缀+码表 model 轴承载——维度门首战立功（本批若无此门即二次污染在册）。验证链：rules 五钉红目击→绿（models 6 白名单/brands 25 纯牌号/grades 3 行/Φ22 档/TR 键迁移+model 恒空）+ rebar-surface 四锚随批翻面（129 面 PSB 两元组 brand/grade 对调、IP-0611 全值锚、HF-1 谓词、zero-drift 对称滤出器 isRebarReshape20261202 + 计数 333→183）→ seeds 1127/1127 → 全测试 1487/1487 → counts 快照重生成+nextjs 字节同步 → 双库 --reset 重浇 + seed:check clean + 探针（models 6/brands 25/grades 3/CRB 挂 grade 0/PSB 挂 brand 22/TR 带 model 0/TR 1386 不变）→ rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录。

- fix(seeds): **多余种子清理批（2026-12-02 用户两裁在案）**：①grades 水泥 P1 混入非标档位 `20`（GR-OBJ-SP01-P1-20，维护页显示「261 / 20」=sort_order+名）——TR/samples/test_records 三面零引用且非任何水泥标准档位（GB 175 通用硅酸盐水泥档=32.5~62.5(+R)，GB/T 3183 砌筑水泥档=12.5/22.5），删除，grades 402→**401**，P1 收口为强度等级梯白名单 10 档；②specs P1 `3d`/`28d` 两行退役——用户裁「龄期通过检测参数体现」（与 2026-11-15 人裁「禁龄期进 spec 维度」同向收口，两行系该裁定前迁移残留），种子/DB 运行面（水泥样品规格实值全为「标准试样」）零引用实证后删除，specs 214→**212**。rules 守卫两钉红目击→绿（「grades P1=白名单 10 档」等值钉、「specs P1=[]」钉）；双库 --reset 重浇 + seed:check clean + 探针（grades P1=10/specs P1=0/specs total 212）；rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录。

- fix(seeds+scripts): **grades 值级混形清理批（2026-12-02 用户裁「只清②混形+脏行」）**：背景=用户问「TR 现行值域零引用怎么没有删除」→ 全量盘点 455 行值级零 TR 引用（brands 47/models 84/grades 275/specs 49）+ 二级分类定性：①全档位录入梯（GB 1499.2 全牌号梯/砂浆类型梯/数字阶梯等 ~420 行，录入手工样品要选，**保留**）②历史「品种+等级」混形行 34 行（P5 混凝土 16 + P8 砂浆 18：「普硅 32.5」等水泥品种塞进 grades 轴，与水泥域维度重排批同病、上一批只清了 P1）+ 脏行 1 行（P5 `A?`）=35 行全删（删除前实证 TR 零引用 + 其余种子文件零引用）；③「全量 455 行清理」选项被用户否决。grades 437→**402**。**事故与恢复在案**：本批中 `git checkout -- seeds/inspection_grades.json` 误将工作区未提交态（437 行，叠 3 个未提交批：码表补种/source_standards 列/维度重排）回退到 HEAD 344 行——恢复走 **lab_dev DB 真值反向重建**（双库刚被 --reset 从目标态灌过）：HEAD 行序为骨架 ∩ DB 按码覆写 + DB 独有行尾插，序列化形状经 models.json round-trip 逐字节校验；行序=批次追加史不可精确复原，码表按 code 寻址行序不进语义（守卫/灌库/漂移检查全集合语义）。**顺带修 seed-drift-check.mjs 既有假红**：normRow 键集不归一——种子文件对可空列省键（source_standards 仅 TR 推导行携带）vs 库侧 SELECT * 恒含列且 NULL，420 行（brands 47/grades 240/models 84/specs 49）漏灌+陈旧假红（source_standards 列批未提交件引入，该批未跑 seed:check）；修正=canon 后 null 值键双侧剔除（键缺席≈NULL），NOT NULL 无默认列种子缺键由既有列漂移门单独把关不弱化。验证链：rules 守卫新钉红目击（grades P5/P8 零混形 35 行目击）→ 删除 → 7/7 绿 → seeds 全组 1120/1120 → 双库 --reset 重浇 + seed:check clean → DB 探针（TR 1386 保持/grades 402/P1 品种行 0/brands 错位 0）→ rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红照录。
- feat(seeds): **水泥域维度重排批（2026-12-02 用户裁定；教训入账 memory standard-taxonomy-do-not-merge「不轻易合并标准中的分类」）**：用户裁定「品种+代号当作型号分法有问题——品种（硅酸盐水泥）放型号、代号（P·I）放牌号；品种放等级要删除；技术要求按型号配置细度，不要好几个型号混在一起」。落面（`_work/cement-dim-reshape.py` 确定性变换，重跑逐字节一致）：①TR：GB 175-2023 47 行 model「品种 代号」合并形拆 (model=品种, brand=代号)；细度 7.4.4 按型号拆——IP-0548 比表面积档拆双行（硅酸盐+普通硅酸盐水泥，覆盖普通=同日用户裁定）/IP-0549 45μm 筛余档拆五品种行（普通/矿渣/粉煤灰/火山灰质/复合各一行，不再多型号混一行）；GB/T 2015-2017 P·W-1/P·W-2 → (model=白色硅酸盐水泥, brand=P·W-x)；JC/T 600-2010 表1 16 行强度等级（32.5 族）错挂牌号轴 brand→grade 平移（TR 行不删）。TR 1381→1386；②码表：models 8 合并行改名（矿渣 A/B、P·W-2 归一删 2）104→101；brands 删 4 错位行（32.5/32.5R/42.5/42.5R）+10 代号行（P·I 族 auto 码形）61→67；grades 删 2 品种行（硅酸盐水泥/组合行）439→437；③source_standards 随批重推导（`_work/catalog-source-standards.py` 复跑：brands 20/models 17/grades 162/specs 165，含 grades 32.5 族并进 JC/T 600-2010 引用面）。验证链：双守卫（catalog-source-standards 8/8）绿 → 消费仓 rules 红目击 11F→四钉文件回放全绿 1119/1119（批R34批11 fineness 改 pick 按 model、specimen-config brands 10 行 pin、age-param-migration brand→grade 平移、cement-surface 76 元组加 brand 槽+facet/uniqueness 加 brand 维+GB 175 档 76→81+锚①翻转；rebar-surface 负差钉 −973+滤出器扩三代形状）→ nextjs seed-counts 消费副本字节同步 → 双库 `--reset` 重浇（改键批唯一收口）→ DB 探针全对（TR 1386/细度 7 行 model 轴/合并形 0/brands 错位 0/P·I 族 10/grades 品种行 0/JC/T grade 16）→ 三仓门（shared 唯一红=templates-parity 既有 foreign 红，rules/nextjs 全绿）。
- feat(seeds): **四码表零挂链对象码表行清理批（2026-12-02 用户指令：「其中 92 行对象零挂链，这些都要清理掉」）**：删除四码表中所属检测项目在 `inspection_object_standards` 零挂链（无 JUDGMENT 无 TESTING）的全部 92 行——涉 5 对象（金属管材/塑料管材/P11/P17/P20），这些行先于导入链在册、TR 现行值域零引用（分叉定义）、samples/calc_methods/test_records 交叉引用零命中（脚本实证盘点）。落种：brands 61 / models 104 / grades 439 / specs 214（清理前 818 行）。确定性变换脚本 `_work/prune-zero-link-catalog-rows.py`（重跑逐字节一致；同批对象级 remark 补记的「无（该对象暂无标准挂链）」行随之消失=零空挂链行，源面自洽）。验证链：脚本 stdout 盘点与 remark 批 92 行数字吻合 → 四文件 json 重写回验 → shared seeds 全绿（守卫四维既绿）→ 双库 `--reset` 重浇（改行无键变更但对象已整体退场，reset 收口防残留）→ DB 探针 5 对象残留=0 → rules 1479/1479 零回归。
- ~~feat(seeds+contract): **四码表 source_standards 出处列批（2026-12-02 用户裁定候选 A）**~~ **【已退役 2026-12-02 用户翻裁「最后考虑还是不要加了」——整批回滚，未提交件零残留】**：回滚面=种子四表键剥离（20/17/162/165）/schema+tsp 回 HEAD/openapi+journal 回退/drizzle 0016 两文件删除/守卫测试删除/rules（schema 拷贝归位+auto-register 出处列逻辑与 it 摘除+api-types orval 链重产）/nextjs（schema 镜像+orval 重产）/双库 DROP COLUMN ×4 表+__drizzle_migrations 0016 行删除（hash 29bb8344 已验）。验证链：seed:check clean → rules 全测试 1317/1317 → rules/nextjs 门全绿，shared 唯一红=templates-parity 既有 foreign 红。原文照录：用户问「码表既然来自标准，inspection_object_code 是否直接改成标准编号」——裁定**归属轴不动**（对象→标准多对多、值级出处常跨多标准、换键=全链契约大迁移语义塌方），新增可空 `source_standards` jsonb 数组承载值级标准出处。落面：①种子四表 TR 引用行全量回填（`_work/catalog-source-standards.py`：TR 引用面 (对象,dim 值)→judgment_standard_code 去重排序集全等写入，brands 14/models 20/grades 164/specs 165 行；TR 零引用维护面行**不落键**——remark 补记批同款诚实分层，禁伪造值级出处；首轮脚本 refs_by 跨维度合并 bug 实锤自纠：同 (对象,值) 在 brand/grade 维互不相干，改按维度独立建）；②新守卫 `tests/seeds/catalog-source-standards.test.ts` 四维各一 it（引用行出处与 TR 引用面**全等**禁模糊 + 零引用行禁带列 + 标准码 ∈ inspection_standards.code FK 面；红目击 4F→回填→4/4 绿，不挂 fn ID 纯种子不变式）；③tsp 契约四模型加 `sourceStandards?: string[]`（响应面 only，Create/Update 不收——导入链随批写入、维护页不编辑）→ openapi 重 emit（+16 行干净 diff）；④drizzle schema 四表 `source_standards jsonb` + migration 0016（4×ADD COLUMN）双库已应用；⑤seed-db 泛型灌库零改动（列集=行键并集+jsonb 自动 stringify）。验证链：守卫 4F 红→绿 → shared 门唯一红=templates-parity 既有 foreign 红 → 双库迁移+常规浇灌 → DB 探针 with_src 14/20/164/165 与种子逐表吻合。**消费仓同步**：rules（gen-shared 三步全跑：api-types 重生成补 print 三端点同步欠账+schema 整拷+auto-register 出处列随批）、nextjs（schema 镜像+orval 重生成四模型落 sourceStandards）。
- feat(seeds): **四码表空备注补记批（2026-12-02 用户指令链：「对原来备注空的进行补充」+「要标明来自与哪些标准等」）**：四码表 613 行空备注行全补记——**值级溯源 66 行**（同对象同名 TR 行 ≥1：引用面=引用标准+clause 逐项清单+行数，如 Φ6~12→GB 1499.1-2024 表4、GB 1499.2-2024 表4 共 2 行）+ **对象级标准面 547 行**（TR 零引用：如实标该项目在册 JUDGMENT 挂链标准码全列（出处候选面，不猜值级出处禁伪造溯源）；其中 92 行对象零挂链如实记「无（该对象暂无标准挂链）」）。其余字段零触碰（码/名/sort/时间戳维持 EPOCH 静态约定）；两轮措辞收敛（首轮无标准面→次轮 JUDGMENT 面含空列表缺陷→终版无挂链兜底，reset-by-prefix 幂等收口）。确定性变换脚本 `_work/backfill-catalog-remarks.py`（清理/补种批先例同款）。验证链：seed 面零空备注/零空标准面复验 → shared seeds 7/7（守卫零触碰）→ shared 门唯一红=templates-parity 既有 foreign 红 → 双库常规浇 → DB 探针四表空备注=0 + 溯源样例实值 → rules 随批改钉 `specimen-config.test.ts` 四处 `remark===""` 钉翻面 `not.toBe("")`（真红目击 3F 在案：守卫钉「无补全后缀」时代不变式，备注补记批后翻新不变式=全表零空备注）→ rules 1479/1479 + 门禁全绿。
- feat(seeds): **四码表存量缺口 TR 值域补种批——守卫扩四维（2026-12-02 用户指令：「4码表目前已经接入标准导入了，可否参考水泥，对其他类的进行重新通过标准灌入」）**：挂账「全局码表对齐缺口（grade 108 值/13 项目、spec 156 值/11 项目、brand 6 值/1 项目，含 MED 人看闸面）」人批收口。参考水泥先例（名称=TR 导入端值逐字；友好名「品种全名+代号」由 extract 端负责），补种器=rules 导入链随批注册器同款确定性码 `<MO/GR/SP/BR>-<对象>-auto-<sha256(obj|value)[:8]>`（shared `_work/backfill-catalog-from-tr.py`，REQ-2026-042 清理先例同款确定性变换；**未来同值随批导入撞幂等闸零新增**——node crypto 交叉验证码形双侧一致）。落种：`inspection_brands` +6（HPB300/HRB500/HRB500E/HRBF400E/HRBF500/HRBF500E @P2）/ `inspection_grades` +108 / `inspection_specs` +156 / models +0（守卫既证全对齐）；引用面溯源入 remark（逐值引用标准+clause+行数）。可疑值筛：270 值 OCR 垃圾特征（—/undefined/NaN/超长）零命中，全部标准代号/等级/规格直值。守卫随批扩维：`catalog-tr-model-alignment.test.ts` model 单维 → **brand/model/grade/spec 四维各一 it**（sieve 不在四码表不钉）；TDD 红目击（三维 3F 缺口清单在案）→ 补种 → 4/4 绿。验证链：gap-scan 与挂账数字逐项对上 → 可疑值筛零命中 → 守卫红 3F → 补种脚本（brands sort 91→97 / grades 355→463 / specs 61→217）→ shared seeds 7/7 → shared 门 L4 唯一红=templates-parity 既有 foreign 红（PDF 批照录不动）→ **双库常规浇**（纯增行；同日两轮 --reset 后不需要）→ 探针 lab_dev+lab_test auto-码形 brands 9/grades 112/specs 157 + syn9999 全零 → rules 1479/1479 零回归。从此**四码表↔TR 全维全等对齐为机器门**（缺行=红）。
- fix(seeds): **四码表 seed-db 合成行清理批（2026-12-02 用户指令：「seed-db：tech-req/calc-rule FK 引用仍被 TR 引用的合成行原位换正经格式行保 FK」——用户指令原文「这种不是来自标准的4码表种子请清理」）**：四码表种子 10 行合成行（remark 含「灌库时合成」+sort_order=9999）处置分叉——**仍被 TR 引用的 9 值原位换正经格式行保 FK**（HRB400/HRB400E/HRBF400@P2 brands、Ⅰ类/Ⅱ类/Ⅰ区@P3-细骨料+高速/一级公路@P9 grades、Φ22@P2 specs；引用值本身是标准导出面真值——缺的从来只是码表行），码形=catalog-auto-register.ts 同款确定性 `<MO/GR/SP/BR>-<对象>-auto-<sha256(obj|value)[:8]>`（与导入链随批注册幂等闸同键，node crypto 交叉验证 85d2b55d 双侧一致→重跑导入零新增），remark 记清理裁定+引用面溯源（逐值引用标准+clause 清单+行数），sort_order 归各表正经 max+1（89/90/91、352~355、61，9999 退出）；**零引用合成行整行删除 ×2**（P·O 42.5@P1——TR model 改名批后 0 引用；一级@P2——引用面全在 P5/P7 非本对象）。现行 seed-db.mjs 无合成逻辑（合成属历史版本行为，有人回填过种子）——pour=种子直读，本次清理后 9999 面不再复生。验证链：引用面核查（TR 71 处引用逐值计数+calc_rule 零引用实证+同名正经行跨对象不互吞核查）→ `_work/clean-synthetic-catalog-rows.py` 确定性变换（REQ-2026-042 clean-catalog-seeds.py 先例同款）→ shared seeds 4/4（含 catalog-tr-model-alignment 全等守卫）→ **DB 双库 --reset 重浇**（删行/改码批 upsert 撞不上旧行）→ 探针 lab_dev+lab_test 四表 sort_order=9999 全零 / P1 型号 13→**12** / auto-码形行 brands 3+grades 4+specs 1 全在册。消费仓零触碰（rules 守卫夹具=unit fixture 不吃种子；nextjs 无码表计数快照）。
- feat(seeds): **码表对齐补种批——型号码表水泥/防水面补种 + TR 导入端 model 同格式改名（2026-12-02 用户指令链：「四个码表是服务技术要求，导入端要与技术要求那边对齐」+「不是更新 guard test 的匹配规则，而是技术要求 models 也按这个要求填充」）**：①型号码表 `inspection_models` +15 行——水泥 OBJ-SP01-P1 十二行（GB 175-2023 表4 八品种「品种全名+代号」形：硅酸盐水泥 P·I/P·II、普通硅酸盐水泥 P·O、矿渣硅酸盐水泥 P·S·A/P·S·B、火山灰质硅酸盐水泥 P·P、粉煤灰硅酸盐水泥 P·F、复合硅酸盐水泥 P·C + 中热水泥/低热水泥/P·W-1/P·W-2 四行补挂——TR 值域在册而码表缺行即水泥仅 1 行事故本尊；**既有合成行 P·O 42.5 sort_order 9999 不动**〔本日后续批已清理，见上〕）+ 卷材 OBJ-SP01-P10-防水卷材 PY 一行（GB 18243-2008 表2）+ 涂料 OBJ-SP01-P10-防水涂料 G 型/T 型两行（JC/T 864-2023 表1）；卷材 SBS/APP 两行**改名**同格式（弹性体/塑性体改性沥青防水卷材 SBS/APP，非增行）。②等级码表 `inspection_grades` +2 行——砌筑水泥 GB/T 3183-2025 12.5/22.5（插 GR-OBJ-SP01-P1-62-5R 后）；GB 175-2023 强度等级 32.5~62.5R 八行早已在册。③**TR 导入端 model 值同格式改名 76 行**（`inspection_technical_requirements`：水泥 47 + 卷材 SBS×10/APP×10/PY×3 + 涂料 G×3/T×3；中热水泥/低热水泥/P·W/C30/C类/F类 两侧本已同字不动）——两侧逐字全等对齐，remark 溯源行文不动（标准原文代号仍见 remark）。④新守卫 `tests/seeds/catalog-tr-model-alignment.test.ts`：TR model 值域 ⊆ 型号码表对应项目行名，**全等匹配**（禁模糊——"P·O" 是合成行 "P·O 42.5" 子串，endsWith/includes 会掩盖缺行）；工程钉不挂 fn ID（calc-method-keys 同款纪律）。验证链：值域脚本复核 ALL-ALIGNED → shared seeds 4/4 → rules seeds 1119/1119（随批改钉九文件+零漂移滤出，见 rules 段）→ rules 门 exit 0 → nextjs 门 L0-L5 exit 0（nextjs 零文件改动——seed-counts 快照无 models/TR-model 维度、TR 行数不变）→ **DB 双库 --reset 重浇**（改键批常规浇必炸实锤：TR 表 PK 八列含 model，改值=改键 upsert 撞不上旧行，首浇成双份 1457；收口=--reset，db-seed 总账在册指纹）→ 双库探针 TR total 1381/旧值 0/新值 76/P1 型号 13。**挂账**：grade 108 值/13 项目、spec 156 值/11 项目、brand 6 值/1 项目全局对齐缺口（含 MED 人看闸面）待人批另批逐值补种，未对齐前守卫不扩维度（禁假绿 skip）。
- chore(templates): **docx 源修复批——assets/templates docx 单源 30 件同步（2026-12-02，print/nextjs 同批重产）**：nextjs public/templates docx 正源批修（7 件空白页源修 + 28 件页边距上提 R24）后 print 全链重产，单源副本 30 docx 字节同步（md5 与 print/nextjs src-data/nextjs public 三处全等；空白页根因、上提机制、探针两门永久化与登记面详见 print 仓 CHANGELOG 同批段）。105 pdf 三副本漂移旗标随三副本 md5 收官门顺带收口。
- feat(seeds): **批R55 墙板四参数导面批（JG/T 169-2016 表6，2026-12-01 用户确认语料收口后导入）**：TR 1362→**1381** +19 行——JG/T 169-2016 建筑隔墙用轻质条板 表6/表6续 @OBJ-SP01-P4（IP-0108 抗冲击 ≥5 次 全板厚通格塌缩单行 ×1；IP-0193 抗弯破坏荷载 板厚档轴 90~~120/150/180~~210 mm ≥1.5/≥1.5/≥2 ×3 + 脚注 a 展开「150 mm 复合条板 ≥2 板自重倍数」独立行 ×1；IP-0194 吊挂力 ≥1000 N 通格塌缩 ×1；IP-0585 面密度 grade 三品类×板厚档 ≤上限 ×13——水泥、石膏条板 3 行 ≤90/110/130（180/210 不适用不产行）、混凝土条板 5 行 ≤110/140/160/180/190、复合条板 5 行 ≤90/110/130/150/160，unit kg/m²）；随批手写注册三行：`inspection_standards` 110→**111**（JG/T 169-2016，sort_order 99）+ `inspection_object_standards` 212→**213**（P4 × JG/T 169-2016 JUDGMENT）+ `inspection_object_parameters` 1078→**1079**（IP-0585@P4 QUALIFIED，IP-0108/0193/0194 已在册随批免）。验证链：manifest 19 行 extract candidates=19 HIGH 零旗标 → dry-run acceptedNew=19 零拒收 → --write → guard 22/22（新件随 rules）→ seeds 全组 1119/1119（随批改钉四处+快照，见 rules 段）→ seed:db + seed:check clean → DB 探针（19 行实值抽锚+junction JUDGMENT 唯一+op 1+total 1381）ALL OK → v3 探针缺导入 **4→0**（with_gaps=0——15762 四参数出列，**全产品线缺导入清零**）→ rules 门 exit 0；共享门 L4 templates-parity foreign 红照录（PDF 批）。**面差挂账**：JG/T 169-2016 其余 7 参数（抗压强度/软化系数/含水率/干燥收缩值/空气声计权隔声量/耐火极限/传热系数）不在缺导入清单——禁顺手导，导面清单在 rules `_work/r55-169-manifest.json` reportMeta 待人裁。消费仓同步 rules（guard 新件+coverage 四钉）、nextjs（seed-counts 消费副本）。
- feat(seeds): **批R54 密封胶拉伸粘结性导面批（2026-12-01 人裁「Q+G 全 6 行」）**：TR 1356→**1362** +6 行——JC/T 483-2022 聚硫建筑密封胶 表3 应用性能 IP-0023 拉伸粘结性 @OBJ-SP01-P10-防水密封材料及其他防水材料（grade 轴=应用类别 Q 渠道衬砌接缝用/G 管道接缝用，spec 轴=条件×子项四组：标准条件 最大拉伸强度 ≥0.3/≥0.8 MPa、标准条件 断裂伸长率 ≥300/≥100 %、28d浸水后 最大拉伸强度 ≥0.2 MPa、28d浸水后 断裂伸长率 ≥200 %——G 类 28d浸水后两格表原文『—』无指标不产行）；随批手写注册两行：`inspection_standards` 109→**110**（JC/T 483-2022，sort_order 124 防水族段内，tech-req 零悬挂引用纪律）+ `inspection_object_standards` 211→**212**（P10 密封材料 × JC/T 483-2022 JUDGMENT，extract 预检「JUDGMENT 唯一」）。定谳链：RN-110-2 缺导入 1（IP-0023）dump 复核——粘贴单三部标准（GB/T 18173.2-2014 止水带/GB/T 39693.4-2025 邵氏硬度法/GB/T 528-2009 拉伸法）均不承载拉伸粘结性限值，全库 BM25 唯一密封胶限值面=JC/T 483-2022 表3（JC/T 482/14683 定伸粘结性排除、JC/T 484 2006 版改名退役排除、JC/T 864 表1 无此项排除、50208 表A.3.2 定伸族排除）。验证链：manifest 6 行 extract candidates=6 HIGH 零旗标 → dry-run acceptedNew=6 零拒收 → --write → guard 9/9 → seeds 全组 1097/1097（随批改钉四处：judgment-link 锚 121 对+total 212 / rebar 负差 −949+零触碰面滤出+std 集补 JC/T 483 / cement total 828 / seed-counts 快照 1362）→ 双库面 seed:db + seed:check clean → DB 探针六行实值+junction+total 1362 → v3 探针缺导入 **5→4**（IP-0023 出列，RN-110-2 归零；余 15762 四参数等人侧补灌）→ rules 门 exit 0；共享门 L4 templates-parity foreign 红照录（PDF 批）。消费仓同步 rules（coverage 三钉+guard 新件，见其 CHANGELOG 段）。
- feat(contract): **print 服务三端点契约登记（2026-12-01 人批三端点提案；print 立项批次 Task 9，契约 A 案逐字登记自 print PrintController）**：tsp 新增 `models/print.tsp` + `routes/print.tsp`（@tag print）——`POST /api/print/render`（PrintRenderRequest{templateCode, fields: Record<PrintFieldValueAny>} → 200 application/pdf 二进制；400 FIELD_SCHEMA_MISMATCH{code,message,missingKeys[]} / 404 TEMPLATE_NOT_FOUND，错误体锁 status+code 形状，message 文案不锁= R18）+ `GET /api/print/templates`（TemplateManifestItem 四字段）+ `GET /api/print/templates/{code}/schema`（{code, fieldKeys[]}）；401/403 按 print 语义登记（UNAUTHORIZED/FORBIDDEN，R16 人裁；nextjs auth 面本批不动）。TypeSpec 形状指纹：`Record<T>` 单模板参数（键恒 string），值 union 收拢单一 alias `PrintFieldValueAny`（`Record<string, string|number|...>` 双参数写法 invalid-template-args）。功能树 M06.F11 报告打印渲染 + I01-I03 三行（tree_change 正规通道两提案两令牌——令牌一次一焚，F 行与段编辑拆两笔补批）。验证链：tsp compile OK → openapi.yaml 三路径落盘（render 200 application/pdf + 锁形四错误码）→ snapshot 测试 route groups +3 → L5 inventory 127/127 单挂、0 挂 5 条全 ADR-0034 旧豁免（print 三端点全 1:1 命中）。消费仓同步：contract-test（三端点断言同 commit，见其 CHANGELOG 段）+ nextjs（orval 再生成）。
- fix(seeds): **批R53 IP-0584 清显批（2026-12-01 用户裁「摘行清显」，批R49 IP-0012 同款形状）**：`inspection_report_name_parameters` 摘 RN-104-1×IP-0584 一行（249→**248**）+ `inspection_param_interface_links` 摘 IP-0584 default 一行（default 95→**94**）；**字典本体保留**（sample_receipts 7 处引用，FK 完整性）；junction 本不在册零动。UI RN-104-1 缺导入 **5→4** 不再常驻（2026-11-30 批R41 用户裁定放弃导入的常驻显示面收口）。验证链：rules seeds 1088/1088（coverage 三钉改 TDD 红目击 2F→5/5）→ seed:db --reset 双库 + seed:check clean → DB 探针（rnp/links/junction IP-0584 零残留 + 字典在册 + totals 248/94）→ v3 探针缺导入 **6→5** → rules 门 exit 0。消费仓同步：rules（coverage 改钉三处）。挂账照录：IP-0108/0193/0194/0585 四参数=15762 语料缺限值表等补灌（2026-12-01 dump 复核实锤：220 块全表块逐一看过，板材物理性能限值表整表未摄入库）。
- feat(seeds): **批R52-B 承载力表3 IP-0090 全 9 档导面批（2026-12-01 用户裁 B「判定链扩公式限值能力」——批R51 导面分叉工程收口）**：`inspection_technical_requirements` 1347→**1356（+9）**——JC/T 746-2023 承载力表3 九行（IP-0090@OBJ-SP01-P4，spec 轴=品类×尺寸档三组：波形屋面瓦 d>20 / d≤20 / 平板屋面瓦 × b₁≥300 / b₁≤200 / 200<b₁<300）：**6 档常量**（min 2000/1400/1400/1000/1200/800 N，≥，numeric 机读）+ **3 档公式档**（6b₁+200 / 4b₁+200 / 4b₁——批R51 挂账「TR 常量列承载不了」随用户裁定解挂：manifest 新 `formula` 字段+显式 `value_type="formula"`，发射 expression=comparison+公式原文逐字（≥6b₁+200 / ≥4b₁+200 / ≥4b₁）、min/max 保持 null；gate 零改——VALUE_TYPES 本含 formula、numeric 限值不变量按 value_type 分流天然豁免；runtime autoVerdict 对 min/max null 行落 ""=人工判定面不崩溃）。产码（manifest/pipeline 两文件+测试四面）与导入链全在 rules 仓随批提交，真源侧仅种子 +243 行。junction 伴生件 IP-0090@P4 批R52 已落（suite 6ea325a 在案）。验证链：rules seeds **1088/1088**（新护栏 R52-JC-T746-2023-bearing-IP0090-746-techreq 九行全量逐值+counts 快照重产 **723/1078/556/1356/120**+cement 822/rebar 1104·−943 改钉）→ seed:db --reset 双库 + seed:check clean → DB 探针（9 行=6 常量 min_value 机读+3 公式档 value_type=formula expression 逐字）ALL-GREEN → v3 探针**缺导入全集 7→6**（IP-0090 出列；余 IP-0023 密封胶产品标准+15762 四参数 RN-104-1 面等补灌）→ rules 门 exit 0；shared 门 L4 残红=templates-parity foreign 照录（PDF 批）。消费仓同步：rules（批R52-B 产码+护栏+快照+改钉四处，见其 CHANGELOG 段）。
- feat(seeds): **批R51 版本漂移升版批·JC/T 746（2026-12-01 用户人裁「作废处置=升级」+ 2026-11-13 升版常设令，r48 先例同款）**：定性翻转在先——r50 收官时「全库零混凝土瓦内容、升级无语料」结论被 dump 全文检索复核翻案（复核纪律），**JC/T 746-2023（现行版）全标 172 块在库**，此前仅按 746-2007 号 bucket 未匹配。升版三行 in-place（`_work/r51-upgrade-746.py` 文本级行块编辑，CRLF 保留；dry 三文件对中+落盘回验零残留）：`inspection_standards` code JC/T 746-2007→**2023** + version 2007→**2023**（updated_at 2026-12-01）/ `inspection_object_standards` OBJ-SP01-P4 JUDGMENT 随动 / `inspection_report_name_standards` RN-104-2 JUDGMENT 随动 + remark 追加批R51 升版附记（批R39 史录保留）。TR/calc/pi_links/standard_parameters 零触碰（746 判定面零 TR 行——IP-0090 承载力缺导入面**不随升版自动解锁**，另立导面停点）。**IP-0090 导面分叉定性（2023 表3）**：承载力标准值 9 档=品类×尺寸档，**6 档常量（波形 d>20 三档 2000/1400/6b₁+200、波形 d≤20 三档 1400/1000/4b₁+200、平板三档 1200/800/4b₁）中 6 档可导**——波形 d>20 b₁≤200=1400、波形 d≤20 b₁≤200=1000、平板 b₁≤200=800 等常量档；**3 档公式型限值（6b₁+200 / 4b₁+200 / 4b₁，依赖实测 b₁）TR 常量列承载不了**（min/max_value numeric 列无法表达依赖产品尺寸的公式），导面=人裁停点挂账。验证链：rules seeds **1070/1070**（judgment-link-snapshot 钉值原位替换 2007→2023）→ seed:db --reset 双库 + seed:check clean → DB 探针（2023 version=2023 active 在库 + 2007 零残留 + obj-std/rn-std 双链 2023）ALL-GREEN → v3 探针缺导入 **7 不变**（IP-0090 仍在册）→ rules 门 exit 0；shared 门 L4 残红=templates-parity foreign 照录（PDF 批在飞，零新增红）。消费仓同步：rules（judgment-link 钉值 ×1）。
- feat(seeds): **批R50 下垂度导入批（2026-12-01 用户补灌后常设令续批，50208 表A.3.2 重摄面收口）**：GB 50208-2011 语料重灌后 r45↔r50 全库清单 diff=恰 +1 块（表A.3.2 两页干净 pipe 表替换原 1 块损形 clause 块，726→**727**，其余全库未动）——IP-0571 下垂度（流动性）解锁导入。junction 伴生件先行（批R36/R44 同款：rnp 在册 junction 缺行）：`inspection_object_parameters` 补 IP-0571@OBJ-SP01-P10-防水密封材料及其他防水材料 RESTRICTED 一行（1076→**1077**，`_work/r50-junction-append.py` 文本级 CRLF 保留 append dry+落盘回验）。TR 经清单方式现役全链（`_work/r50-50208-manifest.json` 盘派生构造器生成——Write 工具长 CJK 采样级退化 5 连坏写事故改道：全部 CJK 串从 dump+种子盘面派生，脚本纯 ASCII；`tech-req:extract` candidates=2 high=2 → `tech-req:import --domain wp` dry acceptedNew=2 零旗标 → `techreq:guard` 护栏生成 → `--write`）：`inspection_technical_requirements` 1345→**1347（+2）**——IP-0571 表A.3.2 N型下垂度 垂直/水平两行 spec 维度分设（seed:db dedupe 键含 spec，IP-0053/IP-0397 先例）、四模量档同值 ≤3mm grade 留空塌缩单行（批R39 先例）、clause=表A.3.2 与现行 IP-0026/IP-0028 同款。验证链：counts 快照重产（parameters 723 / object_parameters **1077** / tr **1347**）+ 改钉随批（cement 811→**813** / rebar 1093→**1095**、负差 −932→**−934**）→ rules seeds **1070/1070**（含新护栏 R50-GB50208-2011-sagacity-IP0571-50208-techreq）→ seed:db --reset 双库 + seed:check clean → DB 探针（TR 1347 + IP-0571 垂直/水平 ≤3 实值 + junction 1）ALL-GREEN → v3 探针**缺导入全集 8→7**（IP-0571 出列；RN-110-2 缺导入 2→1 余 IP-0023 等密封胶产品标准；余 7 全在册挂账）→ rules 门 exit 0；**shared 门 L4 残红=templates-parity foreign 红照录**（PDF 批在飞 105 模板三件 extra 非本批面）。仍等补灌：15762 四参数（IP-0108/0193/0194/0585，语料未动 220 块不变）+ IP-0023 拉伸粘结性（密封胶产品标准，标准号待定）。**JC/T 746-2007 已作废处置=人批分叉停点**（用户 2026-12-01 指令「删除或升级」：删除=摘 standards+object_standards+report_name_standards 三行、RN-104-2 失判定面 IP-0090 定性随动；升级=等新版标语料走版本漂移常设令——待人裁）。消费仓同步：rules（改钉 3 处+快照+新护栏）。
- feat(seeds+db): **批R49 重复条目摘除批（2026-12-01 用户贴 RN-110-4 UI 粘贴单→两项人裁：IP-0012 全摘退役 + IP-0387 摘 rnp 行）**：RN-110-4「缺导入 1」定性翻案——**IP-0012 低温柔度非缺语料，是与 IP-0022 低温柔性同语义的重复字典条目**（IP-0022 已导 17 TR 行含 GB/T 23445-2009 涂料 -10℃ 无裂纹 automatic 行，且批内 remark 在册裁定「本标原生名低温柔性在册码=IP-0022、勿用 19250 低温弯折 IP-0041」；IP-0012 全库零 TR 零 sp 零 calc）。R45 挂账两条理由复核定性修正：50208 A.2.1 涂料表实无低温柔度行（A.1.1 是卷材表——涂料域 50208 真源本不存在，「等重摄」无解锁意义）；「JC/T 408 obj 错配」实为重复条目 obj 挂卷材+SP07-P15 的语义漂移。**摘除 6 行**（`_work/r49-prune.py` 文本级行块摘除——四文件 CRLF/LF 混合禁 json 全量重写；dry 6/6 对中+落盘回验）：`inspection_parameters` 摘 IP-0012 本体（724→**723**）+ rnp 摘 IP-0012@RN-110-4、IP-0387@RN-106-2 两行（251→**249**）+ junction 摘 IP-0012@卷材、@SP07-P15（1078→**1076**，卷材域低温柔性 IP-0022 junction 四对象在）+ pi_links 摘 IP-0012 default（213→**212**，default 96→**95**）。IP-0387（石灰参数挂外加剂报告错配）junction SP07-P17 保留不动（人裁），default link 保留。验证链：rules 真红 6（字典计数 ×2 + coverage ×2 + counts 快照 + wp-r14 junction）→ 改钉 7 处随批（cement 665→**664** / rebar 668→**667** / coverage PAIR_TOTAL 251→**249**+BATCH_R24_PARAMS 摘 IP-0012 70→**69** / wp-r14 68→**67** / **calc 夹具 ×2 换码 IP-0012→IP-0387**（junction 真行 FK 必真+零 calc 行同性质，calc-lookup/routes 同换）+ counts 快照重产 723/1076）→ seeds+夹具 **1101/1101** → seed:db --reset 双库 + seed:check clean → DB 探针（IP-0012 四表零残留+totals 723/95/249）ALL-GREEN → v3 探针复算**缺导入全集 10→8 零新增**（RN-110-4/RN-106-2 转绿退场；余 8 全在册挂账：IP-0023/0090/0571 等补灌重摄、IP-0108/0193/0194/0585=15762、IP-0584 已裁定放弃）→ rules 门 exit 0；**shared 门 L4 残红=templates-parity foreign 红照录**（PDF 批在飞）。挂账结案：批R45 IP-0012/IP-0387 两条 + 批R44 IP-0387 一条全闭。消费仓同步：rules（guard 改钉 5 文件+快照+夹具换码）、nextjs（dom 钉值 RN-110-4/RN-106-2 已完成，工作区改，提交挂起随 PDF 批走；**manifests.ts `param:IP-0012` 三处 source 死引用挂账随 PDF 批收口**，禁顺手动 PDF 批领地）。
- fix(seeds): **批R48 版本漂移升版批（2026-11-13 人裁常设令，R47 后对账扫描触发）**：`_work/r48-version-drift-scan.py` 全库对账（语料 130 标 × 种子 104 标，基号剥年配对）——漂移 2 候选全升：**GB/T 21839-2008→2019**（预应力混凝土用钢材试验方法，语料 200 块装置/限值面完备）+ **GB/T 2653-2008→2026**（焊接接头弯曲试验方法，语料 85 块完备）——种子 in-place 升版 7 行（standards 2 行 code+version 双字段 / object_standards 2 / report_name_standards 2 / standard_parameters 1；TR/calc/receipts 零触碰，接样单无两标引用）。完备性门先过：`_work/r48-drift-candidates.py` 两标语料块数+数值形状抽样复核（升版前门：残缺→挂等补灌不升版，两标全过）。TDD：种子先落 → rules 真红目击（judgment-link-snapshot 1 红）→ 改钉 shared report-name-standards-links ×2 + rules judgment-link-snapshot ×2（列表字典序 2008<2019/2008<2026 原位替换保序）→ shared 3/3 + rules seeds **1065/1065** → seed:db --reset + seed:check clean → DB 探针（两新版 code+version 双面在库、旧版零残留）ALL-GREEN → rules 门 exit 0；**shared 门 L4 残红=templates-parity foreign 红照录**（PDF 批在飞）。对账副产物三面在册：①corpus_only 33 标=未来导面候选池（导入选标=人裁面）②seed_only 7 含 `/T` 归一伪影（语料 GB18173.2 无 /T 等，非真缺）+ JC/T 746 真缺=R42/R45 在册补灌挂账吻合 ③**numeric(12,4) 其余后端仓 ORM 镜像回放定性翻案=契约耦合人批面**（openapi `minValue: integer int32` 为全后端同型真源——fastapi StrictInt/aspnetcore int?/kotlin Int?/go *int32 全契约产物+ORM 同型，单扩 DB 面写路径类型断；且 int32 对分数限值 0.20 MPa/≤0.06 本就有损=既存契约债）——ADR-0029 候选方案挂账停人：A 契约改 number+全消费仓再生成（大面）/ B 契约改 string decimal（语义降级中小面）/ C 维持现状 e-11 值经种子直达 DB、API 面继续有损（最小面欠债）。消费仓同步：rules（快照钉 ×2）、nextjs 零钉面无同步、react/vue/angular 生成物镜像停更于 L-T3 期=在册陈旧镜像债非本批面（全量追平另批人裁）。
- feat(seeds+db): **批R47 建筑砂浆缺专属卡批（2026-12-01 常设令，由批R46 全库对账衍生）**：RN-108-1 缺专属卡 ×2 两张新直录卡 v1 落 `inspection_param_interfaces`（74→**76**；纯 input 恰 1 列形，cement-soundness 先例——两参数砂浆域均无 tr 行故无 req 列）——`mortar-consistency` 稠度 (mm)（IP-0223 唯一消费面 RN-108-1）+ `mortar-apparent-density` 表观密度 (kg/m³)（与细骨料容量瓶法 sand-apparent-density 字段形状不同域不混用；RN-103-1..5 走 scoped 不受影响）；`inspection_param_interface_links` 摘 2 行全局 default（IP-0177/IP-0223，default 98→**96**）+ 挂 2 行通用具体卡（report_name_code=null，r39/r41/r42b/r43 先例防 pool[0] 遮蔽）→ 213 行。**IP-0583 保塑时间零痕迹 5 行导入翻案批R12 挂账**：修正探针揭出 IP-0583 无 sp∪tr 真痕迹（RN-108-1 显示「缺导入 1」）→ `r47-term-scan` 全库 28411 块 43 标扫描复核 → GB/T 25181-2019 表9 块干净（5+5 值列 pipe 形全语料唯一）——批R12「表9 OCR 损形 ≥12≥6 粘连」挂账被 dump 翻案（R44 先例同款，挂「缺」账前先 dump 全文检索复核纪律），`inspection_technical_requirements` 1340→**1345（+5）**：spec=4/6/8/12/24h 类别轴（IP-0386/IP-0053 spec 轴先例）min_value=4/6/8/12/24 unit=h comparison=≥ automatic verified，经 tech-req:import TS 门 --write（acceptedNew=5 HIGH 零旗标免人看）。**v3 完成度口径修正（探针④分支 bug 翻案，批R42「default 单独→齐」同族）**：UI classifyParam 第四输入=importedParams=sp∪tr——r46 探针「generic default 无 calc → 齐④」未验 sp∪tr 真痕迹，default-only 零痕迹实为缺导入；修正版探针 `_work/r47-v3-completeness.py` 全库重对账：reports=30 with_gaps=5，**10 个缺导入参数全部映射在册挂账零新增**（IP-0108/0193/0194/0585=15762 四参数等补灌批R38 + IP-0584=用户 2026-11-30 裁定放弃导入批R41 结案 + IP-0090=RN-104-1/2 等补灌 JG/T 169、JC/T 746 + IP-0012/IP-0023/IP-0571/IP-0387=批R45 挂账原样）——RN-108-1 本批全绿，缺导入残面=在册挂账面非新缺口。验证链：rules seeds **1065/1065**（79 文件，guard 改钉五处随批：flat-card 新 it / report-name-coverage 70 / mortar-25181 36 / sand-14684 IP-0177 default 摘除 / rebar −932+cement 811+快照 1345）→ seed:db --reset + seed:check clean → DB 探针（两卡 v1+两链接+IP-0583 五行 4/6/8/12/24h 实值+TR 1345）ALL-GREEN → rules 门 exit 0；**shared 门 L4 残红=templates-parity foreign 红非本批面**（并行 PDF 模板批三件 105 模板在 nextjs 未同步，禁顺手代同步）。绝对计数随批：cement GB/T 25181 面 31→36+总量 806→811 / rebar 负差 −927→−932 / mortar-25181 五码→六码 / BATCH_R24_PARAMS 71→70（IP-0223 摘 default）/ counts 快照重产 tr 1345。消费仓同步：rules（guard 改钉五处+快照）、nextjs（dom 钉值 RN-108-1 已完成，提交挂起随 PDF 批走）。
- feat(seeds+db): **批R45 防水域缺导入收口批（2026-12-01 常设令，用户贴 RN-110-2/110-3/110-4 UI 粘贴单）**：探针 11 参数全命中 → **UI 粘贴单所列六标（16777/328.20/39693.4/528/18173.2/18173.3）全是试验方法标准无限值**，限值真源 hunt 转产品标准——全库 132 标准清单 + 13 术语全库 28411 块扫描定位 **GB 50208-2011 附录A 为 9/11 参数真源**（A.2.1 有机涂料/A.3.2 密封胶/A.4.3 膨润土毯）+ **GB/T 326-2007 表2 耐热度**。`inspection_technical_requirements` 1326→**1340（+14）**：IP-0053 浸水168h后拉伸强度×3 + IP-0054 浸水168h后断裂伸长率×3（表A.2.1，spec=涂料类型轴 聚合物水泥/反应型/水乳型）+ IP-0026 挤出性 ≥80 mL/min + IP-0028 浸水后定伸粘结性「无破坏」（表A.3.2 四档同值单行）+ IP-0031 膨胀指数 ≥24 mL/2g + IP-0033 滤失量 ≤18 mL + IP-0397 垂直渗透系数×3（表A.4.3，spec=GCL 类型轴；**OCR 上标负号丢失归一 10^−n**，MED 人看闸）+ IP-0015 耐热度（GB/T 326 表2 string eq「(85±2)℃，2h 涂盖层无滑动、流淌和集中性气泡」，MED=型列塌缩单值面+5.3.5 判定佐证）。`inspection_object_standards` 208→**211**（JUDGMENT 50208 @ 涂料/密封材料/SP07-P2 土工，导入管线挂链维护自动补，卷材 50208 在册）。**schema migration 0015_superb_thing**：`min_value`/`max_value` numeric(12,4)→**(24,12)**——首灌实锤 5e-11~1e-12 m/s 量级 4 位小数灌库归零（Decimal 0.0000）→ verdict `≤0` 实测 3e-11 全判不合格，种子与 schema 内部矛盾；向后兼容扩宽，drizzle-kit generate 正门产物，消费仓 ORM 镜像 rules+nextjs schema.ts 同批同步（其余后端仓 numeric(12,4) 定义面照单回放）；**lab_prod（100.79.128.25）migration 应用随 deploy 链挂账**。验证链：dry-run 14/14 收 0 拒 MED 4 → --write（TR +14 + 挂链 +3=diff 行数自洽）→ rules seeds **1064/1064**（guard 改钉七处随批）→ seed:db --reset + seed:check（首跑 IP-0397 三行漂移红=numeric(12,4) 归零指纹，0015 后 clean）→ DB 探针 14 行实值（渗透系数 5E-11/5E-12/1E-12 精确落库 + JUDGMENT 链 4）ALL-GREEN → rules 门 exit 0；**shared 门 L4 残红=templates-parity foreign 红非本批面**（并行 PDF 模板批 e21aac7「105 试点全链落库」三件进 nextjs 未同步回 shared 模板单源，禁顺手代同步）。**挂账 3 参数等统一处理**：IP-0012 低温柔度（JC/T 408 obj 错配=IP-0387 同类 + 50208 A.1.1 卷材列塌缩，人裁）/ IP-0023 拉伸粘结性（密封胶产品标准语料缺库，等补灌）/ IP-0571 下垂度（A.3.2 限值 OCR 截断，解锁=原版 PDF 重摄，禁凭外部知识补值）；**新挂账候选**：GB/T 18243-2008 APP 卷材低温柔度面未导（IP-0022 无 18243 行，另批人裁导面）。消费仓同步：rules（guard 改钉七处+schema mirror）、nextjs（schema mirror，提交挂起随 PDF 批走）。
- feat(seeds): **批R44 缺导面对账+导入批（2026-11-30 常设令，用户贴 RN-103-5/104-1/104-2 + RN-106-1/106-2/107-1 两批 UI 粘贴单）**：探针对账全命中→语料 dump 复核→**批R42「七标全零块」勘误翻案**（r44 dump 实证 18046/17431.1/8076 等语料一直在库，批R42 全零块系探针 bucket 键/值错位 bug 假象——A 段补灌提示词勘正：真缺只留 JG/T 169 + JC/T 746，RN-104-1 四参数/IP-0090 维持挂账）。本批三面 **27 行落库**零拒收零旗标：①GB/T 17431.1-2010 筒压强度 表3 矩阵 **21 行**（批R38「表3/表4 矩阵塌缩」前提被 dump 翻案；种类=grade 轴/密度等级=spec 轴；OCR「1 000」归一 1000；合并格「天然轻集料 工业废渣轻集料」拆双行同锚；表4 高强面仍挂账）②GB/T 18046-2017 IP-0582 氯离子 ≤0.06 **1 行**（S105/S95/S75 同值 grade 塌缩批R39 先例；**字典名勘误 氧离子→氯离子**，OCR 错字归一 IP-0004 先例）③GB 8076-2008 经时变化量 **5 行手写 candidates**（IP-0751 坍落度 HPWR-S/HPWR-R/PA ≤80/≤60/≤80 + IP-0752 含气量 AEWR/AE range -1.5~1.5 注5 语义入 remark——表1 语料双块 pg7 正块+pg2 误挂副本致全语料唯一审计不可达，手写端先例路径；source_hash=pg7 正块 sha16）。**R29 表1 挂账翻案限定**：仅导缺导面 5 行，表1 其余品种×行维持挂账（R29 手补注释+remark 照录）。**种子伴生件**：inspection_object_parameters 1075→**1078**（OBJ-SP01-P6×IP-0751/0752 + P7×IP-0582 junction 补行，批R36 同款落库前翻出）；pi_links 214→**213** 摘 default（**IP-0565 RN-107-2 作用域行转通用行 report null + default 摘除**——PK 双键塌缩约束下 RN-107-1 缺专属卡唯一收口形状，两面齐 ②口径；default 99→**98**）。**IP-0387 不导**：RN-106-2 有效氧化钙和氧化镁含量 dump 全文复核 23439 无此判定面（仅 IP-0386 氧化镁 ≤5% 已导）→junction 疑错配新人裁挂账。验证链：nextjs dom 钉值（RN-103-5/RN-106-1/RN-107-1 已完成；RN-106-2 不钉=IP-0387 挂账）红→绿 → rules seeds **1064/1064**（79 文件）→ seed:db --reset 双库 + seed:check clean → DB 探针（TR 1326/三标计数 25·18·13/IP-0582 ≤0.06/8076 五品种/IP-0565 通用行）ALL-GREEN → rules 门 exit 0（shared 门 L4 残红=并行 PDF 模板批 untracked 105_* 三件零触碰 + templates 计数红系 Word 锁文件 ~$5_*.docx 已删，非本批面）。消费仓同步：rules（guard 两新文件+R29 手补+slag/17431/cement/rebar/coverage/flat-card 改钉+快照重生成）、nextjs（dom 钉值）。
- feat(seeds): **批R43 胶砂强度直录卡批（2026-11-30 用户贴 RN-105-3 UI 粘贴单→人裁 A 案「直录卡录强度比」）**：IP-0003 胶砂强度（RN-105-3 拌合用水，JGJ 63-2006 强度比试验）挂账结案——pi_interfaces 73→**74** 新直录卡 `cement-mortar-strength-ratio`（恰 1 input 列「28d 抗压强度比 (%)」，manual calc 行驱动空公式直录，autoVerdict 对 req_select「≥90%」直判；待检水/对照水两组胶砂 28d 抗压各 3 块平均后作比，比值由试验员在卡外算好录入，对照组不建模）+ pi_links 214 行数不变挂真卡摘 default ×1（default 100→**99**，r39/r41/r42b 先例）。**复用卡否决理由在案**：现役 mortar-compress=70.7mm 立方体砂浆语义（area=5000），JGJ 63 强度比用 GB/T 17671 40×40×160 胶砂试块，复用即记错试验语义。验证链：nextjs dom 加钉 RN-105-3「已完成」红目击（1 failed|8 passed）→落种子 9/9 绿 → rules coverage 72→**71**（IP-0003 移出；IP-0564/IP-0226/IP-0003 三保留先例全部清账）→ seeds 全组 rules 1033/1033 + nextjs 25/25 → seed:db --reset 双库 + seed:check clean → DB 探针（74 卡/IP-0003 挂真卡/default 99）ALL-GREEN → rules 门 exit 0。**探针指纹勘误**：r43 探针首版痕迹面只查 TR 漏 sp（IP-0207 假报 MISS-import，sp 2 行实痕迹）——缺导入口径痕迹面=**sp∪tr 双表**；批R42 条 Weaviate collection 名勘误：真值=env `StandardClauseV1`（zcbd_std_v1 为历史名，suite standard-gen SKILL.md 本批已修）。消费仓同步：rules（coverage 改钉）、nextjs（dom 钉值）。
- feat(seeds): **批R42 防水域导面批（2026-11-30 常设令，用户贴 RN-110-1..4 UI 粘贴单）**：UI 粘贴单探针复算完全对账（缺导入 11 / 缺专属卡 4）。**缺导入面=语料全零块挂账**：GB/T 18173.2-2014 / 18173.3-2014 / GB 18242-2008 / GB/T 16777-2008 / 39693.4-2025 / 528-2009 / 328.x-2007 七标 Weaviate `zcbd_std_v1` 全 0 块（r42-corpus-dump.py 在档）——按 2026-11-28 人裁「语料缺库=挂批等用户补灌」处理，禁本机扫盘；**等补灌参数 11 个**：RN-110-2 密封材料 ×5（IP-0023 拉伸粘结性/IP-0026 挤出性/IP-0028 浸水后定伸粘结性/IP-0054 浸水168h后断裂伸长率/IP-0571 下垂度， Governing=GB/T 18173.2-2014）+ RN-110-3 膨润土毯 ×3（IP-0031 膨胀指数/IP-0033 滤失量/IP-0397 垂直渗透系数，Governing=GB/T 18173.3-2014）+ RN-110-4 涂料 ×3（IP-0012 低温柔度/IP-0053 浸水168h后拉伸强度/IP-0054，Governing=涂料产品标，语料到位后人裁正标）。**缺专属卡面=四直录卡落地**（本批实绩）：pi_interfaces 69→**73**——`tensile-force` 拉力（N/50mm，GB/T 328.8-2007 9.1）/ `tensile-elongation` 延伸率(%)（328.8 9.1）/ `tensile-strength` 拉伸强度(MPa)（16777 9.3.1 式(3)）/ `solid-content` 固体含量(%)（16777 5.3 式(1)），全部恰 1 input 列（manual calc 行驱动）；pi_links 214 行数不变挂真卡摘 default ×4（default 104→**100**，r39/r41 先例）。验证链：dom 加钉 RN-110-1「已完成」红目击→落种子 8/8 绿 → rules coverage 76→**72**（IP-0010/0011/0034/0045 移出）→ seeds 全组 rules 1033/1033 + nextjs 25/25 → seed:db --reset 双库 + seed:check clean → DB 探针（73 卡/四参数挂真卡/default 100）ALL-GREEN → rules 门 exit 0。**批R41 同款纪律在册**：探针口径=UI classifyParam 四输入（default link 不进判定；r41 探针「default 单独→齐④」是探针 bug 非 UI 口径，正确口径=default+calc→缺专属卡、default 无 calc 无痕迹→缺导入）。
- feat(seeds): **批R41 新卡批（2026-11-30 用户裁定「IP-0584 冻后外观不要了，其他按推荐执行」）**：`inspection_param_interfaces` 66→**69** 三张直录卡（恰 1 input 列，default 卡形状先例，table rows:1 满足 T3 不变量）——`flexural-strength` 抗折强度（req_select+input 抗折强度 (MPa)）/ `dry-density` 干密度（req_select+input 干密度 (kg/m³)；IP-0456 degreeTable.dryDensity 压实度取数不受影响）/ `frost-resistance` 抗冻性能（req_select+select 冻后外观[完好/剥落/掉角/掉棱/裂纹增加，select 不计入直录列]+input 质量损失率 (%)，GB/T 11968 表5 ≤5.0 automatic 由运行时 autoVerdict 消费、21149 描述行 manual 不消费）+ `inspection_param_interface_links` 214 行数不变**挂真卡摘 default**（三参数全局 default 行摘除换三行通用具体卡行，r39 先例防 pool[0] 遮蔽；default 107→**104**）。**批R40 勘误在册**：dom 测试 mock=shared/seeds 直读（`tests/helpers/shared-seeds.ts` loadSharedSeedCamel，B1 Phase3 改造），非「msw 仓独立副本」——批R40 dom 绿的真实原因=RN-104-3 不在断言面。IP-0584 冻后外观挂账结案（用户 2026-11-30 裁定放弃导入，junction 不动）。验证链：nextjs dom 加钉 RN-104-4/RN-104-5「已完成」红目击（种子落卡前缺专属卡 3 真红）→落种子 7/7 绿 → rules coverage 改钉 BATCH_R24_PARAMS 79→76 → seeds 全组 rules 1033/1033 + nextjs 25/25 → seed:db --reset 双库 + seed:check clean → DB 探针（69 卡/214 links/三参数挂真卡/default 104）ALL-GREEN → rules 门 exit 0。**RN-105-3 不钉**：IP-0003 胶砂强度（拌合用水 JGJ 63 强度比试验）=抗折+抗压双值参数，直录卡「恰 1 input 列」装不下、需真正公式卡设计=**挂账另批**（junction 仅 RN-105-3、TR=0、calc=simple_avg@17671）。消费仓同步：rules（coverage 改钉）、nextjs（dom 钉值）。
- feat(seeds): **批R40 描述性行导面批（2026-11-30 常设令，verdict 扩枚举定性翻转）**：`inspection_technical_requirements` 1295→**1299**——GB/T 21149-2019 表7 描述性判定 ×3（IP-0192 耐急冷急热性 `eq+target+string+manual` grade 轴=有釉瓦(10次急冷急热循环) + IP-0195 抗冻性能 spec 轴两行（慢冻法(15次冻融循环)/快冻法(100次冻融循环)）同 target「规定次数冻融循环后不出现剥落、掉角、掉棱及裂纹增加现象」——PK 8 键 spec 列区分；条件轴=grade 品种轴批R38 先例、方法轴=spec R26 先例）+ GB/T 11968-2020 表5 ×1（IP-0195 冻后质量平均值损失 ≤5.0 % automatic，r39 同标增量）。**定性翻转在册：verdict 扩枚举不需产线枚举扩展**——现网 32 行 manual 行先例（`eq+target_value+value_type string+judgment_mode manual`，IP-0152 形状）已表达描述性判定；runtime autoVerdict 由卡公式 outputs 驱动不消费 TR 行 judgment_mode，manual 行零运行时改动；唯一缺面=extract 管线 judgmentMode 透传（rules 随批 TDD 补齐，三处同步指纹在册）。junction 零动（IP-0192/IP-0195@P4 均在册，linkAdd=0）。验证链：双标 extract 4/4 HIGH 零旗标 → dry-run 零拒收 → --write ×2 → 快照重产 724/1075/556/1299 → seeds 1023/1023 → seed:db --reset 双库 + seed:check clean → DB 探针 ALL-GREEN。**挂账**：①IP-0584 冻后外观=11968/21149/15762 语料锚不足（等补灌/换正标）②表7 余行（抗盐/抗渗/耐酸碱/抗风/雨淋）=junction 面外或面B ③新卡批三卡（IP-0056/0189/0195）+面B bind−TR 32 参数=批外另批。消费仓同步：rules（judgmentMode 透传 TDD 产码两文件+测试三件+改钉四处+新 guard 两件）、nextjs（快照字节拷贝）。
- feat(seeds): **批R39 配置人裁批（2026-11-30 用户拍板「按推荐处理」三合一批：跨标委托拍板+绑定错配改绑+缺专属卡界面配置管线）**：
  ①跨标委托导面——TR 1294→**1295**：IP-0587 抗压强度损失率平均值 @P4×GB/T 11968-2020 表5 ≤20%（RN-104-1 墙板缺导入面；委托依据=GB/T 15762-2020 语料 6.5/8.2.3.3 判定按 11968 执行；表5 原文「\20」=OCR 丢 ≤ 符按上限值语义归一（单证旗标）；跨强度级别同值→grade 留空塌缩行先例；junction 手术先行 op 1074→**1075** IP-0587@P4 QUALIFIED；extract existingRowsOk 增量批声明——批R30 首例形状）。IP-0584 冻后外观=描述性挂 verdict 扩枚举批（批R40，禁硬凑）；15762 四参数（抗冲击/抗弯破坏荷载/吊挂力/面密度）语料全域零判定面（grep 实锤）挂账等补灌。
  ②绑定错配改绑——`inspection_standards` 108→**109** 新行 **JC/T 746-2007 混凝土瓦**（sort_order 82）+ obj-std 207→**208**（P4×JC/T 746 JUDGMENT）+ `inspection_report_name_standards` RN-104-2 JUDGMENT 误挂 GB/T 21144-2023（混凝土实心砖）→ JC/T 746-2007（remark 记纠正依据；21144 行保留=实心砖自身有效标准）。IP-0090 承载力 JC/T 746 语料缺挂补灌。
  ③缺专属卡补绑 pi_links 203→**214** +11（report 级行四键，2026-11-30 补绑批先例形状）：RN-103-5 轻集料 ×6（IP-0059→aggregate-water-absorption + IP-0171/0172/0177/0178/0179→gravel-* 五卡镜像复用，同 RN-103-3 复用先例；0175 坚固性不在轻集料面不铺）+ RN-104-1..5 ×IP-0059→aggregate-water-absorption ×5。**挂账新卡批**：IP-0056 抗折/IP-0189 干密度/IP-0195 抗冻=现役卡域无近似卡（禁硬凑 cement-flexural 等）。
  验证链：manifest 锚唯一性预检全过 → dry-run 零拒收零旗标 → --write acceptedNew=1 行数自洽 → 快照重产 724/1075/556/1295 → seeds 1022/1022（改钉六处：brick-r13 ×3 / judgment-link 锚 117→118+obj-std 207→208 / sand-14684 IP-0059 十一面+gravel 分参 / sand-494 分参 / rebar 负差 −882）→ seed:db --reset 双库 + seed:check clean → DB 探针五点 ALL-GREEN。RN-103-5 完成度：缺专属卡 6→0，仅剩缺导入 1（IP-0186 语料挂账）。消费仓同步：rules（护栏 r39 + 改钉六处）、nextjs（快照字节拷贝 + dom 钉值 RN-103-5 缺导入 1）。

- fix(seeds): **批R38——RN 缺口队列导面批（6 报告缺导入 13 参数中可锚 2 参数 7 行落库，2026-11-30 常设令；队列=UI 完成度列 RN-103-5/104-1/104-2/104-3/104-4/104-5 粘贴单）**：`inspection_technical_requirements` 1287→**1294**——GB/T 17431.1-2010 轻集料 4 行（IP-0187 粒型系数（平均）人造轻集料 <2.0→≤2.0 表值归一（remark 记依据）+ IP-0578 软化系数 ×3（人造/工业废渣 ≥0.8、天然 ≥0.7，5.4.2 prose 全语料唯一句锚；OCR 原文「工业废料」按标准实文归「渣」））+ GB/T 21149-2019 烧结瓦 3 行（IP-0191 抗弯曲性能三品种行：平瓦族 ≥1200 N / J·S·波形瓦 ≥1600 N / 三曲瓦族 ≥10.0 MPa——**跨行异 unit 由 8 键 PK unit 列承载**，表7 表块锚）。品种/种类轴采信 grade 列（批7 先例）。`inspection_object_parameters` 1072→**1074**（P3-轻集料 junction +2：IP-0578/0579 QUALIFIED，extract junction 在册预检前提）/ `inspection_standard_parameters` 552→**556**（std-bind +4：17431.1×{IP-0187/0578/0579} + 21149×{IP-0191}——两标 bind 面此前为零首建）。counts 快照重产（724/1074/556/1294）字节拷贝 nextjs 哈希核验一致。验证链：8 标语料 dump 全在库零补灌需求 → 面 A 复算与 UI 粘贴单完全对账 → manifest builder 程序化拼装+锚唯一性断言（禁手抄）→ tech-req:extract 4+3 全 HIGH 零旗标 → gate 整数比值形状随批放宽（ratioExempt `\d+\.\d+`→`\d+(?:\.\d+)?`，粒型系数 ≤2 引擎去尾零形状；TDD 红目击 32→33 绿，enrichNumericLimits 本吃整数、机读限值不受影响）→ 双 dry-run 零拒收零旗标（人裁③免）→ --write acceptedNew 4+3=diff 行数自洽 → seed:db --reset 双库 + seed:check clean → DB 探针（TR 7 行逐值含跨行异 unit/std-bind 4/junction 2）ALL-GREEN。**挂账（批外，等统一处理）**：①IP-0186 筒压强度=表3/表4 矩阵 OCR 列塌缩（等补灌）②IP-0187 工业废渣粒型行 OCR 丢值（等补灌）③IP-0579 煮沸质量损失=表7 双行同值锚不唯一（等补灌/引擎逃生舱另议）④IP-0192 耐急冷急热性+21149 抗冻=描述性行不可数值化（verdict 扩枚举另批）⑤缺专属卡 12 参数=界面配置面另批 ⑥面B bind−TR 32 参数人裁另批 ⑦RN-104-2 标准绑定错配（混凝土瓦↔21144 实心砖）人裁另批 ⑧IP-0584/0587 跨标委托 11968 导面人裁另批。消费仓同步：rules（新护栏两件+ratioParamAllowlist 扩 IP-0187/0578+gate 整数形状+rebar-surface-import 四钉改）、nextjs（快照字节拷贝+完成度钉值 RN-103-5 缺导入 4→1）。

- fix(seeds): **批R37c——23439 表1 终凝行补导 1 行（批R37b 挂账定性翻转，2026-11-30 常设令）**：`inspection_technical_requirements` 1286→**1287**（IP-0551 凝结时间（终凝）≤600 min，I/II 跨列同值 grade 留空塌缩行先例）/ inspection_object_parameters 1071→**1072**（P6 junction +1）/ inspection_standard_parameters 551→**552**（23439 binds 12→13）。**定性翻转**：批R37b 挂账「终凝行语料缺（OCR 丢行）」经 dump 复核为误——语料非缺，终凝行被 OCR 切成孤行块且 clause_id 错挂 "1.18"（bt=clause pg4；GB/T 200 6.4.7 挂 "32.5" 同族错挂指纹），批R37b manifest 块锚未覆盖致误判。补导走 prose 定位器 clause 块型（clause_id 精确匹配，「终凝/min」全语料唯一锚）。验证链：extract 12/12 HIGH 零旗标（existingRowsOk 增量批+newCodes 摘除——新码在册后声明即预检红）→ dry-run acceptedNew=1 skip=11 → --write → 快照重产（724/1072/552/1287）字节拷贝 nextjs → seeds 1005/1005 + nextjs 25/25 → seed:db --reset 双库 + seed:check clean → DB 探针 12 行含 IP-0551 ≤600 ALL-GREEN → rules 门 exit 0。消费仓同步：rules（新护栏 批R37c-23439-final-techreq + 旧护栏 total 11→12 + 负差 −873→−874）、nextjs（快照字节拷贝，钉零动）。挂账余：RN-106-2 报告参数重绑（界面配置面另批）。

- fix(seeds): **批R37b——RN-106-2 膨胀剂 tech-req 判定面 11 行落库（批R37 升版批挂账续作，2026-11-30 常设令零人裁停点）**：`inspection_technical_requirements` 1275→**1286**——GB/T 23439-2017 表1 七行（IP-0220 比表面积 ≥200 m²/kg + IP-0217 1.18mm 筛筛余 ≤0.5 %（sieve 轴）+ IP-0550 初凝 ≥45 min + IP-0589 7d 抗压 ≥22.5 MPa + IP-0558 28d 抗压 ≥42.5 MPa，I/II 跨列同值 grade 留空塌缩行先例）+ 表1(续) 四行（IP-0755 限制膨胀率水中 7d Ⅰ/Ⅱ型 ≥0.035/0.050 + IP-0756 空气中 21d Ⅰ/Ⅱ型 ≥-0.015/-0.010——**负限值批R34批9 先例；固化条件轴立码承载，8 键 PK 无 conditions 维度**）+ 5.1.1 prose IP-0006 氧化镁 ≤5% + 5.1.2 prose IP-0007 碱含量 ≤0.75%（选择性条件进 remark 不入限值）。**随批立码 2**：inspection_parameters 722→**724**（IP-0755/IP-0756 unit=%，sort 755/756）/ inspection_object_parameters 1064→**1071**（P6 junction +7：既有码 5 先行（extract 引擎 junction 在册预检约束——既有码 junction 须 extract 前落种子）+ 新码 2）/ inspection_standard_parameters 544→**551**（23439 binds 5→12）。counts 快照重产（724/1071/551/1286）字节拷贝 nextjs 哈希核验一致。验证链：manifest builder 程序化拼装+锚唯一性断言（禁手抄）→ tech-req:extract 11/11 HIGH 零旗标（107 块语料）→ 两段种子手术（A 既有码 junction 先行→extract→B 新码面）→ 机械门 dry-run 零旗标 → --write acceptedNew=11=diff 行数自洽 → rules 护栏 stash 红目击（12F|3P→15/15）→ seeds 全组 990/990 → nextjs 字典钉 722→724 + seeds 25/25 → seed:db --reset 双库 + seed:check clean → DB 探针（TR 11 行 8 键逐值含负限值 float8 形状/junction 35/bind 12/新码 2/总数四面）ALL-GREEN 双库 → rules 门 exit 0。消费仓同步：rules（新护栏一件+rebar-surface-import 四钉改：负差 −862→−873、zero-drift isAgRow+rebarStds 滤出 GB/T 23439-2017、钉值回 382）、nextjs（快照字节拷贝+字典总数钉 722→724）。挂账：表1 终凝行（IP-0551）语料缺 OCR 丢行——等补灌/原版 PDF（禁本机扫盘）；RN-106-2 报告参数重绑（generic→专码）属界面配置面另批。

- fix(seeds): **批R37 升版批——GB 23439-2009 → GB/T 23439-2017（混凝土膨胀剂，2026-11-13 升版常设令第二例；语料 2026-11-30 用户确认已灌 2017 版 107 块，旧 2009 已不在语料清单）**：种子六文件 in-place 升版——standards 1 行（code+version 2009→2017；name 混凝土膨胀剂两版同名不动）/ object_standards 1 行（OBJ-SP01-P6 膨胀剂×JUDGMENT）/ report_name_standards 1 行（RN-106-2 JUDGMENT）/ standard_parameters 5 行（IP-0001/0007/0055/0199/0217）/ test_records 5 行（standard_code + requirement 引用文本「凝结时间 符合GB/T 23439-2017要求」）/ sample_receipts 7 张 14 处（judgment_basis/testing_basis 数组元素）。码串全码唯一无裸版本号误伤面（禁全局替换 version 规则不触）。验证链：手术断言门（standards NEW 码零在册预检+五面行数断言+全 seeds 零残留）+ rules 快照钉 stash 式先红（种子升版后 1 failed 目击→改钉→绿）+ seeds 全组 975/975 + nextjs 25/25 + seed:db --reset 双库 + seed:check clean + DB 探针（六表新码面 1/1/1/5/5/7 齐、旧码全零、requirement 文本已升版）+ 三门 exit 0。**GB→GB/T 型变注意**：2009 为强制国标 GB，2017 转推荐性 GB/T——normalizeStdCode /T 剥离等值语义不适用（不同年号仍互斥），判定面以新码为准。消费仓同步：rules（judgment-link-snapshot 一钉改钉，见其 CHANGELOG 段）；nextjs 零触碰（B1 后无种子镜像；门绿确认）。挂账：膨胀剂报告 RN-106-2 的 tech-req 导入面仍缺（既有缺行面不变，2017 语料 107 块在库可另批导入）。

- fix(seeds): **批R36 治理批——种子手术四件（2026-11-30 人批「批准合并批」，合并四个人批面一次过闸）**：①T9 junction 改挂——`inspection_report_name_standards` RN-110-1 JUDGMENT GB18242-2008（no-space superseded 壳码）→**GB 18242-2008**（spaced active 33 行在册码），报告完成度探针方可翻面；no-space 壳行 standards/object_standards/standard_parameters 三码并存面不动（退役/升版评估另批，T9 2008→GB/T 18242-2025 走 2026-11-13 升版常设令单独排）。②R5 JGJ63 子项立码——`inspection_parameters` 720→**722**（IP-0753 pH值（拌合用水）unit=pH / IP-0754 可溶物含量（拌合用水）unit=mg/L，Cl→IP-0580/SO4→IP-0581 同族先例；8 键 PK 无子项维度根治）。③junction 缺行族补行——`inspection_object_parameters` 1053→**1064**（缺行族 9：P4×IP-0293/IP-0586、P5×IP-0580/IP-0581、P7×IP-0566、P8×IP-0293/IP-0322/IP-0583、P10-防水卷材×IP-0383；新码 2：P5×IP-0753/0754；qual level 跟镜像先行码 IP-0055/IP-0189/IP-0205/IP-0019）。④tech-req 导入面——`inspection_technical_requirements` 1266→**1275**：R5 六行（IP-0753 pH×3 ≥5.0/4.5/4.5 + IP-0754 可溶物×3 ≤2000/5000/10000，表3.1.1 pg6）+ T9 镜像三行 spaced 码重跑落库（IP-0011 Ⅰ/Ⅱ型 ≥30/40 %、IP-0383 PY ≥1.5 N/mm，表2；remark 记先行码 IP-0044/IP-0019 互证；批R35 retired 3 假象随 spaced 码改正=retired 0）。验证链：导入管线双门（dry-run→--write acceptedNew 合计 9=diff 行数自洽）+ rules 新护栏 stash 红目击（4F|2P→6/6）+ 批R14 护栏 junction 计数 67→68 随批改钉 + counts 快照重产（722/1064/544/1275，字节拷贝 nextjs）+ seed:db --reset 双库 + seed:check clean + DB 探针批R36 目标 4/4 OK（RN-110-1 缺行面 IP-0011/IP-0383 收敛，全库缺行 144→138）+ 三门 exit 0。消费仓同步：rules（新护栏+两件改钉，见其 CHANGELOG 段）、nextjs（快照字节拷贝+字典总数钉 720→722）。

- feat(seeds): **批R35 缺导入修复批——五标准 34 行 tech-req 落库（2026-11-30 用户令「修复缺导入，不要人审，有问题挂账，等全部导入好统一处理」）**：v3⑤ 口径面 41 参数×16 报告，可导 34 参数全落库 inspection_technical_requirements 1232→**1266**——GB/T 5101-2017 IP-0293×5（表3 MU30~~MU10，镜像先行 IP-0055 同表同值）+ GB/T 11968-2020 IP-0293×5/IP-0586×5（表4 A 级/B 级干密度，镜像 IP-0055/IP-0189；表4 主块+续块双锚）+ JGJ 63-2006 ×9（IP-0205 不溶物/IP-0580 氯离子/IP-0581 硫酸盐 ×3 用水档，表3.1.1）+ GB/T 18046-2017 IP-0566×1（初凝时间比 ≤200，OCR 裸值缺符邻接行符号模式+语义方向**单证归一旗标 remark**）+ GB/T 25181-2019 IP-0293×7（表6 M5~~M30 镜像）+IP-0322×2（表5 湿拌普通/机喷抹灰 ≥0.20）。零新码零树零 junction 零 bind 变更。**挂账 13 项等统一处理**（缺语料 3 部 7 参数 17431.1/21149/23439、T1 墙板/T2 瓦/T10 密封涂料/T11 防水毯标准错配、T6 8076 表1 OCR 列坍缩、T7 IP-0582 氯离子碎符+IP-0566 单证归一复核、T8 IP-0583 表9 坍缩+表10 列位歧义、T9 18242 标准码空格变体三码并存+RN-110-1 junction 指 superseded 码、R5 JGJ63 pH+可溶物 6 行管线 8 键 PK 无子项维度局限、junction 缺行族）——台账 rules 仓 _work/r35-progress.md。验证链：管线双门（dry-run→WRITE acceptedNew 合计 34=diff 行数自洽）+ rules 新护栏 stash 红目击（4F|1P→5/5）+ 六件旧护栏随批改钉 + seed:db --reset 双库 + seed:check clean + DB 复扫本批目标 9/9 OK + 三门 exit 0。消费仓同步：rules（护栏七件改钉，见其 CHANGELOG 段）、nextjs（counts 快照字节拷贝+零代码改动确认）。

- fix(seeds+db): **RN-103/107 缺专属卡修复批（2026-11-30 用户五报 + 人批「批准扩 PK，连新卡批一起干」）**：RN-107-2/RN-103-2/RN-103-3/RN-103-4/RN-103-1 五份报告缺专属卡。**根因=pi_links PK 双列 (参数,卡) 塌缩**——同卡不能跨报告各绑一行（report_name_code 列在库有 FK 但不在 PK；三列 PK 不可行因全局 default 行 report_name_code=NULL 与 PG 主键隐式 NOT NULL 冲突）。**A 阶段扩键**：schema `pil_scope_unique` UNIQUE NULLS NOT DISTINCT(参数,卡,报告,标准) 四列作用域唯一（0014_legal_shaman 迁移，PG15+ 语义；NULL=NULL 视为冲突保全局行幂等 upsert）；seed-db.mjs/seed-drift-check.mjs PK introspect 补 UNIQUE 约束回退（同表多 UNIQUE 候选歧义即拒）。**B 阶段新卡批（12 卡+29 绑定+2 calc）**：砂石面 aggregate-water-absorption 吸水率卡四报告共用 + sand-methylene-blue 亚甲蓝卡 @RN-103-1；石子面 gravel-particle-gradation（12 档 90~2.36mm 筛孔表，rows=2+rowExtras）/gravel-clay/clay-lump/soundness/apparent-density/bulk-density/void-ratio 七张 @RN-103-2/4；掺合料面 flyash-water-demand-ratio（IP-0219）/flyash-sieve-fineness（IP-0549，45μm 筛析 F=K×R_s/m_s×100）/flyash-oven-moisture（IP-0565）@RN-107-2——**后三卡不复活收敛批已删码**（flyash-fineness/flyash-moisture-content 为 2026-11-20 收敛批删除名，批F2 cement-chem-* 先例另起新码）；RN-103-3（普通混凝土用砂 JGJ 52 域）复用批R31b sand-* 八卡（扩键后同卡跨报告各挂一行）。**calc +2 行**：IP-0059@JG/T 494-2016 P3 细骨料（obj-asc 选行面：P3 行须先于 P4 砌块 null 式行；粗/细骨料 obj 键序陷阱已避）+ IP-0549@GB/T 1596-2017 P7（无此行 1596 不入 calcStdCodes→obj-asc 落 P1/1345 null 式行→卡显示 -）。**default 兜底裁量**：IP-0549/IP-0219 引用面真卡齐 → default 摘除（批F2 无失卡面先例）；IP-0565 的 RN-107-1 面无卡 → default 保留；sand-*/吸水率/亚甲蓝 default 全保留。验证链：rules 四护栏 TDD 红→绿（coverage 五报告钉+sand-14684 行数形状+sand-494 行数映射+R31 面扩 IP-0059+calc-counts 118→120+收敛批三分支翻面）+ nextjs dom/entry-chain 15 绿 → 双库 --reset + seed:check clean → DB 探针五报告全「已完成」（RN-103-5 存量 缺专属卡6/缺导入4 不变）→ 三门 exit 0。消费仓同步：rules（四护栏改钉）、nextjs（dom 钉值+entry-chain 级配卡强断言）。

- fix(seeds): **RN-109 含水率绑卡批（2026-11-30 用户令「都没有含水率，请修复」）**：IP-0156 含水率此前仅全局 default 兜底（批R24，2026-11-26；v3 口径④判齐但参数界面无真卡面）。**+3 行作用域绑定**：IP-0156→soil-compaction @ RN-109-1（击实卡含水率 w 列）/→soil-compaction-degree-sand @ RN-109-2（灌砂卡 waterContents 列）/→soil-compaction-degree-ring @ RN-109-3（环刀卡 waterContents 列）——IP-0189 补绑批同款多参数共享卡先例，PK (IP-0156, 各卡) 全空闲无塌缩。**default 兜底保留**（IP-0004/IP-0549 双 link 先例：RN-103-1..4/RN-106-1/RN-107-1 六份引用面仍消费）。验证链：rules coverage 新钉 TDD（stash 红灯目击 1 failed → pop 转绿）+ sand-14684 护栏 IP-0156 形状改钉（4 行=default 1+RN-109 作用域 3，砂面不变）→ 双库 --reset + seed:check clean → DB 探针（IP-0156 四行形状）ALL GREEN → 三门 exit 0。消费仓同步：rules（coverage+sand-14684 两护栏改钉）、nextjs（完成度钉值零动——已完成面不变，136 相关测试绿）。

- fix(seeds): **RN-109-3 最大干密度绑卡批（2026-11-30 用户令「没有最大干密度」）**：接干密度摘除批——RN-109-3 剩 IP-0226 最大干密度缺专属卡（soil-compaction 卡被 RN-109-1 作用域行占 PK）。**绑定 IP-0226→soil-compaction-degree-ring @ RN-109-3**（环刀法卡自带 maxDryDensity 字段+压实度 computed，语义正合；PK (IP-0226, soil-compaction-degree-ring) 空闲无塌缩）；**同批摘 IP-0226 default 通用行**（引用面仅 RN-109-1/3，双双有作用域卡——摘除无失卡面，IP-0568 先例）。完成度列：RN-109-3 翻「已完成」，RN-109 全族三份全绿。验证链：探针 → nextjs dom TDD 红→绿 + rules coverage BATCH_R24_PARAMS 80→79 改钉 → 双库 --reset + seed:check clean → DB 探针（IP-0226 双作用域行/default 零残留）ALL GREEN → 三门 exit 0。消费仓同步：rules（coverage 清单改钉）、nextjs（dom 钉值改钉）。

- fix(seeds): **RN-109 干密度摘除批（2026-11-30 用户裁定「这些报告不要关联干密度，只保留最大干密度」）**：`inspection_report_name_parameters` 254→**251**——摘 RN-109-1/2/3 × IP-0189（干密度）三行（RN-109-1 保留 IP-0226 最大干密度/IP-0227 最优含水率/IP-0156 含水率；RN-109-2/3 保留 IP-0456 压实度面）；同批摘 orphan 卡绑定 `IP-0189→soil-compaction @ RN-109-1`（消费面消失；IP-0189 仍被 RN-104-4/5 砂浆面引用，default 通用行保留）。完成度列效果：RN-109-2 翻「已完成」（其缺专属卡的正是干密度）、RN-109-3 缺专属卡 2→1（剩 IP-0226 最大干密度——soil-compaction 卡被 RN-109-1 作用域行占 PK 双键塌缩挂账，扩 PK=schema 人批面不变）。压实度/击实报告模板取数不受影响（干密度列=IP-0456 degreeTable.dryDensity，模板不引 IP-0189；击实模板只引 IP-0226）。验证链：探针逐参数判定 → rules coverage 护栏 TDD 红（251≠254）→绿 + nextjs dom 钉值 TDD 红→绿 → seed:db --reset 双库 + seed:check clean → DB 探针（双库 RN-109 参数面 8 行/IP-0189 零残留）ALL GREEN → 三门 exit 0。消费仓同步：rules（report-name-interface-coverage PAIR_TOTAL 254→251 改钉）、nextjs（reportNameCompleteness 钉值改钉）。

- feat(seeds): **缺专属卡补绑批——水泥/土工七行真卡绑定 + 五行 default 摘除（2026-11-30 用户令「缺专属卡请补充修复」）**：起因=完成度列口径 v3 落地后 RN-101 等报告误伤面（通用行落 default 兜底）。`inspection_param_interface_links` 171→**173**：+7 绑定（RN-101×5：IP-0548/0549→cement-fineness、IP-0550/0551→cement-setting-time、IP-0552→cement-soundness；RN-109-1×2：IP-0189/IP-0227→soil-compaction）−5 default 通用行（IP-0548/0550/0551/0552/0227，**挂真卡摘 default** IP-0568 先例——引用面仅 RN-101/RN-109-1 摘除无失卡面）；IP-0549/IP-0189 保留 default=双 link 形状（IP-0004 批R31 先例：粉煤灰 RN-107-2 面与砂浆 RN-104-4/5 面继续兜底）。**两个既有裁定约束在案**：①收敛批护栏（rules flat-card-table-form）钉 20 参数 default 恰一条——挂真卡须同批摘 default 并改钉 realloc 清单（IP-0004 式）；②pi_links 表 **PK=(参数,卡) 双键**，report_name_code 不参与唯一性——「同参数同卡绑多报告」不可表达（RN-103-3 七行 sand-* 镜像、RN-109-2/3 镜像被灌库 dedupe 塌缩 10 行，种子文件已清变体=文件即库面）。扩 PK=shared schema 人批面挂账；无现役卡参数（吸水率/抗冻/稠度/需水量比等约 20 参数）新卡批挂账（standard-gen 参数界面配置管线）。验证链：nextjs/rules 护栏 TDD 红→绿 → seed:db --reset 双库 + seed:check clean → shared/rules/nextjs 三门 exit 0（rules 首跑 L4 一件失败=并行 DB 互撞指纹，隔离复跑 1309/1309 定性）。消费仓同步：nextjs（完成度钉值改钉）、rules（flat-card-table-form realloc 扩展改钉）。

- feat(seeds): **批R34人裁1 工序二——数据手术九裁落地 + JUDGMENT 对象链背书 + 模板单源随批（2026-11-29 人裁九裁）**：seeds 八文件手术——①新立 IP-0749 片状颗粒含量（14684 §6.7）/⑧新立 IP-0750 岩石抗压强度（14685 表6，TR×3 维度=岩石类型 spec）+⑨a IP-0564 经时变化量拆双码 IP-0751 坍落度经时/IP-0752 含气量经时（GB 8076 §6.5.1/§6.5.4 语料序）删码；②③删 RN-104 报告冗余挂链 6 行；④⑤⑥ RN-105-2/105-3/110-3 判定依据改挂 GB/T 50082-2009 / JGJ 63-2006 / GB/T 18173.3-2014；⑦ RN-103-5/RN-104-3/RN-110-4 判定依据挂链 GB/T 17431.1-2010 / GB/T 21149-2019 / GB/T 18173.2-2014（standards 105→108 三新标准 + report_name_standards 90→93）；⑨b RN-107-2 IP-0217→IP-0549 删 IP-0156 挂链、⑨c RN-102-1 IP-0097→IP-0151 合一（删 IP-0097 码；双卡形状靠 RN-102-1 作用域 link→rebar-mech-agt 分流，机械连接域通用 link→rebar-mech-connection-agt 不变——resolver 作用域优先级 reportNameCode>通用）；inspection_parameters 718→720 / report_name_parameters 260→254 / object_parameters 1051→1053（0749 细骨料+0750 粗骨料 junction）/ standard_parameters 542→544（097→151 改绑×2 + 14684×0749 + 14685×0750）/ param_interface_links +5−2（0749/0750/0751/0752 default + IP-0151 RN-102-1 作用域）/ TR 1228→1232（14684×0749 + 14685×0750×3 + JGJ 107 IP-0151 行 remark）；sample_receipts 七张回执 IP-0564→IP-0751+IP-0752 原位插入。**JUDGMENT 对象链背书随批 +4**（inspection_object_standards 203→207：P5×JGJ 63-2006、P3-轻集料×GB/T 17431.1-2010、P4×GB/T 21149-2019、P10-防水涂料×GB/T 18173.2-2014——report-name-standards-links 背书护栏四红收口）；templates 单源 assets/templates 102 力学/IP-0097→IP-0151 ×9 + 106 外加剂/IP-0564→IP-0751/0752 ×12（sync-templates 分发四消费位，parity --check 0）。消费仓同步：rules（护栏六件改钉，见其 CHANGELOG 段）、nextjs（模板副本+resolver 回归锚+pg 直插测试四列漏网修复，见其 CHANGELOG 段）、react（模板副本 sync-templates 分发）。验证链：seed:db 重浇 + seed:check clean（dedupe 2 常态）→ DB 探针（新码 4/删码 0/IP-0151 双 link/新 TR 1+3/⑦ 挂链 4 行/新背书 4 行）ALL GREEN → shared/rules/nextjs/vue 四门 exit 0。

- feat(contract): **批R34人裁1 工序一——inspection_parameters 删 raw_name/canonical_name/method_text/aliases 四列（2026-11-29 人裁）**：tsp/models/inspection-dictionary.tsp 三模型（InspectionParameter / CreateInspectionParameterRequest / UpdateInspectionParameterRequest）删四字段 → emit openapi（0 命中验证）→ drizzle schema 删 4 列 + 迁移 0013_powerful_blazing_skull（DROP COLUMN IF EXISTS ×4）→ db:migrate 双库（lab_dev + lab_test 各打一遍——只打 dev 不打 test = rules L4「null value in column raw_name」假红指纹在案）；seeds/inspection_parameters.json 718 行全删 4 键（7898→5026 键，剩 code/name/unit/source_type/sort_order/created_at/updated_at 七键）；tests/drizzle.replay.test.ts INSERT 列面同步。消费仓同步：nextjs（gen-shared + src/types + DynamicFormRenderer/ReceiptFormModal 回退链 `{p.canonicalName || p.name}`→`{p.name}` + InspectionCapabilityFormModal 字段表/init/handleSubmit + previewSampleMock + vendor/msw 四件 orval 重生成 + tests 9 文件）、rules（gen-shared + tests 3 文件含 rebar-surface-import 行形状 11 键→7 键改钉）、contract-test（POST parameter body 删 rawName/canonicalName）。验证链：shared 门 exit 0 / nextjs 门 exit 0（seed:db --reset + seed:check clean）/ rules 门 exit 0；counts 快照零动（钉行数不钉键数，718 行不变）。

- feat(seeds): **批R34批15——GB/T 21144-2023《混凝土实心砖》表5 吸水率可判面 3 行（报告名审计战役批7）**：inspection_technical_requirements 1225→**1228**（IP-0059 吸水率 A/B/C 级 ≤11/≤13/≤17 %——A级 显式符照录；B 级 OCR 碎符「\\13%」缺符单调归一 ≤（邻接链 11<13<17 唯一自洽，用户复核点等原版 PDF 终核）；C 级原文 < 归一 ≤）/ inspection_standard_parameters 541→**542**（bind 21144×IP-0059 补绑）。零树零 junction 变更（P4×IP-0059 在册；表4 IP-0055 MU 八档前期已导零触碰）。护栏=rules 仓 批R34-批15-21144-techreq.test.ts 6 断言（stash 红目击 3F|3P→6/6）；详见 rules CHANGELOG 批R34批15 段。

- feat(seeds): **批R34批14——GB/T 25181-2019《预拌砂浆》表5/表10 保水率可判面 12 行（报告名审计战役批6）**：inspection_technical_requirements 1213→**1225**（IP-0005 保水率 表5 湿拌×5：砌筑/普通抹灰/机喷抹灰/地面/防水 ≥88/88/92/88/88 %——grade=产品类别 designation；表10 干混×7：普通砌筑/薄层砌筑/薄层抹灰/普通抹灰/机喷抹灰/地面/普通防水 ≥88/99/99/88/92/88/88 %）。批R12 账74 部分解挂（用户⚠️ 14 条清单 2026-11-29 人批推进）：列位判读法升级形=值行连续单行×表头分组逐位对应+双表互证（92=机喷抹灰列位两表同构、99=薄层双列自洽）。零新码零链变更（junction P8×IP-0005 与 std-bind 25181×IP-0005 均在册，linkAdd=0）。护栏=rules 仓 批R34-批14-25181-techreq.test.ts 15 断言（stash 红目击 13F|2P→15/15）；详见 rules CHANGELOG 批R34批14 段。

- feat(seeds): **批R34批13——GB/T 18046-2017《用于水泥、砂浆和混凝土中的粒化高炉矿渣粉》表1 可判面 11 行（报告名审计战役批5）**：inspection_technical_requirements 1202→**1213**（IP-0074 密度 ≥2.8 g/cm³ 全级别统一；IP-0220 比表面积 S95/S105/S75 ≥400/≥500/≥300 m²/kg；IP-0221 活性指数 7d ≥70/95/55 %+28d ≥95/105/75 %——龄期进 spec 维度 8-key 区分首用；IP-0567 玻璃体含量 ≥85 %）/ inspection_standard_parameters 540→**541**（bind 18046×IP-0567 补绑）。列位判读法：表头「S95 S105 S75」×三组值行同列序单调互证。零新码零树变更（junction 四码×掺合料均预置在册）。护栏=rules 仓 批R34-批13-18046-techreq.test.ts 14 断言（stash 红目击 12F|2P→14/14）；详见 rules CHANGELOG 批R34批13 段。

- feat(seeds): **批R34批12——GB/T 14685-2022《建设用卵石、碎石》表8/表9 可判面 6 行（报告名审计战役批2）**：inspection_technical_requirements 1196→**1202**（IP-0179 空隙率 Ⅰ/Ⅱ/Ⅲ类 ≤43/≤45/≤47 %——表8「<43」显式符归一 ≤+缺符单调 43<45<47 邻接归一；IP-0059 吸水率 Ⅰ/Ⅱ/Ⅲ类 ≤1/≤2/≤2.5 %——表9 全缺符上限语义归一 ≤（族内 9 行全 ≤ 互证），Ⅱ/Ⅲ列 OCR 合并印「2.02.5」拆分算术唯一（1.0<2.0<2.5 单调自洽，Ⅲ类表头丢列由值拆分补位，用户复核点在案等原版 PDF 终核））/ inspection_object_parameters 1050→**1051**（junction 粗骨料×IP-0059 补绑——原仅细骨料/轻集料在册，粗骨料吸水率=表9 标准检测项；IP-0179×粗骨料与 std-bind 14685×两码均预置在册零新码零树变更）。护栏=rules 仓 批R34-批12-14685-techreq.test.ts 9 断言（stash 红目击 7F|2P→9/9）；详见 rules CHANGELOG 批R34批12 段。

- feat(seeds): **批R34批11——GB 175-2023 §7.4.4 细度面 2 行（报告名审计战役首批）**：inspection_technical_requirements 1194→1196（IP-0548 细度（比表面积）硅酸盐水泥 range 300~400 m²/kg——2023 版新增上限；IP-0549 细度（45μm 筛孔筛余）普通/矿渣/粉煤灰/火山灰质/复合硅酸盐水泥 ≥5 %——2023 版更改后行文，用户复核点在案）；零新码零树变更（junction/std-bind 均预置在册）；IP-0007 碱含量=协商项不导；护栏=rules 批R34-批11-175-fineness-techreq.test.ts 5 断言（stash 红目击 2F|3P→5/5）；详见 rules CHANGELOG 批R34批11 段。

- feat(seeds): **批R34批10——防水族 GB/T 18173.3-2014《高分子防水材料 第3部分：遇水膨胀橡胶》种子四件**：params 716→718（IP-0747 高温流淌性 / IP-0748 低温试验 string 面，字典全扫零候选随批立码）/junction 1048→1050（密封材料 61→63：新码 2，复用码 IP-0034 拉伸强度·IP-0041 低温弯折·IP-0352 邵氏硬度均在册零补绑）/std-bind 536→540（GB/T 18173.3-2014 2→6：人裁② 删 IP-0016 断裂拉伸强度行名不符 + 加 IP-0034/0041/0352/0747/0748；IP-0352=挂账面预置 bind 批9 同款，预置挂链 linkAdd=0）/TR 1183→1194（表2/表3 可自洽面 11 行：表2 体积膨胀倍率 PZ-150/250/400/600 ≥150/250/400/600 %（grade=PZ 等级 designation，4.2.2 标记示例互证）+低温弯折 eq 无裂纹+拉伸强度 ≥3.5 MPa；表3 体积膨胀倍率 PN-220/150/300 ≥220/150/300 %（quote 列名行实印序与值序逐位一致互证，非常规序照导列复核点）+高温流淌性 eq 无流淌+低温试验 eq 无脆裂）。standards/os 不动（std 在册 sort 123、密封材料 JUDGMENT 在册——人裁①零树变更）。判读：列位判读法批10 复用（表3 行首值 220=PN-220 列位）；quote 区矛盾行「150 250 300 500」裁 OCR 噪声不导（三互证采管道区）；「流尚」→流淌/负号缺印均条款正文互证。挂账等原版 PDF（禁本机扫盘）：硬度三值四列分组歧义（IP-0352 bind 预置）/拉断伸长率两值四列/反复浸水拉断伸长率+条件行；复核点：表3 列序/表2 注 80%·50% 折扣规则/「--20」双连字符。护栏=rules 仓 批R34-批10-18173-techreq.test.ts 14 断言；详见 rules CHANGELOG 批R34批10 段。

- feat(seeds): **批R34批9——防水族 GB/T 18173.2-2014《高分子防水材料 第2部分：止水带》种子四件**：params 714→716（IP-0745 脆性温度 ℃ / IP-0746 橡胶与金属粘合 string 面）/junction 1044→1048（密封材料 57→61：新码 2+复用补绑 IP-0352 邵氏硬度·IP-0695 臭氧老化）/std-bind 532→536（GB/T 18173.2-2014 3→7，预置挂链 linkAdd=0；现有 3 bind=IP-0016/0018/0040 恰为挂账三参数）/TR 1173→1183（表3 可自洽面 10 行：硬度 B/S/JX=55~~65·JY=40~~70 推荐值/脆性温度 ≤−40/−45/−50 单调降链/臭氧老化 eq 无裂纹·grade 空合并印制行/橡胶与金属粘合 eq 橡胶间破坏·grade 空）。standards/os 不动（std 在册 sort 122、密封材料 JUDGMENT 在册——人裁①零树变更）。判读：列位判读法批9 新立（行首值=B、S 列位同构互证，grade 串=标准自用 designation 表1 标题实印）；B、S 同列拆两行（8-key per-grade）。管线归一指纹：± 实印（60±5）expression 归一 min~~max 形（55~~65），± 实印存 remark。挂账等原版 PDF（禁本机扫盘）：拉伸强度/拉断伸长率/压缩永久变形/热老化三行/撕裂强度/帘布粘合（JY 缺印或归属不明）；臭氢单值行合并印制复核点。护栏=rules 仓 批R34-批9-18173-techreq.test.ts 13 断言；详见 rules CHANGELOG 批R34批9 段。

- feat(seeds): **批R34 防水族批8 GB 18242-2008（弹性体改性沥青防水卷材）种子五件**——
  inspection_standards 104→**105**（GB 18242-2008 带空格码形 sort_order=156 active；
  **双码形并存人裁 A**（2026-11-29）：legacy GB18242-2008 无空格壳行 superseded 不动
  保 FK（R14「历史面不动」照守），2008 判定面由带空格码承载，legacy os 行 remark 互注）/
  inspection_object_standards 202→**203**（JUDGMENT ×1：卷材 × GB 18242-2008，人裁①
  零树变更）/ inspection_parameters 705→**714**（新码 IP-0736~0744 wp 域 9 参：最大峰
  拉力/次高峰拉力/第二峰时延伸率/浸水后质量增加/延伸率保持率/热老化后低温柔性/人工
  气候老化拉力保持率/人工气候老化低温柔性/人工气候老化外观，sort_order=码号；复用 11
  码在册免动）/ inspection_object_parameters 1035→**1044**（卷材 junction 58→67：9 立码
  补绑）/ inspection_technical_requirements 1140→**1173**（33 行：表2 材料性能全可判读
  面，真源=rules 仓 tech-req:extract manifest，详见 rules CHANGELOG 批R34批8 段）。人裁
  三答在案（①卷材对象零树变更 ②表2 全可判读面一起、表1 规格面+表3 试件面不导 ③互证
  判读）。挂账等原版 PDF（禁本机扫盘）：最大峰时延伸率「40」列归属不明/最大峰拉力 II=800
  未见实印（单调链互证定案复核点）/渗油性值面缺失/胎基不燃双渲染矛盾。

- feat(seeds): **批R34 防水族批7 JC/T 984-2011（聚合物水泥防水砂浆）种子五件**——
  inspection_standards 103→**104**（JC/T 984-2011 sort_order=155）/
  inspection_object_standards 201→**202**（JUDGMENT ×1：兜底对象
  OBJ-SP01-P10-防水密封材料及其他防水材料 × JC/T 984-2011，人裁①零树变更）/
  inspection_parameters 700→**705**（新码 IP-0731~0735 wp 域 5 参：涂层试件
  抗渗压力（7d）/砂浆试件抗渗压力（7d）/砂浆试件抗渗压力（28d）/28d 粘结强度/
  耐碱性，sort_order=码号）——龄期规则落地：标准固定龄期→进参数名（IP-0046
  「7d 粘结强度」复用+IP-0734 新立两码制；抗渗形态×龄期三组合三新码；单龄期
  收缩率 28d 记 remark 不码化）/ inspection_object_parameters 1022→**1035**
  （兜底对象 junction 44→57：5 立码+IP-0550/0551/0557/0558/0107/0570/0059/
  0452 复用补绑）/ inspection_technical_requirements 1110→**1140**（30 行：
  表1 全可判读面，真源=rules 仓 tech-req:extract manifest，详见 rules
  CHANGELOG 批R34批7 段）。人裁三答在案（①「其他」兜底零树变更 ②表1 全可
  判读面一起、本批零挂账面 ③前半 OCR 塌缩单列值两型同值采信）。

- feat(seeds): **批R34 防水族批6 GB/T 23457 双版（预铺防水卷材）种子五件**——
  inspection_standards 101→**103**（GB/T 23457-2017 sort 153 先于 -2025 sort
  154，人裁③两版都导）/ inspection_object_standards 199→**201**（JUDGMENT ×2：
  防水卷材 × 23457 双版，人裁①零树变更）/ inspection_parameters 688→**700**
  （新码 IP-0719~0730 wp 域 12 参：最大拉力时伸长率/膜断裂伸长率/撕裂力/拉断
  永久变形/拉伸时现象/抗窜水性/与后浇混凝土剥离强度/粘结后浸水剥离/防粘部位
  剥离/背胶铝板剥离/热空气老化拉力保持率/抗穿刺强度，sort_order=码号）/
  inspection_object_parameters 1008→**1022**（卷材 junction 44→58：12 立码
  - IP-0035/IP-0027 复用补绑）/ inspection_technical_requirements 983→**1110**
    （127 行：2025 表2 面×73 + 2017 表2 面×54，真源=rules 仓 tech-req:extract
    双 manifest，详见 rules CHANGELOG 批R34批6 段）。人裁四答在案（①卷材对象
    零树变更 ②表2 全可判读面一起 ③两版都导 ④塌缩行互证判读+不可判挂账）；
    2017 浸水后剥离行数翻案 53→54（值行实印三值，语料实印>设计算术）。挂账等
    原版 PDF（禁本机扫盘）：2025 抗穿刺四值/渗油/尺寸冲突/吸水率/拉力 PE·TPO
    列+表1 厚度面；2017 钉杆撕裂/渗油/尺寸/保持率×2。

- feat(seeds): **批R34 防水族批5 GB/T 23445-2009（聚合物水泥防水涂料）种子五件**——
  inspection_standards 100→**101**（GB/T 23445-2009 聚合物水泥防水涂料
  sort_order=152）/ inspection_object_standards 198→**199**（JUDGMENT ×1：
  防水涂料 × 23445，人裁①零树变更）/ inspection_parameters 687→**688**
  （新码 IP-0718 浸水处理拉伸强度保持率 %，sort_order=718）/ inspection_
  object_parameters 1007→**1008**（P10 junction 45→46，QUALIFIED）/
  inspection_technical_requirements 940→**983**（43 行：表1 全可判读面——
  固含3+拉伸3+热保3+碱保3+浸保3+伸长率四组12+低温柔性1+不透水1+抗渗2+
  粘结强度四组12，eq 定性行显式 valueType:string，真源=rules 仓
  tech-req:extract manifest，详见 rules CHANGELOG 批R34批5 段）。
  人裁四答在案（2026-11-28 全推荐项：对象映射零树变更/表1 全可判读面一起
  表2+自闭性不导/不透水·抗渗采信 8.1.1 互证判读/紫外线两行挂账等原版
  PDF）。含一轮值修正：builder 组循环硬编码 min 致 12 行Ⅱ/Ⅲ型吃Ⅰ型值
  （CROSS_SOURCE_MISMATCH 机械门拦下修正候选→删错行→补写闭环，指纹
  入册）。验证链：extract 43/43 HIGH 零旗标 → import 全收 linkAdd=0
  → rules seeds 683/683 → nextjs 25/25 → seed:db --reset + seed:check
  clean → DB 探针 43 行逐值 ALL GREEN → 三门 exit 0。同步清单：rules
  （manifest/引擎词表修复/护栏+随批改钉六钉+CHANGELOG）；nextjs（counts
  快照字节拷贝+cement-176 688+CHANGELOG）；suite（HISTORY 批R34 段补
  批5+gitlink）。

- feat(seeds): **批R34 防水族批4 GB/T 19250-2013（聚氨酯防水涂料）种子五件**——
  inspection_standards 99→**100**（GB/T 19250-2013 聚氨酯防水涂料
  sort_order=151）/ inspection_object_standards 197→**198**（JUDGMENT ×1：
  防水涂料 × 19250，人裁①零树变更）/ inspection_parameters 675→**687**
  （新码 IP-0706 实干时间 h、IP-0707 流平性、IP-0708 加热伸缩率 %、IP-0709
  酸处理拉伸强度保持率 %、IP-0710 挥发性有机化合物（VOC）含量 g/L、IP-0711
  甲苯+乙苯+二甲苯含量 g/kg、IP-0712 苯酚 mg/kg、IP-0713 蒽 mg/kg、IP-0714
  萘 mg/kg、IP-0715 可溶性重金属 mg/kg、IP-0716 耐冲击性 kg·m、IP-0717 接缝
  动态变形能力，表行名原文命名）/ inspection_object_parameters 985→**1007**
  （P10 junction +22：REBIND 15+NEW 12，skip 5 已绑 → 涂料 23→45，QUALIFIED）/
  inspection_technical_requirements 882→**940**（58 行：表1 基本性能 19+处理轴
  四组 20+燃烧性能 1+表2 可选性能 3+表3 有害物质限量 15，A类/B类→grade 轴，
  真源=rules 仓 tech-req:extract manifest，详见 rules CHANGELOG 批R34批4 段）。
  手写种子面 append-only（`_work/r34b4-seed-faces.py`，幂等跑两遍验证）；人裁
  四答在案（对象映射零树变更/表1+2+3 一起/三值塌缩行判读全导/A/B类 grade 轴）；
  挂账：硬度行/游离 TDI 值缺失/「无裂纹及变形」×2 三义歧/拉伸强度Ⅱ型 2.00 疑位
  等原版 PDF。验证链：rules seeds 636/636 → seed:db --reset + seed:check clean
  → DB 探针 58 行逐值全对 → 三门 exit 0。同步清单：rules（manifest/护栏
  +随批改钉六钉+CHANGELOG）；nextjs（counts 快照字节拷贝+cement-176 687
  +CHANGELOG）；suite（HISTORY 批R34 段补批4+gitlink）。

- feat(seeds): **批R34 防水族批3 GB 18445-2012（水泥基渗透结晶型防水材料）种子五件**——
  inspection_standards 98→**99**（GB 18445-2012 sort_order=150）/ inspection_
  object_standards 195→**197**（JUDGMENT ×2：涂料 × 18445 + 密封材料「其他」兜底
  × 18445，2026-11-28 人裁①零树变更）/ inspection_parameters 668→**675**
  （新码 IP-0699 湿基面粘结强度 MPa、IP-0700 抗渗压力比 %、IP-0701 第二次抗渗
  压力 MPa、IP-0702 第二次抗渗压力比 %、IP-0703 施工性、IP-0704 7d 抗压强度比 %、
  IP-0705 28d 抗压强度比 %，表行名原文命名；IP-0704/0705 两码制=2026-11-15 龄期
  规则，IP-0209 age-neutral 留用）/ inspection_object_parameters 966→**985**
  （P10 junction +19：涂料 14→23（在册补绑 5+新码 4）+ 密封材料 34→44（在册补绑
  6+新码 4），QUALIFIED，source_page=5/6）/ inspection_technical_requirements
  859→**882**（23 行：表1 涂料 13 + 表2 防水剂 10，真源=rules 仓 tech-req:extract
  双 manifest，详见 rules CHANGELOG 批R34批3 段）。手写种子面 append-only
  （`_work/r34b3-seed-faces.py`，幂等 skip）；人裁四答在案（对象映射/表1+表2
  一起/实测值×7 不导+「—」不考核/五码全立）；挂账：表1 细度值缺失/表2 细度·
  减水率「—」/终凝差缺失/总碱量+实测值×7 等原版 PDF。验证链：rules seeds
  575/575 → seed:db --reset + seed:check clean → DB 探针 23 行逐值全对 →
  三门 exit 0。同步清单：rules（manifest/护栏+随批改钉五钉+CHANGELOG）；
  nextjs（counts 快照字节拷贝+cement-176 675+CHANGELOG）；suite（HISTORY
  批R34 段补批3+gitlink）。

- feat(seeds): **批R34 防水族批2 GB 18173.1-2012（高分子防水材料 第1部分：片材）种子五件**——
  inspection_standards 97→**98**（GB 18173.1-2012 sort_order=149）/ inspection_
  object_standards 194→**195**（OBJ-SP01-P10-防水卷材 × GB 18173.1-2012
  JUDGMENT，片材绑卷材 2026-11-28 人裁①）/ inspection_parameters 659→**668**
  （新码 IP-0690 复合强度 MPa、IP-0691 热空气老化拉伸强度保持率 %、IP-0692 热空气
  老化拉断伸长率保持率 %、IP-0693 耐碱拉伸强度保持率 %、IP-0694 耐碱拉断伸长率
  保持率 %、IP-0695 臭氧老化、IP-0696 人工气候老化拉伸强度保持率 %、IP-0697 人工
  气候老化拉断伸长率保持率 %、IP-0698 持粘性 min，表行名原文命名）/ inspection_
  object_parameters 953→**966**（P10 ×13 junction：新码 9 + 在册补绑 4
  IP-0034/0041/0042/0043，QUALIFIED，source_page=8/9）/ inspection_technical_
  requirements 791→**859**（68 行：表5 复合片 60 + 表6 自粘层 8，真源=rules 仓
  tech-req:extract manifest 68 rows，详见 rules CHANGELOG 批R34批2 段）。手写
  种子面四件套 append-only（`_work/r34b2-seed-faces.py`，幂等 skip）；人裁三答
  在案（对象映射/表5+表6 一起/「—」格按不考核采信）；表4 塌缩/表7 推读/表8 半缺/
  规格允差破损 四面 excluded 挂账等原版 PDF（批R26 先例）。验证链：rules seeds 组
  546/546 + nextjs 25/25 → seed:db --reset + seed:check clean → DB 探针 68 行
  逐值全对 → 三门 exit 0。同步清单：rules（manifest/护栏+随批改钉四钉+CHANGELOG）；
  nextjs（counts 快照字节拷贝+cement-176 668+CHANGELOG）；suite（HISTORY 批R34
  段补批2+gitlink）。

- feat(seeds): **批R34 防水族批1 GB 12952-2011（聚氯乙烯防水卷材）种子五件**——
  inspection_standards 96→**97**（GB 12952-2011 sort_order=148）/ inspection_
  object_standards 193→**194**（OBJ-SP01-P10-防水卷材 × GB 12952-2011
  JUDGMENT）/ inspection_parameters 655→**659**（新码 IP-0686 抗冲击性能 kg·m、
  IP-0687 抗静态荷载 kg、IP-0688 中间胎基上面树脂层厚度 mm、IP-0689 抗风揭能力
  kPa，表2 行名原文命名）/ inspection_object_parameters 949→**953**（P10 ×4
  junction，QUALIFIED，source_page=5）/ inspection_technical_requirements
  782→**791**（9 行，真源=rules 仓 tech-req:extract 引擎首航：manifest 7 +
  hooks 2，详见 rules CHANGELOG 批R34 段）。手写种子面四件套 append-only
  （`_work/r34-seed-faces.py`，幂等 skip）；LF 归一（python write_text CRLF
  污染指纹）。验证链：shared seeds 组全绿 → 三门 exit 0。同步清单：rules
  （R34 manifest/hooks/护栏+随批改钉+CHANGELOG）；nextjs（counts 快照字节
  拷贝+cement-176 字典 659+CHANGELOG）；suite（HISTORY 批R34 段+gitlink）。

- feat(seeds): **批R33 calc 回补批·桶A 16 行（B1 审计收官前半；人批四裁）**——
  inspection_calculation_methods 102→**118**：GB 1499.2-2024 ×6（P2 钢筋：重量
  偏差/碳当量/相对肋面积/维氏硬度差/内径/肋间距）+ GB/T 51003-2014 ×8（P7 掺合料：
  筛余×2/需水比 225 基准/亚甲蓝/含水率/碱含量 1.785 系数/碱硅比/铵值）+
  GB/T 1596-2017 ×1（需水比 125 基准，与 51003 双行并存=IP-0004 先例）+
  GB/T 18242-2025 ×1（P10 涂层厚度 avg 三试件）。姿态=手写种子+护栏（批R31 先例）；
  formula 行 14 行带 resultNonNegative、差值 2 行人批豁免（NEGATIVE_FLAG_EXEMPT）。
  随批：tests/seeds/calc-method-keys.test.ts 绝对计数 102→118。验证链：shared
  种子组全绿 → 三门 exit 0。同步清单：rules（R33 护栏+随批改钉+CHANGELOG）；
  nextjs（引擎 avg+counts 快照+CHANGELOG）；suite（HISTORY 批R33 段+gitlink）。

- feat(seeds): **批R32 JGJ 107-2016 表3.0.7 Agt/高应力/大变形导面批（批R26 翻案
  三面；人批两答：表3.0.7 导面 + spec 维度堆叠全导）**——inspection_technical_
  requirements +11（OBJ-SP01-P2：Agt IP-0151×3 Ⅰ/Ⅱ ≥6.0%、Ⅲ ≥3.0%；高应力
  IP-0154×3 全等级 ≤0.3mm；大变形 IP-0154×5 u₄ 0.3/0.3/0.6 + u₈ 0.6/0.6，Ⅲ 级
  无 u₈ 行；spec 维承载加载制度轴与批R26 d 档轴并存，用户明批）。值面真源=原版
  PDF（rules `_work/r32-jgj107-2016.pdf` 印刷页5 视读快照）+语料碎片互证三重验证。
  tech_req 总面 771→**782**（JGJ 107-2016 6→**17**）。验证链：rules seeds 459/459
  → seed:db --reset 双库 + seed:check clean → DB 探针双库 17 行逐值全对 → 三门
  exit 0。同步清单：rules（护栏 R32 生成件 + rebar 钉改 + counts 快照 + CHANGELOG）；
  nextjs（counts 快照同步 + CHANGELOG）；suite（HISTORY 批R32 段 + 账 24/62/82 +
  gitlink）。

- feat(seeds): **批R31b JG/T 494-2016 检测依据面 10 参数卡面补卡（批R31 裁③挂账
  收口；人批两答：10 张全补 + IP-0179 本卡直采两密度）**——inspection_param_interfaces
  +10（sand-fines/clay-lump/soundness/apparent-density/bulk-density/void-ratio/
  sulfate/light-matter/shell/mica 卡 v1，F3 形状=单 table + computed total，采集
  列=公式键集，sea-sand-chloride R31 先例；IP-0179 两输入=堆积/表观密度直采，人批
  裁②）；inspection_param_interface_links +10（RN-103-1 作用域）。44→**54** 卡、
  158→**168** link。**Ruling（裁④翻案，已记录）**：default link 保留不摘——现行
  resolver scoped-priority 三层（std→report→generic，ADR-0056）下专属 link 恒优先
  （F2 pool[0] 遮蔽机理已不存在），摘除=批R22「报告参数面兜底缺口」回归
  （RN-103-2/3/4/5/108-1 五报告失去 default 卡）；落盘前 coverage 护栏 25 命中
  全红目击后裁定。护栏随批：rules sand-494-card-batch 五用例（新）+
  sand-14684-interface-links 12 单值钉面翻 8 参数双条 + report-name-interface-
  coverage 恢复绿。验证链：三仓测试全绿 → seed:db --reset 双库 + seed:check clean
  → DB 探针 10 卡/10 link/8 参数双条全对 → live evaluate 12/12 → 三门 exit 0。
  同步清单：rules（护栏 + CHANGELOG）、suite（HISTORY 批R31b 段）。

- feat(seeds): **批R31 JG/T 494-2016 检测依据面引用展开（账 96 收口批，人批
  四答①②③④）**——inspection_calculation_methods +12 行（90→**102**，十二参数
  formula 落 `testing_standard_code="JG/T 494-2016"` 名下，runtime selectCalcMethod
  字面匹配命中；公式真源=GB/T 14684-2011 注日期冻结）；十二式含三处 OCR 缺体修补
  （贝壳式(11)/表观密度式(15)/空隙率式(17)，人批「修补落行+remark 记依据」）+
  坚固性 max(四粒级) 翻向（7.13.1.4.3 判定=max，式(13) 报告面进 remark）+
  堆积密度 g/L≡kg/m³ 单位裁定（2022 现行式(18) 同形）；全行带
  `{"resultNonNegative":true}` 旗标（非负不变式 calc-method-non-negative 兜）。
  inspection_param_interfaces +1（sea-sand-chloride 卡 v1：式(1) computed 五采集
  键 n/aVolume/bVolume/volumeRatio/g0）；inspection_param_interface_links +1
  （IP-0004→sea-sand-chloride @ RN-103-1，IP-0577 双 link 先例）。护栏随批：
  shared calc-method-keys.test.ts 90→102（红先目击）；rules R31-494-ref-expansion
  五用例 + calc-method-formula/snapshot/flat-card 钉面 + nextjs 引擎镜像 max。
  验证链：seed:db --reset 双库 + seed:check clean → DB 探针 12 行全对 → live
  evaluate 探针 12/12 → 双门 exit 0。同步清单：rules（引擎 max + 护栏 + CHANGELOG）、
  nextjs（引擎镜像 + 钉面）、suite（HISTORY + 双 gitlink）。

- feat(seeds): **批R30 GB/T 51003-2014 遗留小项三项清偿（R28 挂账续；清单方式
  首次增量批实跑）**——tech-req +10（表4.1.7 沸石粉 8 + 表4.1.4 亚甲蓝值 1 +
  表4.1.5 碱度系数 1）：①沸石粉 4 参数×Ⅰ级/Ⅱ级 8 行（IP-0684 28天活性指数
  ≥75/≥70、IP-0217 细度 sieve=「80μm方孔筛」≤4/≤10、IP-0219 需水量比 ≤125/
  ≤120、IP-0685 吸铵值 ≥130/≥100 mmol/100g）——级别名与列序归属全表用户口供
  定案（列1=Ⅰ级；需水量比 Ⅰ≤125/Ⅱ≤120 原表如此非 OCR 换位，R28 期「严值
  在前矛盾」推定随口供撤）；「扎筛」=方孔筛归一（口供+3183 IP-0217 sieve 先例）。
  ②IP-0442×石灰石粉 ≤1.4 unit=g/kg（附录 E.0.5「亚甲蓝值（g/kg）」语料单证，
  R28「全库无单位实证」挂账收口）。③IP-0682×钢渣粉 ≥1.8 unit 空（真无量纲
  比值，表4.1.5 注+条文说明双证；rules 侧比值豁免白名单扩 IP-0682 人批）。
  params +1（IP-0685 吸铵值 unit mmol/100g，654→655 批前手补）+ junction +1
  （P7×IP-0685，948→949）。counts 771/655/949。同步清单：rules（清单管线
  existingRowsOk 增量批+护栏生成器批子面+两钉面随批改+白名单扩+CHANGELOG，
  同批）/ suite（HISTORY 批R30 段 + gitlink）。

- feat(seeds): **批R29 GB 8076-2008《混凝土外加剂》表2 匀质性指标 tech-req 导面
  （挂账 90 半收口；表1 主限值矩阵人裁「语料补给重跑」挂账续）**——tech-req +8
  （8×27=+216 行自洽）：IP-0004 氯离子/IP-0544 总碱量/IP-0563 含固量/IP-0156
  含水率/IP-0074 密度/IP-0217 细度/IP-0562 pH值/IP-0215 硫酸钠 × OBJ-SP01-P6，
  全部 value_type string + comparison eq + target 生产厂控制值相对段/范围语
  （人工判面，1499.2/55030 文本 eq 先例族）。junction +5（P6×IP-0563/0156/0074/
  0217/0562 手补，943→948）。表1 整面不导（13 列矩阵 OCR 列错散重超可证边界，
  excluded 留痕挂账待人侧语料重入库）。OCR 归一：生产广→厂/士、土→±，依据入
  normalize/remark。护栏 R29-8076-techreq.test.ts 11/11（rules 仓）先红 9 目击
  后绿；counts 761/654/948。同步清单：rules（护栏+counts+rebar surface 钉数+
  CHANGELOG，同批）/ suite（HISTORY 批R29 段 + gitlink）。

- feat(seeds): **批R28 GB/T 51003-2014《矿物掺合料应用技术规范》掺合料族
  表4.1.1~4.1.8 八表 tech-req 导面（挂账 91 收口，2026-11-27 人批「8 表全导」）**——
  tech-req +61（61×27=+1647 行自洽）：粉煤灰（IP-0403 F/C 类 2 行）+ 粒化高炉
  矿渣粉/硅灰/石灰石粉/钢渣粉/磷渣粉/沸石粉/复合矿物掺合料七品种 ×
  OBJ-SP01-P7 × 21 参数码（17 复用 + 新码 IP-0681~0684）。**品种进 spec 维**
  （limitKey 八键无品种维，同 std 多品种跨表同参数互吞，品种名逐表注入——
  IP-0403 F/C 类先例族）；表值归一（密度 g/cm² OCR 残迹/需水量比 <125→≤125/
  玻璃体含量 ≥8()→≥80 等）逐行 remark 记归一依据。params +4（IP-0681 碳酸钙
  含量/IP-0682 碱度系数/IP-0683 7 天活性指数/IP-0684 28 天活性指数，650→654，
  批前手补）；junction +12（P7×IP-0007/0074/0442/0552/0553/0567/0621/0630/
  0681/0682/0683/0684，931→943，对象绑定独立于限值行）。P7×51003 JUDGMENT
  link 已在位零补链（judgment-link-snapshot 零改动）。撤行挂账续：IP-0442
  亚甲蓝值（numeric 空单位，单位语料未证禁补）+IP-0682 碱度系数限值行（真
  比值但豁免白名单硬编码扩须人批）——junction 绑定保留。护栏
  R28-51003-techreq.test.ts 64/64（rules 仓）先红 62 目击后绿；counts
  753/654/943。同步清单：rules（护栏+counts+rebar surface 钉数+CHANGELOG，
  同批）/ suite（HISTORY 批R28 段 + gitlink）。

- feat(seeds): **批R27 GB 55030-2022 表4.2.3 明挖法防水混凝土最低抗渗等级
  tech-req 导面（挂账 93 收口，2026-11-27 人批「导一行族」）**——tech-req +9
  （IP-0190 抗渗性能 ×OBJ-SP01-P5 ×一级/二级/三级 ×市政工程现浇混凝土结构/
  建筑工程现浇混凝土结构/装配式衬砌，P8/P8/P10 | P6/P8/P10 | P6/P6/P8，
  clause 表4.2.3 source_page 20；value_type string + comparison eq + target P
  级——「最低抗渗等级 P8」等级值本身为要求，GB 1499.2「D=5d」文本 eq 先例族；
  禁 P→MPa 换算建模，本标原文无 MPa 值）。同格多列值拆行共享行锚（三行锚
  全语料 grep=1），列归属由列头原读「市政|建筑|装配式」进 remark；
  「实测须不低于表中 P 级，GB/T 50082 逐级加压法判定」逐行记 remark。
  表4.2.4 设防措施/表4.3.1 防水做法两类矩阵面维持批R21 定性不导。
  junction +1（OBJ-SP01-P5×IP-0190，50082 P 级 grade 键先例，历史缺挂随批补）
  - JUDGMENT link +1（OBJ-SP01-P5×GB 55030-2022，判读链随批补）= 行数自洽
    +243（9×27）。护栏 R27-55030-techreq.test.ts 12/12（rules 仓）先红后绿；
    judgment-link-snapshot 锚 102→103 对 + total 192→193；counts 683→692/
    930→931。同步清单：rules（护栏+锚面+counts+两 surface 钉数+CHANGELOG，
    同批）/ suite（HISTORY 批R27 段 + gitlink）。

- feat(seeds): **批R26 JGJ 107-2016 钢筋机械连接 tech-req 导面（批2 清单方式
  现役首例 live 实跑）**——tech-req +6（IP-0154 残余变形 ×OBJ-SP01-P2 ×
  Ⅰ/Ⅱ/Ⅲ级 × d≤32/d>32，表3.0.7：≤0.10/0.14/0.14 | 0.14/0.16/0.16 mm，
  source_page 13）。OCR 表头粘连「IⅡ级|HI 级」按等级单调性（Ⅰ 最严）解码列序，
  Ⅲ 列独立串自证与 Ⅱ 同值；锚唯一性借管道符绕表格行/注脚回显互重；
  normalize「OCR 缺符归一 ≤」前 5 行（Ⅲ d>32 行原文显式 u)≤0.16 免）。Agt/
  高应力/大变形/表3.0.5 四面定性不导（挂账 62/RA-107-1 续）。清单方式全程：
  tech-req:extract→guard 生成→--write；护栏 R26-107-techreq.test.ts 9/9（rules
  仓），counts 677→683。
  同步清单：rules（管线修复+护栏+counts+CHANGELOG，同批）/ suite（HISTORY+gitlink）。

- feat(seeds): **批R25 JG/T 494-2016 净化海砂 tech-req 导面（挂账 89 收口）**——
  tech-req +34（IP-0577 级配区间行 18 + 5.1 prose Ⅱ类 4.75mm≤0 + 表2 含泥量
  Ⅰ/Ⅱ+泥块Ⅰ + 表3 有机物 eq「合格」/云母 Ⅰ/Ⅱ/轻物质/硫化物/氯化物 Ⅰ/Ⅱ/
  贝壳 + 表4 质量损失 + 表5 表观密度/松散堆积密度/空隙率 grade=""）；字典 +1
  （IP-0680 云母含量，人裁⑤立码）+ P3-细骨料 junction +1。五项人裁：域=骨料
  族 concrete（复用 OBJ-SP01-P3-细骨料链）/表1 随批展开/表5 纳入/泥块只导
  Ⅰ类（Ⅱ类列 OCR 缺失禁按记忆补——单值行纪律首例，轻物质/硫化物/贝壳/
  质量损失同判）/云母立码。锚三证+表值归一纪律全程（<→≤ 五行、缺符→≤ 两行、
  千位空格、kg/m²→kg/m³）；表1 列序 2区|筛孔|1区|3区 实证；表3 列序 Ⅰ|Ⅱ
  （云母/氯化物严值在前互证）。dry-run→--write 零拒收零旗标；机械自洽核对全绿
  免人看；护栏 r25-494-techreq.test.ts 6 用例先红后绿；counts 643→677/649→650
  重生成；seed:db --reset 双库（lab_dev+lab_test）+ seed:check clean + DB 探针
  全对；nextjs+shared 双门 exit 0。
  同步清单：nextjs（护栏+counts+CHANGELOG，同批）/ suite（HISTORY+gitlink）。

- fix(seeds): **批R24 全表面参数界面缺口 81 参数挂全局 default link（2026-11-26
  用户三报「还有很多报告参数界面缺少，请补充」；消费仓 nextjs 同批回放）**——
  缺口调研（预览归并口径逐 (rn,param) 对判定）：260 引用对中 111 对不可解析、
  涉 81 参数（79 个完全无 link + IP-0577/IP-0226 仅有他报告 scoped link）。
  修复同批R22/R22b 形状零新卡：81 参数→全局 default link（scoped 解析优先级
  高，兜底不串卡），links 76→157，全表面 260/260 可解析。IP-0577 石子专用
  筛孔级配卡（14685 筛孔矩阵按公称粒级分档）=新卡设计人批面，挂账另批——
  现走 default 保录入可用。生成器幂等
  （`_work/import-batch24-links.py`，nextjs 仓；clean 只清全局行防误清 scoped）；
  DB 探针 157/260-260/81×default 全过（`_work/probe-batch24.py`）。
  同步：nextjs（全表面护栏+连带测试三处修+徽标 UI 见其 CHANGELOG）。
- fix(seeds): **批R22b 建设用砂报告参数面 4 参数 + JGJ 52 junction 1 参数挂卡
  （2026-11-26 用户二报「余 4 参数未配置参数界面」；消费仓 nextjs 同批回放）**——
  根因=报告名称预览取数走 report_name_parameters（≠ junction），批R22 只修了
  14684 junction 面，RN-103-1 的 15 参数引用中 IP-0173 压碎值指标 / IP-0174
  针片状颗粒含量 / IP-0442 亚甲蓝值 / IP-0561 石粉含量 无 link；IP-0176 碱活性
  为 JGJ 52-2006 junction 同类缺口（预览不显），随批补齐。修复同形状零新卡：
  5 参数→全局 default link，links 71→76。生成器幂等
  （`_work/import-batch22b-links.py`，nextjs 仓）；DB 探针 76/15-15/17-17
  全过（`_work/probe-batch22b.py`）。同步：nextjs（守卫扩面 + 红窗重取真断言红）。

- fix(seeds): **批R22 建设用砂 13 参数挂卡 link（2026-11-26 用户报告 RN-103-1 13 参数缺参数界面；消费仓 lab-management-system-nextjs 同批回放）**——GB/T 14684-2022 junction 13 参数与 param_interface_links 完全脱节；修复走 2026-11-20 收敛批设计**零新卡**：12 单值参数→全局 default link + IP-0170 颗粒级配→复用现役 particle-gradation 卡（RN-103-1 作用域，IP-0577 同款），links 58→71。生成器幂等 append（`_work/import-batch22-links.py`，nextjs 仓），junction 护栏 `tests/seeds/sand-14684-interface-links.test.ts`（nextjs 仓）。

- chore(seeds): **批R19 废止标准种子退役（2026-11-26 人裁指令：语料缺口 16 部中 8 部
  用户补给「重新导入」，其余 8 部废止「删除种子」）**——废止集 = DB33/T 1095-2013 /
  GB/T 531.1-2008 / GBJ 82-85 / JC 943-2004 / JC/T 2428-2017 / JC/T 690-2008 /
  Q/ZTG 001-2025 / T/ZBTA 02-2024，七表级联删除：inspection_standards 104→96、
  inspection_object_standards 200→192（8 挂链行，含 GBJ 82-85@P5 TESTING 翻转链）、
  inspection_standard_parameters 558→532（26 junction 行）、
  inspection_report_name_standards 92→90、sample_receipts 210→175（35 演示行，嵌套
  judgment_basis/testing_basis 深扫命中）、samples 210→175、test_records 150→120。
  tech-req 643 / calc 90 / 参数字典 649 不动（IP 码共享字典，junction 删行不动字典）。
  删除后审计：全种子面废止码残留 deep-scan=NONE + samples/test_records FK=NONE。
  补给 8 部 master 行幸存；JG/T 494-2016 实测语料未落库（Weaviate 双集合零命中）
  仍留缺口，其余 7 部语料实证在库（variants 单形）。
  同步：nextjs（护栏改钉 ×4 + 快照重生成 + lab_dev/lab_test 重浇见其 CHANGELOG）；
  contract-test 零改动（端点/DTO 零触碰）。

- feat(seeds): **批R16 tech-req 11 行（GB/T 13545 - 2014 烧结多孔砖 ×4 + GB/T 26538-2011
  烧结保温砖 ×7；范围人裁 2026-11-26「11 行全导」）**——强度 9 行（IP-0055，
  grade=MU 键，comparison=≥ 平均值列，remark 携 fk/fmin 列挂账证据）+ 吸水率 2 行
  （IP-0059，spec=原料分类维 `NB,YB,MB` / `FB,YNB,QGB`，行2 原文 `<24.0` 归一 `≤`
  - remark 记依据）。tech-req 632→643；在册码 spaced 形 `GB/T 13545 - 2014`
    （inspection_standards 真源）。管线：nextjs 抽取端锚审计（表5 行锚含 markdown
    管道符 det 框重建形）→ 机械门 dry-run 11 accepted / 0 rejected → `--write`。
    同步：nextjs（护栏改钉随批 + lab_test 违纪律浇库清零见其 CHANGELOG）；
    contract-test 零改动（端点/DTO 零触碰）。

- feat(seeds): **碱含量直录批（2026-11-26 人批指令：用户报「碱含量调整：不使用
  formula 串=IP-0627 + 0.658 * IP-0626；不使用新增 IP-0627 与 IP-0626 的方式，
  而是直接在当前碱含量进行输入」）**——IP-0007 calc 行（OBJ-SP01-P1×
  GB/T 176-2025）formula 翻卡局部采集键直录型
  `r2 * 100 / (m30 * 1000000) * 100 + 0.658 * r1 * 100 / (m30 * 1000000) * 100`
  （式(42)/(43)/(44)，ρ1/ρ2=工作曲线 K₂O/Na₂O 浓度 μg/mL、m30=试料质量 g；
  remark 保 6.14.3 锚文，批F2 句退役换直录批句）；cement-chem-alkali 卡
  v2→v3 真实换版（req→r2→m30→r1 三 input 列→computed formula 列，
  computed.from=[r2,m30,r1]=formulaIdents 序）。**不触碰面（git 考古实证）**：
  IP-0626/0627 为批CE5/CE8 人批语料面原住参数（parameters/junction/std-bind/
  calc manual/CE5 CE8 锚全不动），junction 929 / std-bind 558 / params 649 /
  calc 90 行计数零变；calc-method-non-negative conditions 字符串形保。
  同步：nextjs（护栏改钉 + 测试钉随批，见其 CHANGELOG）；rules/CT/react/vue
  零改动（rules 无 IP-0007 钉、模板 param: 源串零触碰）。挂账候选：IP-0636
  膨胀剂碱含量同构直录翻型（`IP-0635 + 0.658 * IP-0634`，用户未点名禁顺手做）。

- feat(seeds): **MgO 氧化镁三参数三卡批（2026-11-25 人批「② 三参数三卡」：
  用户报「氧化镁含量界面与计算方法不匹配」——default 直录卡无计算）**——
  GB/T 176-2025 三法拆三参数：IP-0006 改名「氧化镁含量（EDTA差减法）」保
  alias「氧化镁含量」+ calc 翻型 formula `T_MgO * ((V37 - V037) - (V38 - V038))
  - 10 / (m23 * 1000) * 100`（式61，conditions `{"resultNonNegative":true}`字符串形）；新立 IP-0678「氧化镁含量（原子吸收基准法）」formula`c5 * 100 * n2 / (m27 * 1000000) * 100`（式39）/ IP-0679「氧化镁含量（锰
校正EDTA差减法）」formula 同 IP-0006 ` - 0.57 * wMnO`（式62）。镜像面全批
    +2 立码：standard_parameters 552→558 / object_parameters 923→929 /
    report_name_parameters 256→260 / technical_requirements 612→632（IP-0006
    十行 ×2 镜像，remark 记同限值镜像依据）；calculation_methods 88→90；
    param_interfaces 40→43（cement-chem-mgo-edta/aas/mn 三卡 v2 形，fcao
    蓝本：req(req_select)→input 列→computed formula 列，中间量卡字段键
    MgO-* 十键不入字典）；param_interface_links 56→58（IP-0006 default 重指
    mgo-edta，同批 F2 五参数先例）。护栏 calc-method-keys 88→90。seed:db
    --reset 重浇（link 翻型键变，upsert 不删旧行）+ seed:check clean + DB 探针
    七表全中。
    同步清单：nextjs（解析器多参回退 + 模板源串多参形，同批）；rules 零改动
    （formula 行既有引擎覆盖）；CT 零改动（formula 行行为既有 pin 覆盖）。

- feat(seeds): **calc_methods manual 直录四行（2026-11-25 人裁 A 批：直录参数
  判定缺口——用户报「输入46，单项评定没有反应」）**——IP-0550 初凝（GB/T
  1346-2024 10.3 条）/IP-0551 终凝（10.4 条）/IP-0552 安定性（第 11 条沸煮法）/
  IP-0549 45μm 负压筛析（GB/T 1345-2026）四行 manual（algorithm_type=manual，
  formula/conditions/rounding_rule 全 null，remark 记条款锚）→ 84→88。
  消费面同批：rules evaluate/records replay manual 分支 + nextjs 直录卡判定。
  seed:db 重浇 + seed:check（漂移=在册 5+3 基线未动）+ DB 探针 4 行确认
  （calc 总数 86）。护栏 tests/seeds/calc-method-keys.test.ts 行数 84→88。

- fix(seeds): **水泥试样补品种 model=P·O（2026-11-25 人裁 B+C 组合的 C 侧；
  三氧化硫「技术要求 — 但评定不合格」事故收口）**——GB 175-2023 下三氧化硫
  （IP-0008）等参数参照行按水泥品种门控（model=P·I~~P·S·B），水泥试样
  SAMPLE-FM-0001~~0007 model 为空 ⇒ 配合 rules 严格样品过滤（B 侧，同批
  d320875）后这些卡「—⇒——」不评定；种子补 `P·O`（GB 175 品种代号精确形，
  非「P·O 42.5」——tech_req 门控值无等级后缀）让过滤按设计工作。7 行同批
  改齐，seed:db 重浇 + DB 核对落地（含 sso 镜像 14 行）。live 验收：重开
  三氧化硫卡 `≤ 3.5000 %（P·O）` + 不合格（34.3>3.5 真值）。seed:check 余
  5+3 陈旧行为 CT/live 探针测试残留（库有种子无，本批之前已在），未 --reset
  （保用户实测存档行）。
  同步清单：rules（passesSampleFilter 严格化，同批 d320875）/ CT 零改动 /
  nextjs 零改动（种子经 seed:db 重浇消费，无代码面）。

- feat(tsp): **calc/evaluate 双标准解耦（2026-11-25 人裁，氯离子公式卡
  「检测结果 -」事故收口）**——`CalcEvaluateRequest` 拆双标准键：
  `judgmentStandardCode`（判定依据，tech_req.judgment_standard_code 选行键）
  **必填**，缺省 rules 400 VALIDATION_ERROR；`testingStandardCode`（检测依据，
  calc_methods.testing_standard_code 选行键）改**可选**，空时服务端按参数
  兜底选行（obj 升序首个）。业务依据：判定依据≠检测依据——限值挂产品标准
  （GB 175-2023 等）名下，方法标准（GB/T 176-2025 等）名下通常零限值行，
  旧 wire 把两者硬绑一键是公式卡判定面塌缩的层 2 根因。emit openapi 已重出
  （required 含 judgmentStandardCode）。
  同步清单：rules（evaluate/records 双键改形+接样单 judgment_basis join）/
  nextjs（builder+hook+renderer+DataEntryPage 装配）/ contract-test
  （请求体补键 + judgment 缺省 400 pin + 检测依据缺省参数兜底 pin）同批回放。

- feat(seeds): **批R15 GB 13788-2024 tech-req 面导入 31 行（挂账 33 RA-13788-1 收口，
  2026-11-25）**——① tech-req +31：IP-0086/0087/0559 各 5（HIGH）+
  IP-0150/0151 各 5（MED 列解码）+ IP-0100/0677 各 3（MED web 独证），grade
  五牌号 CRB550/600H/650/800/800H，clause=表2。表2 力学矩阵 OCR 列错位互吞
  （挂账 33）以 crb600h.com 表2 图片 + 3x 放大复核解码（语料五行交叉断言 +
  图片逐格 + 前言变更清单三重验证）；松弛 ≤8/8/5（1000h，0.7Rm）与反复弯曲
  ≥3/3/4（表头无量限词惯例归一，remark 明示）为语料零值面 web 独证人看闸。
  ② 字典 +1：IP-0677 反复弯曲次数（次）——**初立 IP-0648 撞批F3（2026-11-21）
  退役中间量码段 0648~0676（原义「空白滴定消耗体积」），人裁改号**；junction
  +2（OBJ-SP01-P2×IP-0100 QUALIFIED、P2×IP-0677 QUALIFIED，remark 记批R15 人批）。
  std-bind 零新增（20065 先例）；obj-std 零新增（13788 P2 挂链已在）。
  ③ 灌库后 DB 探针抓出 IP-0100 三行 comparison 方向错（基座 ≥ 未覆盖，家族
  245 条 ≤ 行先例全 ≤），种子修正 ≤ 并重浇。免批既裁：弯曲 180° D=3d 定性面
  不导挂账续记（安定性合格型先例）。
  同步清单：无（shared 单仓种子批，消费仓 seed 消费面随下次 gen-shared 自然刷新，
  tech-req 行只增不改既有行——nextjs 护栏已随批更新 647/923/612 三钉）。

- feat(tsp+schema+seeds): **calc/evaluate 业务查找式改形 + report_name_code 列退役
  （2026-11-24 人批，spec docs/superpowers/specs/2026-11-24-calc-evaluate-lookup-design.md）**——
  ① `CalcEvaluateRequest` 改形：`formula`/`techReq`/`resultNonNegative` 三请求键退役，
  改 `parameterCode`+`testingStandardCode`+`contexts`+可选 `sample`
  （CalcSampleContext brand/grade/spec/model，techReq 行属性过滤维度；`"model"`
  引号转义——tsp 保留字）。formula/守卫旗标/techReq 全服务端读（单一真源）。
  ② `CalculationMethod`/`Create`/`Update` 三 model 删 `reportNameCode`；drizzle
  0012（drop FK calc_rule_report_fk + drop column）；种子 84 行全行清键（2 行
  RN-102-2 绑定为纯归属注记死机制，零行为消费方）；新护栏
  tests/seeds/calc-method-keys.test.ts（84 行+键集不变式）。
  同步清单：rules（路由重写）/ nextjs（调用方改形+下拉退役）/ CT（断言重写）/
  springboot+aspnetcore（实体同步）/ react+vue（DTO 刷新）。
- feat(tsp+seeds): **calc 负值物理有效性守卫（2026-11-24 人批「② +① 执行」，spec
  docs/superpowers/specs/2026-11-24-calc-negative-guard-design.md）**——
  ① tsp 加宽两处：`CalcError.code` 枚举 += `NEGATIVE_RESULT`；`CalcEvaluateRequest`
  += `resultNonNegative?: boolean`（request-only，响应形状除枚举加宽外不变）。
  ② seeds 11 行 formula 行 conditions 翻面 `'{"resultNonNegative":true}'`
  （GB/T 176-2025 化学分析 10 + GB/T 1596-2017 汇总 1；旗标落既有 conditions
  text 列，零 schema/DTO 波纹）。**① eq 行销案**：68 条 eq 行全 string 型、无
  numeric 等值消费对象——弯曲 D=d 族/外观「合格」族=观察直映（弯卡观察列产
  verdict，eq 行只作试验条件描述），「判定恒空」对它们是正确语义；IP-0001 复合行
  遵 remark 钉的既有计划归 JC/T 600 迁移批（IP-0550/0551，挂账不顺手做）。本批
  不动判定内核语义、不动 eq 行种子。
  同步：rules（evaluate+records 守卫）/ nextjs（旗标下传+守卫测试）/ CT（负值
  断言）三仓同批段。
- fix(seeds): **氯离子限值回填两行（2026-11-23 人批，nextjs 三修复批配套）**——
  `inspection_technical_requirements.json` in-place 两行：GB 175-2023 / IP-0004
  （sort_order 4）max_value null→0.06 + expression「≤0.06」+ unit「%」；GB/T 14684-2022
  / IP-0004 Ⅰ类（sort_order 112）null→0.01 +「≤0.01」+「%」。欠账根因=legacy DDL
  integer 存不下小数置 null（V014 升 numeric 后新行直灌、旧两行未回填，行内 remark
  在案），回填后 remark 记人批依据。lab_dev 重浇验证：两行 Decimal 落库正确 +
  seed:check（7 处漂移均为 CT 仓 11-21/22 跑测 `ct-*` 残留行，先于本批，清理另批）。
  ⇒ nextjs 同批段（guardrail 四处随批 + req_select 标准号注记）。
- feat(tsp): **calc 段纯增（R2/REQ-2026-043，2026-11-22「两点处理」人批）**——
  `tsp/routes/calc.tsp` 新增：`POST /api/calc/evaluate`（CalcEvaluateRequest
  formula+contexts+techReq 可选 → CalcEvaluationResult strengths/mean/errors/
  verdict）+ `GET /api/calc/records/{recordId}`（只读复现链）+ CalcError 三码
  （FORMULA_PARSE_ERROR/CONTEXT_KEY_MISSING/DIVIDE_BY_ZERO）；function-tree.md F 行
  M06.F10 已落盘（第一次 --approve）；**I 行 I01/I02 待第二次 --approve 后同 commit**
  （回填批：shared commit → rules mirror --apply → rules calc 测试补锚）。openapi.yaml
  重新 emit 同批。消费面：rules 仓 calc 段（commit 1b8c5e6）+ CT calc.test.ts
  （2044f6c）已在消费侧就位。
- feat(seeds): **批F3——formula 卡采集字段化 + 中间量撤码（2026-11-21 用户裁定，F2 分叉 2-A 当日翻案）**——
  检测参数回归「标准规定的报告/评定量」：公式中间量不再以检测参数身份落字典，
  采集字段进 formula 卡本体。**种子写面五文件**：inspection_parameters.json −29
  （撤 IP-0648~0676，字典 675→646）；inspection_object_parameters.json −29
  （junction 950→921）；inspection_standard_parameters.json −29（176 档 52→23，
  std-bind 581→552）；inspection_calculation_methods.json 8 串 in-place 改字段键形
  （IP-0004/0008/0218/0385/0403/0623/0624/0628——中间量引用 IP-06xx→卡字段键
  V44/m50/T_FCaO 等，IP-0007/0636 引真实参数不动；回归锚数值逐位不变）；
  inspection_param_interfaces.json 10 卡 v1→v2，其中 8 卡在 computed 列前插采集
  输入列（field=label 语义取自计划映射表，label 带单位后缀「空白滴定消耗体积 (mL)」形，
  列序=formulaIdents keep-first 序）。nextjs 同批：formula 求值源双源合并
  （ident ∈ 卡输入列 field → 卡内 dirty 值优先 → 跨参数记录兜底，都缺 undefined
  禁兜 0）。验证：seeds 守卫 28 文件 205/205 绿；DB 探针 9/9（lab_dev/lab_test
  双库 reset 重灌）；双门 exit 0。⇒ nextjs 同批段。
  **同批用户验收**：氯离子卡三采集列上屏通过（2026-11-22）；追加人裁——formula 卡
  灰底盒去重（顶层 computed 已是表内 computed 列时不再重复显示，nextjs e28cf11，
  机械卡均值盒不受影响）；氯离子合成灰底行 1.77 vs 表格列 1.8 系两路显示取整口径差
  （格 toFixed(decimals??1) 缺省 1 位 vs 盒 round2），decimals 配置挂账候选。

- feat(seeds): **批F2——GB/T 176-2025 化学面 formula 翻型修正批（账 75 收口，2026-11-21 人裁三答）**——
  挂账 75 三答为界：分叉1-A 只公式化 DSL 10 行（曲线族 12 行维持 manual 禁顺手翻）/
  分叉2-A 码面路（采集值+配置面立 IP 码 29 个，junction/std-bind 随批）**【该分叉
  2026-11-21 同日翻案：F3 撤码回 F2 前值，见上批F3 段】**/分叉3-a
  烧失量只翻式(27) 基础面，式(30) 校正面挂账另批。**种子写面六文件**：
  inspection_calculation_methods.json 10 行 manual→formula in-place（只动
  algorithm_type/formula/remark 追加批注/updated_at——IP-0004 氯离子式(66)/
  IP-0008 三氧化硫式(31)/IP-0218 烧失量式(27)/IP-0385 不溶物式(32)/IP-0403
  游离钙主式=式(76) 乙二醇法（四代用法公式同构采集异构，formula 面承载主式）/
  IP-0623 铝式(37) 扣铁 0.639×IP-0622 跨 IP/IP-0624 钙式(38)/IP-0628 硫式(45)
  K2 体积比配置码入式/IP-0007 碱式(44) w(R2O)=w(Na2O)+0.658×w(K2O)（方向以
  remark 为准）/IP-0636 水溶碱式(53) 同形——跨 IP 算术两行零新采集值）；
  inspection_parameters.json +29（IP-0648~0676：25 采集+4 配置 0659/0662/0667/
  0676，sort_order=码号，字典 646→675）；inspection_object_parameters.json +29
  （P1 junction RESTRICTED）；inspection_standard_parameters.json +29（176 档
  23→52）；inspection_param_interfaces.json +10 卡模板 v1（cement-chem-{chloride,
  sulfate,loi,insoluble,fcao,alumina,lime,sulfide,alkali,water-alkali}，0568 v2
  形：computed formula 列 field="total" 只读自动算——formulaEval data.total
  硬编码故列名必 total）；inspection_param_interface_links.json +10（30→40 行 /
  51→61 行）。**通用采集卡不消费 formulaInput 的发现**：formula 自动求值只活
  在 SchemaForm（table 字段+computed formula 列），故 10 formula 参数须配卡模板
  而 29 采集值 IP 本体走通用卡零模板（落卡=字典行+接样勾选，1596 形同款）。
  **人裁边界钉（护栏⑥）**：曲线族 12 行+IP-0631 维持 manual——0631 CO₂ 式(48)
  纯称量闭式 DSL-able 但为 F1 三分清单遗漏的第 23 行，不在人批十行内，挂账另批
  禁顺手翻。**回放清单**：nextjs 守卫 tests/seeds/cement-176-formula-batch.test.ts
  8 it（29 IP 钉值/配对面/calc 串钉+引擎门/evaluateFormula 数值回归锚十 case/
  卡模板 v1+links/全域 IP 形 idents 防悬挂/manual 边界钉/176 行面守恒 23）+
  旧钉改钉（cement/rebar dictionary 646→675、bindings 552→581、CE8 翻走 4 行
  型面、calc-method-formula EXPECTED 扩十五参数）+seed:db+seed:check clean+
  DB 探针（29/10+13/10/10/52/式(66) 串逐字）。
  **收官修正（用户上屏验收发现，同批补）**：inspection_param_interface_links.json
  摘 5 行 default 旧 link（61→56）——IP-0004/0007/0008/0218/0403 五参数旧默认卡
  link 未随批摘除，消费端 pool[0] 先落库先赢致新卡被遮蔽（IP-0568 挂真卡摘
  default 先例同形）。

- feat(seeds): **批R14——GB/T 18242-2025 弹性体/塑性体改性沥青防水卷材 tech-req 全面导首入库（③语料产线第 14 部，wp 防水材料域产品标首例）**——
  inspection_technical_requirements.json +38 行（543→581）。**人批三答
  （2026-11-21）**：单标批（JGJ 107-2016/GB 55008-2021 排除——107 grade×直径
  两维+相对限值 ≥1.25fyk/fstk 不合固定值行形；55008 设计构造面为主净面小）/
  全面导（8 绑参限值面+补绑定 4 参+立码 8 参，净面 38 行）/文字判定面 eq 文本
  行入库 16 行（52 行 eq 先例形）。**人批中断修正（最高优先）**：只导 2025，
  **GB18242-2008 退役**——status→superseded 软退役（retireSuperseded 机制在
  库；名下 tech-req 0 行=翻转面空；9 条 std-bind+sample_receipts 历史面不动
  保 FK；UI standards status 过滤面挂账——API listStandardsParams 已支持
  status 参数）。**行面（数值 22）**：表1 厚度×2（IP-0396 spec=3mm/4mm
  ≥3.0/≥4.0→≥3/≥4 mm；最小单值 2.7/3.7 同 PK 统计面变体挂账）+ 可溶物×2
  （IP-0009 spec=3mm/4mm ≥2100/2900 g/m²）+ 表2/表3 拉力×4（IP-0010
  model=SBS/APP × grade=Ⅰ型/Ⅱ型 ≥500/800 N/50mm）+ 延伸率×4（IP-0044
  ≥30/40/25/40 %）+ 表2续/表3续 吸水率×1（IP-0059 ≤2.0→≤2 %，23℃,7d）+
  渗油性×1（IP-0643 ≤2 张立码）+ 矿物粒料粘附性×1（IP-0644 ≤2.0→≤2 g
  立码）+ 保持率×1（IP-0641 ≥90 % 立码；OCR 双碎片歧义取引用层项目名 MED
  人看闸）+ 质量损失×1（IP-0642 ≤1.0→≤1 % 立码）+ 尺寸变化率×1（IP-0640
  ≤0.7 %，80℃,10d 立码）+ 表4 剥离强度×1（IP-0019 无处理 ≥1.5 N/mm；
  热处理/浸水 ≥1.2 变体挂账——conditions 非 PK 键维，禁条件注记进 spec
  维度，龄期裁定同族）+ 涂盖层厚度×1（IP-0646 ≥1.0→≥1 mm 立码）+ 闪点×1
  （IP-0421 ≥230 ℃）+ 搭接缝不透水×1（IP-0647 立码，三处理条件并 1 行——
  conditions 非 PK 键维裁定 2026-11-21）+ 6.4 总铅×1（IP-0645 ≤90 mg/kg
  立码，prose「不应大于」归一 ≤）。**文字面（eq 16 行）**：不透水×2（IP-0014
  spec 0.2/0.3 MPa、120 min）+ 耐热性×4（IP-0021 90/105/110/130℃ 无流淌无
  滴落）+ 低温柔性×4（IP-0022 -20/-25/-7/-15℃ 无裂缝；APP 7℃→-7℃ OCR
  负温号损形归一 MED）+ 热老化后低柔×4（IP-0013 -18/-23/-5/-13℃）+ 燃烧
  ×1（IP-0297 不低于 GB 8624 B2 级）+ 搭接缝×1。**立码+绑定面**：
  inspection_parameters.json +8（IP-0640~~0647 sort_order 640~~647，语义字典
  wp terms 不动——forward 前瞻词禁倒挂，wp 零卡模板，R13 brick 先例同形）+
  inspection_object_parameters.json +15（P10 junction 12→27：8 立码+IP-0021/
  0022/0044/0396/0059/0421/0297 补绑 7）+ inspection_standard_parameters.json
  +12（2025 8→20：IP-0013/0059/0421/0297 补绑 4+8 立码）+ standards 2008
  status→superseded。置信 HIGH×8+MED×30（符号归一/负温号损形/OCR 双碎片
  旗标逐行 remark 记）。选部（第二轮三候选并盘）：18242-2025 主候选胜出
  （wp 产品标限值面密集全 ≥/≤ 形、8 参已绑、tech-req 零行全开）。
  定性不导挂账（新增候选）：滑移 ≤2mm（语料缺值）、面积偏差 ±0.10（± 区间
  族挂账②）、人工气候加速老化现象面+≥80% 歧义碎片、剥离强度热处理/浸水
  变体、UI status 过滤面。验证链：dry-run 38/0/0→--write→守卫 10 it 先红后
  绿→旧钉 7 处一轮显形修毕→seeds 196/196→seed:db --reset+seed:check clean→
  DB 探针（38/0/superseded/8/27/20/9/581 全过）→双门全绿。兄弟仓同步清单：
  nextjs（守卫 tests/seeds/wp-r14-18242-techreq.test.ts 10 it+旧钉 7 处改钉，
  照单回放提交）。
- feat(seeds): **批R13——GB/T 5101-2017 烧结普通砖 + GB/T 11968-2020 蒸压加气混凝土砌块 双标同批 tech-req 首入库（③语料产线第 13 部，brick 砖砌块域回归 R5 后首次）**——
  inspection_technical_requirements.json +21 行（522→543）：5101 表3 强度
  等级×5——IP-0055 grade=MU30~~MU10 平均值列 ≥30/25/20/15/10 MPa（fk 标准值
  列 22/18/14/10/6.5 单码双维挂账 13544 R5 先例同族；OCR 行无 ≥ 前缀由
  7.3.2/8.4.3 评定 prose 归一）+ 11968 表4 A 级×5——IP-0055 grade=A1.5~~A5.0
  平均值列 ≥1.5/2.0/2.5/3.5/5.0 MPa（最小值列 1.2/1.7/2.1/3.0/4.2 挂账同族；
  A2.0/A2.5 OCR「>」由 8.2.3.2 判定 prose 归一 ≥）+ 表4 B 级干密度×5——
  IP-0189 grade=B03~~B07 ≤350/450/550/650/750 kg/m³（OCR 符号损形：\350 缺符/
  《550 异形/750 缺符；B04/B05/B06 行内+独立行多重印证；B08 已随 2020 版删除
  不入面）+ 表6 导热系数×5——IP-0327 grade=B03~~B07 ≤0.10/0.12/0.14/0.16/0.18
  W/(m·K)（pipe 层头行+值行直锚 HIGH×5，R12 表6 同形；B 级键同表4 干密度
  复用不撞 8 键 PK）+ §6.4 干燥收缩×1——IP-0639 grade='' ≤0.50 mm/m（text
  层行串锚 MED R11 形）。**人批三答（2026-11-20）**：双标同批 20 行+立码 1/
  §6.4 本批立码 IP-0639（junction+std-bind 同批补）/批准补绑定 P4×IP-0327
  （R12 表7 IP-0569 先例同形）。**立码+绑定面**：inspection_parameters.json
  +1（IP-0639 干燥收缩值 mm/m——字典原无精确参数，IP-0570 收缩率%≠干燥收缩值
  mm/m）+inspection_object_parameters.json +2（P4×IP-0327 补+P4×IP-0639 立
  码）+inspection_standard_parameters.json +1（11968×IP-0639）。置信面
  HIGH×5+MED×16（符号归一/副列挂账/符号损形/text 层锚旗标逐行 remark 记）。
  选部（三候选并盘 corpus-r13-scope.txt 317 块）：5101+11968 双标胜出（净面
  21 行+绑定链全）；GB 8076-2008 混凝土外加剂显式排除（表1 13 列宽变体矩阵
  OCR 列错位=账 74① 同族损形；表2/3/4 非限值面；附录A ±区间面——净面≈0）。
  定性不导（挂账面）：fk/最小值副列（单码双维族增 5101/11968 两标）、5101
  表4 抗风化 4 维交错粘连/表1 ±区间/表2 非限值面、11968 表5 抗冻损形/表3
  外观错位/表2 ±区间/表A.1 缺值、两标 prose 区零游离限值面。
  **挂账 75（2026-11-21 人裁两答）**：氯离子式(66)等化学面公式升 formula 型
  批——calc 84 行中 67 行 manual，GB/T 176 滴定/称重计算型公式只停 remark
  散文（IP-0004 氯离子式66 全条在 remark，algorithm_type=manual formula=null）
  → 运行时只消费 formula 型做跨参数求值，manual 回退通用采集卡直接输检测
  结果，采集→计算→评定链断在数据面（228.1 steel_tensile 引擎+1596 合成卡
  挂账 58 先例证明架构面已通）；立项第一步=GB/T 176 全公式面盘点清单（可
  DSL 表达/需新算法引擎/采集值立码清单三分）再人裁范围。
  验证链：抽取端锚自审计全绿（21 行/零拒收）→ 机械门 dry-run 21/0/0 → 种子
  护栏 186/186 → seed:db --reset+seed:check clean → DB 探针（21 行实值逐一
  吻合）→ 双门全绿。sync：nextjs（守卫 tests/seeds/brick-r13-5101-11968-
  techreq.test.ts 9 it+旧钉 ×8 处+CHANGELOG）。
- feat(seeds): **批R12——GB/T 25181-2019 预拌砂浆 tech-req 首入库（③语料产线第 12 部，mortar 砂浆域续作）**——
  inspection_technical_requirements.json +10 行（512→522）：表6 抗压强度 ×7——
  IP-0055 grade=M5/M7.5/M10/M15/M20/M25/M30（grade 字典 P8 七档原形，
  ≥5.0/7.5/10.0/15.0/20.0/25.0/30.0 MPa）+ 表7 抗渗压力 ×3——IP-0569
  grade=P6/P8/P10（≥0.6/0.8/1.0 MPa，P 级 grade 键照 GB/T 50082-2009
  IP-0190 grade=P6 先例），automatic，clause=表6/表7 pg10，双表双源
  source_hash；28d 固定龄期记 remark（IP 码=通用码，龄期进参数名=立码候选
  不属本批）。**人批补绑定（2026-11-20）**：IP-0569 junction（OBJ-SP01-P8）+
  std-bind（GB/T 25181-2019）两行同批落库——表7 原绑定双缺，绑定变更人批
  过闸（挂账面清偿非新增）。置信面 HIGH×10（表6/表7 pipe 层头行+值行直锚
  齐全，R11 MED 表头缺位反形）。选部（两候选并盘 corpus-r12-scope.txt 486
  块）：25181-2019 胜出；GB/T 15762-2020 显式排除（结构板承载面——承载力
  检验系数/破坏标志，IP 链无对应参数，配对损挂账 70 同族）。定性不导（挂账
  74）：表5/9/10/11/12 OCR 损形（值交错/错位/粘连——表9「≥12≥6」等，待
  原版 PDF 重摄解锁）、表8/13/14/15 ± 区间面（comparison 枚举无区间形）、
  表1-4 分类代号表、表16/17 出厂检验项目清单；prose 区零游离限值面
  （Step 1.7 盘点）。candidates 10 HIGH 0 MED 0 LOW
  （_work/import-r12-techreq.py；脚本 remark 尾逗号→单元素元组→JSON 数组化
  事故一回，回滚未提交行重抽修复——管线 skip 面 append-only 下先 checkout
  回滚再重写）。验证链：dry-run acceptedNew=10 → --write（回滚重写一次）→
  种子护栏 177/177 → 全量 1101|1sk → seed:db --reset+seed:check clean →
  DB 探针（10 行值面+双绑定）→ 双门全绿。sync 清单：nextjs（守卫+旧钉改钉
  ×6 处+CHANGELOG）。
- refactor(schema): **复验界面收敛批（共随 nextjs 批）——`-retest` 变体卡退役注释面
  同步（2026-11-20 人裁「界面列表冗余，收掉」）**——retest_mode=double 的数据录入
  语义改为解析器 config 深拷贝翻倍（table rows/series count ×2），4 张 `-retest`
  界面卡退役（在 nextjs 种子 34→30 行）；schema.ts `retest_mode` 列注释与
  tsp/models/sample-receipt.tsp 注释同步去 `-retest` 旧措辞（注释级，无 API 形状
  变更）。sync：nextjs（解析器重写+种子删卡+守卫+CHANGELOG）。
- feat(seeds): **批R11——JC/T 864-2023 聚合物乳液建筑防水涂料 tech-req 首入库（③语料产线第 11 部，wp 防水域续作）**——
  inspection_technical_requirements.json +6 行（506→512）：表1 三参数 ×T/G 两列——
  IP-0045 固体含量（≥65/≥60 %）、IP-0034 拉伸强度（≥1.2/≥2.0 MPa，拉伸性能
  （标准状态）组）、IP-0017 断裂伸长率（≥300/≥500 %）——model 键=T/G 型别
  （4.1.1 符号形，R10 model=PY 品种面同形），automatic，clause=表1 pg5，六行同源
  source_hash。**列身份证据链（整面 MED 旗标进 Step 5 人看闸）**：表1 列头行（T/G）
  语料缺失——列身份=4.1.1 行文序（通用型（T)在先）+注2 语义（高弹型→水性聚氨酯
  →高伸长 G 列自洽）双佐证、零矛盾（pipe 层无三参数值行，无 R10 式互斥指纹）；
  解锁=原版 PDF 表头重摄。**历史编号映射：本批无映射（R9/R10 反形再证）**——
  语料 standard_no=「JC/T 864-2023」=在册码原形（名称全等+active 双证，逐标实测
  禁沿用上批）。绑定面核证：IP-0045/0034/0017 junction 在+std 绑定在+unit 无分叉
  （%/MPa/%）；IP-0057 粘结强度 junction 在+std 绑定缺+行串位矛盾嫌疑（pipe
  「≥1.0标准状态/≥0.8潮湿基面」vs text 12 区「拉伸强度 ≥1.0 ≥2.0」）；IP-0018
  撕裂强度 std 绑定在+junction 缺（≥12/≥15 值面净——绑定变更人批）；IP-0025
  表干时间值面双缺（语料损）；IP-0041/0059 junction 缺；实干时间/加热伸缩率
  字典无码（立码候选）；IP-0074 密度「报告实测值」无限值（定性关闭）；表2 有害
  物质限量非对象检验参数面（定性关闭）。candidates 0 HIGH 6 MED 0 LOW
  （_work/import-r11-techreq.py）。选部（四候选并盘 corpus-r11-scope.txt 288 块）：
  864-2023 胜出；408-2005/326-2007/18173.4-2010 均值/标签交错损形不可导。
  净面 6 行 only——余面七项挂账 73。验证链：dry-run acceptedNew=6 → --write →
  seeds 170/170 → 全量 1093|1sk → seed:db --reset+seed:check clean → DB 探针 →
  双门全绿。sync 清单：nextjs（守卫+旧钉改钉+CHANGELOG）。

- feat(seeds): **批R10——GB 18243-2008 塑性体改性沥青防水卷材 tech-req 首入库（③语料产线第 10 部，wp 防水域首部）**——
  inspection_technical_requirements.json +3 行（503→506）：表2 可溶物含量厚度行族×3——
  IP-0009，spec 键=厚度 3mm/4mm/5mm（尺寸面，Φ 直径先例形），model 键=PY 胎基
  （水泥 P·O 品种先例形；PYG 列语料全「—」禁硬凑），min=2100/2900/3500 g/m²
  （automatic，clause=表2 pg5，三行同源 source_hash；5mm pipe 单层单证 MED 旗标进
  Step 5 人看闸——18242-2008 跨标同值核证，过门不改 verified）。**历史编号映射
  R9 反形**：语料 standard_no=「GB 18243-2008」（空格形）映射在册码「GB18243-2008」
  （无空格，消费面绑定与 object_standards JUDGMENT 行同形对齐），名称全等+active
  双证。**列身份矛盾指纹（账 72①）**：表2 pipe 层与 text 层同表互斥——pipe 不透水
  2 值 vs text 3 值「0.3/0.2/0.3」、pipe 耐热性 |—|110|130| vs text 三列语料不可证，
  18242-2008 跨标复现（|—|90|—| vs >90105）→ I/II×PYG 基本性能分档面整面阻塞
  （解锁=原版 PDF，13788 账 33 同族）；表义佐证=18242-2025 现行版同行「≥2 900
  可溶物含量/（g/m²） 4 mm」≥ 前缀。绑定面核证：IP-0009 junction 在（unit=% 与
  表2 g/m² 分叉入 remark 不改字典，账 46② 同族候选）；IP-0020 全库零绑定（表4
  搭接缝不透水净面惜失，绑定面变更人批——账 72⑤）；IP-0019 绑定在 unit=MPa 分叉。
  candidates 3 HIGH 1 MED 0 LOW（_work/import-r10-techreq.py）。净面 3 行 only——
  余面七项挂账 72。验证链：dry-run acceptedNew=3 → --write → seeds 165/165 →
  全量 → seed:db --reset+seed:check clean → DB 探针 → 双门全绿。sync 清单：
  nextjs（守卫+旧钉改钉+CHANGELOG）。

- feat(seeds): **批R9——GB 25779-2010 承重混凝土多孔砖 tech-req 首入库（③语料产线第 9 部，brick 域产品标第四部）**——
  inspection_technical_requirements.json +3 行（500→503）：表4 抗压强度平均值行×3——
  IP-0055，grade 键=MU25/20/15（175/R5/R6/R8 MU 先例），min=25/20/15 MPa
  （automatic，clause=表4 pg6，三行同源 source_hash）。**历史编号映射**：语料
  standard_no=「GB 25779-2010」（封面 GB 形）映射在册码「GB/T 25779 - 2010」
  （带空格）——judgment_standard_code 用在册码（消费面绑定与 object_standards
  JUDGMENT 行同形对齐），名称全等+active 双证，异形治理挂账 71⑥。锚纪律反形：
  25779 表4 det 框管道行**带**数据行（|MU15|15.0|12.0|，与 11945 表3 反形），
  文本框行双证同值；表头「单块最小值不小于」同 21144 词形；标题锚撞行坑
  （裸「抗冻性」撞表7 抽样数行→「表6#抗冻性」升级）。candidates 3 HIGH 0 MED 0 LOW
  （_work/import-r9-techreq.py，锚自审计 fail-fast 首跑拦 3 修锚后全绿）。净面
  3 行 only——余面十项挂账 71（单块最小值立码/碳化·孔洞率·外壁肋厚无码/软化·吸水·
  放射性未绑/表5 乱值/表6 抗冻空值/在册码异形/非参数面）。验证链：dry-run
  acceptedNew=3 → --write → seeds 159/159 → 全量 1082|1sk → seed:db --reset+
  seed:check clean → DB 探针 → 双门全绿。sync 清单：nextjs（守卫+旧钉四处改钉+
  CHANGELOG）。

- feat(seeds): **批R8——GB/T 11945-2019 蒸压灰砂实心砖和实心砌块 tech-req 首入库（③语料产线第 8 部，brick 域产品标第三部）**——
  inspection_technical_requirements.json +5 行（495→500）：表3 强度等级平均值行×5——
  IP-0055 抗压强度，grade 键=MU30/25/20/15/10（GB 175-2023/R5/R6 MU 先例），min=30/25/
  20/15/10 MPa（automatic，clause=表3 pg5，五行同源 source_hash；统计维（平均值）不入
  spec 键，11945 用词「单个最小值」≠21144「单块最小值」异形已核证入审计）。抽锚纪律
  新形状：11945 表3 det 框管道行无数据行（仅表头「| 抗压强度 |」），数据行全在 OCR
  文本框行——行锚=文本框行全串剥空白（MU30≥30.0≥25.5 形）块内/全语料双唯一命中，
  块标题锚+表头双证；candidates 5 HIGH 0 MED 0 LOW（_work/import-r8-techreq.py）。
  binding 面核证链：JUDGMENT 对象=OBJ-SP01-P4（P4 砖砌块瓦墙板链）；IP-0055 唯一绑；
  IP-0059 吸水率 junction 在未绑/IP-0578 软化系数在册未绑/碳化系数·干燥收缩率字典无码
  →净导入面=表3 五级行 only，其余八项挂账 69。语料 standard_no 与在册码同形（无历史
  编号映射）。验证链：dry-run acceptedNew=5 rejected=0 linkSkip=25 → --write → seeds
  153/153 → 全量 1076 passed|1 skipped → seed:db --reset+seed:check clean → DB 探针
  （11945×5 五级 ≥ 面/表3/pg5/total 500）→ 双门全绿。sync 清单：nextjs（守卫+旧钉
  四处改钉+CHANGELOG）。

- seeds(param-interfaces): **单值卡收敛批——20 张同构卡删废、links 收敛 default（2026-11-20 人裁）**——
  inspection_param_interfaces.json 54→34（20 张 rows=1 纯单值卡 [req_select,input] 两列
  删除；保留面=多行表 cement-setting-time/computed flyash-total·rebar-weight-deviation/
  专用卡；rebar-weight-deviation·flyash-total computed 列「检测结果 (%)」后缀剥除——
  单位改由渲染端注入）；inspection_param_interface_links.json 20 条
  param_interface_code 重指 default（51 条总量不变）。
  inspection_parameters.json IP-0202 静力受压弹性模量 unit 真数据 bug 随批修（%→MPa，
  行值面全 MPa）。消费端注入逻辑与守卫随批落 nextjs（sync 清单）。DB 探针四面全过
  （interfaces 34/links→default 20/单位后缀残留 0/IP-0202 MPa）→ seed:db --reset +
  seed:check clean。挂账不顺手做：**IP-0548 比表面积限值行错位**——水泥比表面积限值行
  挂在 IP-0217/0220 名下、IP-0548 名下零限值行（standard-gen 数据面，人批另批）；
  IP-0202/0638 零限值行由 nextjs p.unit 兜底面覆盖已闭环。

- seeds(param-interfaces): **参数界面文案统一「检验结果」→「检测结果」（2026-11-20 用户指令）**——
  inspection_param_interfaces.json 26 处换面（23 label + 3 description；version 不动，
  全局文案统一非形状换版；文件存量另 1 处「检测结果」本就在）。DB 探针 23 interfaces
  全换面零残留；守卫面（nextjs flat-card-table-form.test.ts 10 处改钉）随批；
  react/vue 等兄弟仓零落点。sync 清单：nextjs（守卫+CHANGELOG）。

- feat(seeds): **批R7——GB 50119-2013 混凝土外加剂应用技术规范 tech-req 首入库（③语料产线第 7 部，concrete 域立域批·人裁 2026-11-20）**——
  inspection_technical_requirements.json +4 行（491→495）：表7.3.1 掺引气剂或引气减水剂
  混凝土含气量限值×4——IP-0200 含气量，grade 键=粗骨料最大公称粒径分档
  10mm/15mm/20mm/25mm（grade 槽广义分档先例 1区/Ⅰ类/P6），max=7.0/6.0/5.5/5.0 %
  （正文 7.3.1「不宜超过」上限 ≤ 形走 max_value——R4 含水量 ≤1.0% 上限族形，
  automatic，clause=表7.3.1 pg27，sort_order 4334-4364 verified；四档值面零 OCR 反转）。
  行挂 OBJ-SP01-P5（检验对象=混凝土拌合物；IP-0200×P5/P6 junction 双在种子核证，
  P6 外加剂进场检验面不属本表语义）。立域面：nextjs semantic-dictionary.json 增
  concrete 域键（label 混凝土，terms 空数组照 soil/brick 先例零倒挂）——挂账 39
  （55008-2021 氯离子面）随之解锁。选部三分法三候选并盘（corpus-r7-scope.txt
  50119=349 块/JGJ52=77 块 + corpus-r7b-scope.txt 55008=249/8076=130 块）：
  55008 表面=结构配筋域+表3.1.8 行值配对 OCR 损（挂账 39 面）；8076 表1 受检混凝土
  性能指标（真限值面）OCR 全损不可复原——50119 净面最大胜出。抽取端锚纪律新形状：
  50119 表7.3.1 det 框管道行带数据行（异于 21144 文本框行——锚形状逐块实测定禁沿用），
  行锚=管道行全串剥空白块内/全语料双唯一命中，块标题锚+「粗骨料最大公称粒径」方向锚
  双证，限值列表头 OCR 错字「含汽量」锚避开，4 HIGH 0 MED 0 LOW，锚自审计 36 项全绿
  （_work/import-r7-techreq.py）。定性不导挂账 67 六项：①表7.3.1 粒径 40mm 行（OCR 值
  「1.5」不可靠——原 PDF 复核后可导，表注 C60 降幅 OCR 尾损「1，不低于3.5」同批复核）
  ②表13.3.1 限制膨胀率（IP-0199 双龄期维单码双维撞 8 键 PK 立码候选）③表8.4.2 硫酸钠
  掺量（IP-0215 含量语义漂移+环境/种类双条件维）④表13.3.6 灌浆用膨胀砂浆（扩展度/
  竖向膨胀率无在链码+OCR 列损）⑤表10.3.1/10.3.3 选择指南（区间值非判定限值+OCR 损）
  ⑥表13.5.3/表6.4.9（非检验参数）。sync 清单：消费仓零同步。验证链：机械门 dry-run
  acceptedNew=4 零拒收（linkSkip=24 三键全在）→ --write 108 行=4 行自洽 → 守卫
  admixture-app-50119-techreq.test.ts 6 it（种子 append 前天然真红——gate --only L4
  红证据 09:25:25 落 .state/red.json，phase.py 正门出红区；R6 遗留 red 区同批清偿）
  → 旧钉随批改钉（总数 491→495：cement-surface +countFor 50119=4；rebar-surface
  495/-82+50119 跳过面+零漂移滤出+rebarStds 面；age-param-migration 不触零改）
  → seeds 组 147/147 → seed:db --reset + seed:check clean → DB 探针 4 行实值全对
  total 495（comparison/expression hex 回验 e289a4=≤）→ 双门全绿。

- feat(seeds): **批R6——GB/T 21144-2023 混凝土实心砖 tech-req 首入库（③语料产线第 6 部，brick 域产品标第二部）**——
  inspection_technical_requirements.json +8 行（483→491）：表4 强度等级平均值行×8——
  IP-0055 抗压强度，grade 键=MU40/MU35/MU30/MU25/MU20/MU15/MU10/MU7.5（GB 175-2023/
  批R5 13544 强度等级键先例），min=40/35/30/25/20/15/10/7.5 MPa（comparison ≥，
  automatic，clause=表4 pg6，sort_order 4254-4324 verified；八级值面零 OCR 反转）。
  同表行单块最小值（35/30/26/21/16/12/8/6）不属本批：单码双维撞 8 键 PK——立码候选
  （同 13544 fk 形，挂账 66①，13544 fk 立码人批后随批）。抽取端锚纪律新形状：
  21144 表4 det 框管道行无数据行（仅表头），数据行全在 OCR 文本框行——行锚=文本框行
  全串剥空白（「MU40≥40.0≥35.0」族），块标题锚+表头「平均值/单块最小值」双证，
  8 HIGH 0 MED 0 LOW，锚自审计 32 项全绿（_work/import-r6-techreq.py；junction 种子
  双面核证：IP-0055×P4 在/IP-0074×P4 缺）。定性不导挂账 66 八项：①单块最小值立码候选
  ②碳化系数 ≥0.85（字典无码）③软化系数 ≥0.85（IP-0578 在册未绑 21144）④放射性
  IP-0062 未绑（13544 同款）⑤表3 密度等级（IP-0074 绑 21144 但不在 P4 对象链+OCR 丢级名）
  ⑥表5 吸水率（IP-0059 未绑+B 级 OCR 反转+C 级 < 归一）⑦表6 干燥收缩 OCR 乱
  ⑧表7 抗冻性（码不在链+F 分档）。语料 standard_no 与在册码同形（无 13544 式映射）。
  sync 清单：消费仓零同步。验证链：机械门 dry-run acceptedNew=8 零拒收（linkSkip=23
  三键全在）→ --write 216 行=8 行自洽 → 守卫 concrete-brick-21144-techreq.test.ts 6 it
  （红证据 08:37:06 levels=[L4] stash 取证正门消费）→ 旧钉随批改钉（总数 483→491：
  cement/rebar surface + age-param-migration IP-0055 他标计数 6→14 第六处）→
  seeds 组 141/141 → seed:db --reset + seed:check clean（dedupe dropped 2 已知账 44）→
  DB 探针 8 行实值全对 total 491（expression/comparison hex 回验 e289a5=≥）→ 双门全绿。

- feat(seeds): **批R5——GB/T 13544-2011 烧结多孔砖和多孔砌块 tech-req 首入库（③语料产线第 5 部，brick 域产品标首部）**——
  inspection_technical_requirements.json +5 行（478→483）：表4 强度等级平均值行×5——
  IP-0055 抗压强度，grade 键=MU30/MU25/MU20/MU15/MU10（GB 175-2023 grade=42.5 强度等级
  键先例），min=30.0/25.0/20.0/15.0/10.0 MPa（comparison ≥，automatic，clause=表4 pg5，
  OCR「30. 0」小数点后空格归一）。同表行强度标准值 fk（22.0/18.0/14.0/10.0/6.5）不属本批：
  单码双维撞 8 键 PK——立码「抗压强度标准值」人批候选（175 龄期进参数名先例，挂账 65①）。
  语料编号 GB 13544-2011→在册码 GB/T 13544-2011 映射在锚审计钉死（第 5 章强制性条款历史编号）。
  抽取端锚纪律：禁 clause_id 直取——表4 块标题锚+行全串剥空白唯一命中+表头「抗压强度平均值/
  强度标准值」双列方向锚，5 HIGH 0 MED 0 LOW，锚自审计 26 项全绿（_work/import-r5-techreq.py，
  首次带 junction 种子核证：IP-0055×P4 在/IP-0062×P4 缺双面核证）。定性不导挂账 65：
  fk 立码候选、calc 式(1) OCR 碎/式(2) 依赖立码、放射性 junction 缺、表6 抗风化 OCR 损
  （IP-0059 在链）、表3 密度 OCR 损+区间值（IP-0189 在链）、表1 尺寸偏差码不在链、
  表5 孔洞率码不在链、泛霜/石灰爆裂/冻融 prose 定性面。sync 清单：消费仓零同步。
  验证链：机械门 dry-run acceptedNew=5 零拒收（挂链三键全在 linkSkip=22）→ --write →
  守卫 brick-13544-techreq.test.ts 6 it（红证据 22:30:18 levels=[L4] stash 取证正门消费）
  → 旧钉随批改钉（总数 478→483：cement/rebar surface + age-param-migration IP-0055
  他标计数 1→6 第五处，同 stash 轮红证据）→ seeds 组 135/135 → seed:db --reset +
  seed:check clean → DB 探针 5 行实值全对 total 483 → 双门全绿。

- feat(seeds): **批R4——GB/T 18046-2017 粒化高炉矿渣粉 tech-req 首入库（③语料产线第 4 部）**——
  inspection_technical_requirements.json +5 行（473→478）：表1 全级别单值行——流动度比
  IP-0222 ≥95 % / 含水量 IP-0565 ≤1.0 %（表值「\1.0」≤ OCR 破损归一，枚举无 <，GB 175 先例）/
  三氧化硫 IP-0008 ≤4.0 % / 烧失量 IP-0218 ≤1.0 %（前言双证 3.0→1.0 升版注记）/ 放射性
  IP-0062 IRa·Iγ ≤1.0（string/expression 合一单行，照 GB 175-2023 族形，语料「I」按 GB 6566
  归一 Iγ）；8 键哨兵全 ''（表1 五行全级别统一 S75/S95/S105 无分档值）。抽取端锚纪律：禁
  clause_id 直取——表行全串文本双证（表1 块标题锚+行串剥空白唯一命中），5 HIGH 0 MED 0 LOW，
  锚自审计 24 项全绿（_work/import-r4-techreq.py）。定性不导挂账 64：比表面积/活性指数
  per-grade 表行错位（IP-0220/IP-0221 在链）、密度/初凝时间比/玻璃体/不溶物码不在 P7 链、
  氯离子表值「90°0」OCR 反转不可靠、calc 候选面附录A 式A.1-A.4+附录B 式B.1+6.6 烧失量
  校正式(1)(2)。sync 清单：消费仓零同步（tech-req 种子消费面 nextjs 单仓先行，批60① 先例）。
  验证链：机械门 dry-run acceptedNew=5 零拒收（挂链三键全在 linkSkip=21）→ --write →
  守卫 slag-18046-techreq.test.ts 8 it（红证据 22:03:42 levels=[L4] stash 取证正门消费）
  → seed:db --reset + seed:check clean → DB 探针 5 行实值全对 → 旧钉随批改钉（tech-req
  总数 473→478：rebar/cement surface-import + cement countFor 18046=5 + rebar 跳过面/
  零漂移滤出面，红证据 22:05:00）→ seeds 组 129/129 → 双门全绿。

- feat(seeds): **批21372——GB/T 21372-2024 硅酸盐水泥熟料 tech-req 首入库（③语料 57 部产线首部）**——
  inspection_technical_requirements.json +3 行（470→473）：5.2.1.1 凝结时间 IP-0550 ≥45 min /
  IP-0551 ≤390 min（numeric automatic，全品种单行）+ 5.2.1.2 沸煮安定性 IP-0002 eq/string
  目标值「合格」（照 JC/T 600-2010 行形）；8 键哨兵全 ''（21372 技术要求全品种统一无品种
  维度，GB 175 per-variety model 行形不适用，scoping 已裁）。抽取端锚纪律：禁 clause_id
  直取——文本双证（5.2.1.1 prose 全句锚+45/390 数值形状唯一命中；5.2.1.2 标题+正文双证），
  3 HIGH 0 MED 0 LOW，锚自审计 22 项全绿（_work/import-21372-techreq.py）。定性不导挂账：
  表1/2/3 OCR 错位（RA-21372-1）、6.1.3 矿物组成式(1)-(5)+四码立码、水化热（表4）、7d 抗压、
  线膨胀率（GB/T 749 不在册）、放射性指数、方法标 749/750/12959/31893 立册；5.4/5.5 选择性
  指标（商定）、6.2.2 制样细度（工序面）不导。sync 清单：消费仓零同步（tech-req 种子消费面
  nextjs 单仓先行，批60① 先例）。验证链：机械门 dry-run acceptedNew=3 零拒收 → --write →
  守卫 clinker-21372-techreq.test.ts 6 it（红证据 20:51:06 levels=[L4] stash 取证正门消费）
  → seed:db --reset + seed:check clean → DB 探针 3 行实值全对 → 旧钉随批改钉 3 处（tech-req
  总数 470→473：rebar/cement surface-import + cement countFor 21372=3，红证据 20:56:42）
  → seeds 组 121/121 → 双门全绿。

- feat(seeds): **挂账 58——IP-0568 总量行 formula 型 + 合成卡 v2（2026-11-19 人批三决定）**——
  inspection_calculation_methods.json IP-0568（OBJ-SP01-P7，GB/T 1596-2017 7.3 三输入
  合成）algorithm_type manual→formula、formula=`IP-0621 + IP-0622 + IP-0623`（ident 键=
  IP 码直做，人裁 ①）、remark 尾段转接线收口注记；inspection_param_interfaces.json
  flyash-total-silica-alumina-iron v1→v2：values 手输列退役 → total 列 mode=computed
  algorithm=formula + config.computed 接线（label「总量合成 (%)」）。消费仓 nextjs 运行时
  求值接线同 commit 批（REGISTRY formula 项，人裁 ②③——合成格只读自动算），契约枚举
  CalculationAlgorithmType 零改动（formula 已在册）。sync 清单：react/vue/aspnetcore/
  springboot/rails/fastapi/kotlin/laravel/go 等消费仓本批零同步（种子消费面在 nextjs
  单仓先行先例同批60①③）。验证链：seeds 组 115/115 → seed:db --reset + seed:check
  clean → DB 探针 → 双门全绿（shared L5 零挂）。

- fix(seeds): **批60③——FM 粉煤灰样品三维修正（账 60③，2026-11-19 人批队列）**——
  samples.json SAMPLE-FM-0141~~0147（委托 RN-107-2 判定依据 GB/T 1596-2017）三维
  model/grade/specification 由空/「标准试样」对齐字典四码表与 1596 tech-req 实际
  组合面：表1 拌制用全矩阵 6 样品（F/C 类 × Ⅰ/Ⅱ/Ⅲ级）+ 表2 混合材用 1 样品
  （F类/grade 空通配）——EntryModal 技术要求维度过滤（行维度非空即须与样品一致）
  reqOptions 由空转可达，1596 录入即验收层3 端到端缺口关闭。验证链：守卫红
  （fm-sample-dimensions 2 it，红证据 19:40:25 levels=[L4]）→ 出红 → 种子改 7 行 →
  seeds 组 107/107 → seed:db --reset + seed:check clean → DB 探针（141~~147+sso
  镜像全带新三维）→ 双门全绿。

- feat(seeds): **批60①——粉煤灰 8 + 水泥 7 参数界面补卡（账 60①，2026-11-19 人批队列）**——
  inspection_param_interfaces.json 39→54 / inspection_param_interface_links.json 36→51：
  粉煤灰 8 参数（IP-0549/0219/0221/0565/0568/0403/0074/0637，1596 判定核验收层2 缺口
  ——零卡走 GenericParamCard 回退无判定路径）+ 水泥 7 参数（IP-0006/0548/0550/0551/
  0552/0553/0638，含批54 新码标准稠度用水量）各 15 卡 15 link。形状=cement-so3 表格卡
  先例：rows=1 + 技术要求(req_select)/检验结果(unit)(input) 两列，version 1，
  description 记标准条款与公式转录挂账态；凝结/安定性分列码 description 记批54 人裁
  口径（判定分列/方法合并——方法面 IP-0001 一行）。公式面统一 manual+挂账（转 formula
  另批照挂账 58 办）。验证链：守卫红（红证据 19:29:16 levels=[L4]）→ 出红 → 生成器
  幂等落库 → seeds 组 105/105 → seed:db --reset + seed:check clean → DB 探针
  （54 卡/51 link，15 卡 v1 全入库）→ 双门全绿。

- feat(seeds): **批57——spec 字典粉煤灰用途二值供货（账 57②）**——
  inspection_specs.json 66→68：P7（粉煤灰）+2 行「拌制砂浆和混凝土用」/「水泥活性
  混合材料用」（SP-OBJ-SP01-P7- 前缀，sort 1/2，source 记 GB/T 1596-2017 表1/表2
  用途）——manifest 按需供货走 specimen-config:import 管线（dry-run append=2 零旗标，
  append 通道不停人），1596 tech-req 29 行 spec 维度消费闭环。守卫：specimen-config
  加 P7=2 钉；seed:db --reset + seed:check clean → DB 探针 → 双门全绿。

- feat(seeds): **批54——GB/T 1346-2024 标准稠度用水量立码 IP-0638（账 54①，2026-11-19 人批队列）**——
  四面落库零删行：字典 +1（IP-0638，sort 638，unit %，method_text「按 GB/T 1346-2024」）+
  1346 挂链 +1（档 2→3）+ P1 junction +1（QUALIFIED，记录值参数）+ calc +3 manual 行
  （sort 130/140/150：8.3 试杆法基准法 P=mw/mc×100% / 9.3.3 调整水量法 30mm±1mm /
  9.3.4 不变水量式(1) P=33.4−0.185S，公式面全 remark LaTeX，挂账 58 接线时升级 formula 型）。
  calc 变体面同 IP-0006×176 先例：种子 3 行、DB PK 三键存活 1 行（8.3 主方法）。
  **账 54② 口径定谳（2026-11-19 人裁）：凝结时间判定分列（IP-0550/0551）/方法合并
  （IP-0001）——1346 不加分列 calc 行；JC/T 600 迁移欠条另批照此口径办。**
  验证链：守卫天然红 3（红证据 19:00:31）→ 出红 → 落库（生成器幂等，calc created_at
  漏键事故在案：首写 3 行无时间戳被 seed:db NOT NULL 拦下，git checkout 回 calc 单文件
  修复重落）→ 护栏改钉再红一轮正门（stash 回 HEAD 取真红，证据 19:04:24）→ 102/102 →
  seed:db --reset + seed:check clean → DB 探针 → 双门全绿。

- fix(seeds): **账 59——IP-0006 式(39) n2 注记修正（批CE4 转录错误，2026-11-19 人批）**——
  inspection_calculation_methods.json IP-0006（氧化镁，GB/T 176-2025 基准法）remark
  小段「（无分取时 n2=1）」→「（分取溶液体积无改变时按 n2=50 计算，如 250 mL 定容
  分取 5 mL）」——语料 6.11.3 符号释义原文「如分取溶液体积无改变按照 n2=50 计算」，
  「无改变」误读成「无分取」且数值 50→1。守卫先红正门（cement-surface-import 账 59
  describe 2 it，红证据 18:35:55）→ 种子修正 → 330/330 → seed:db --reset +
  seed:check clean → DB 探针 → 双门全绿。

- feat(seeds): **批CE8——176 化学分析 16 码 31 式 calc 转录 + IP-0568 合成行（账 1 收口，2026-11-19）**——
  inspection_calculation_methods.json +17 行（64→81，全 manual/formula=null/LaTeX 进
  remark/sort 125）：GB/T 176-2025 ×16（IP-0621~0636，基准法+代用法双面 31 式，
  逐式锚条款号+式号+dfrac 公式，总 dfrac=30）+ GB/T 1596-2017 IP-0568 总量三输入
  合成行（P1→P7 域，7.3 锚，SO3+不溶物+烧失量按 IP-0621/0622/0623 相加，测法争议
  以硫酸铜返滴定为准进 remark）。MED 旗标 2 处（处置=批立项人批方案，依据进
  remark）：IP-0623 式(37) OCR 减号缺失按 6.9.1 prose 归一为减号；IP-0627 式(69)
  OCR 分数线破碎按式(68) 平行同构复原。inspection_object_standards.json +1
  （OBJ-SP01-P7 × GB/T 1596-2017 TESTING，199→200，CE7 tech-req+本批试验 calc 行
  =真双链，白名单挂法同 JGJ 107-2016 先例）。验证链：守卫先行真红（evidence
  16:51:40）→ WRITE acceptedNew=17 rejected=0 medCount=2 → 护栏 97/97 →
  seed:db --reset + seed:check clean → DB 探针全中 → 双门全绿。挂账：formula 型
  运行时求值接线（58）/IP-0006 n2 注记出入（59）。
- feat(seeds): **批CE7——GB/T 1596-2017 tech-req 限值导面（账 56，2026-11-19 人看闸四处照判读+spec 维度照收口）**——
  inspection_technical_requirements.json +29 行（441→470，全 verified/automatic，
  source_hash=sha256 证据文本前 16 位十六进制）：表1 拌制砂浆和混凝土用 ×18（spec=
  「拌制砂浆和混凝土用」——细度 IP-0549 Ⅰ≤12.0/Ⅱ≤30.0/Ⅲ≤45.0、需水量比 IP-0219
  Ⅰ≤95/Ⅱ≤105/Ⅲ≤115、烧失量 IP-0218 Ⅰ≤5.0/Ⅱ≤8.0/Ⅲ≤10.0、含水量 IP-0565 ≤1.0
  （< 归一 ≤）、SO3 IP-0008 ≤3.0、游离钙 IP-0403 F≤1.0/C≤4.0、总量 IP-0568
  F≥70.0/C≥50.0、密度 IP-0074 C类≤2.6 g/cm³、安定性 IP-0002 C类≤5.0mm、活性指数
  IP-0221 ≥70.0）；表2 水泥活性混合材料用 ×10（烧失量 ≤8.0/含水量 ≤1.0/SO3 ≤3.5/
  游离钙同表1/总量同表1/密度 ≤2.6 全类/活性指数 ≥70.0/安定性 C类≤5.0）；6.4
  prose ×1（IP-0637 半水亚硫酸钙 ≤3.0%，conditions=干法或半干法脱硫工艺排出灰）。
  **维度设计**：品种→model（F类/C类，字典现行值）、等级→grade（Ⅰ/Ⅱ/Ⅲ 罗马字符）、
  用途→spec（4.2 实文二值）——spec 维度是表1 SO3 ≤3.0 vs 表2 ≤3.5 同键必撞的解法；
  同值跨 F/C 格子忠实转 model='' 不逐类展开。OCR 矩阵判读真源
  `_work/ce6-techreq-matrix.md`（29 行逐格锚注，6 MED 全 remark 旗标，人看闸
  2026-11-19 四值照判读收口：需水量比Ⅰ级95/烧失量Ⅰ级5.0/密度C类适用面+unit 分歧/
  表2 安定性5.0）。不导面：放射性（6.2 无数值）/碱含量（6.3 协商）/均匀性（6.5
  协商）/氯离子（1596 无此要求）。挂账：选择器 label 不含维度（溯源可辨性）、spec
  字典二值待 Step 4.5 按需供货。验证链：守卫先行真红（evidence 14:48:31，红线复演
  再证 14:55:30/15:00:29）→ 管线 WRITE acceptedNew=29 rejected=0 → 护栏 92/92 →
  seed:db --reset + seed:check clean → DB 探针全中（18/10/1 分流+SO3 按 spec+细度
  三级）→ 双门全绿。
- feat(seeds): **批CE6——GB/T 1596-2017 粉煤灰链面批（挂账 55，2026-11-19 人批四裁定全推荐项）**——
  inspection_parameters.json 字典 +1（IP-0637 半水亚硫酸钙含量，method_text
  「按 GB/T 5484」库外标注记，sort 637，全文件 635→636）；
  inspection_standard_parameters.json 挂链 +7（GB/T 1596-2017 × IP-0568 总量/
  IP-0008 SO3/IP-0403 游离钙/IP-0565 含水量/IP-0549 细度45μm/IP-0221 活性指数/
  IP-0637，1596 档 8→15，全文件 530→537）；inspection_object_parameters.json
  junction +5（OBJ-SP01-P7 × IP-0568/0403/0565/0549/0637 全 QUALIFIED——1596
  表1（续）/表2/6.4 均有真限值行，remark 记条款与限值，全文件 897→902）。
  **IP-0568「总量」真源实锚**：表1（续）/表2 F≥70.0/C≥50.0，试验方法 7.3 按
  GB/T 176 三组分相加——批CE5 新码 IP-0621/0622/0623 即三输入，CE5「转账 1596」
  账面闭环（calc 合成行归账 1 另批）。细度挂 IP-0549 专项码（7.1 条款自证，
  2026-11-19 人裁）；IP-0221 活性指数直接挂（calc/tech-req 面届时核语义）；
  均匀性（6.5）定性不立码（以细度最大偏差表征）；tech-req 表1/表2 限值导面
  （F/C×I/II/III 矩阵）另批。验证链：守卫先行真红（7 用例，evidence 13:15:33）
  → 种子三面 → 全量 995 过 → seed:db --reset + seed:check clean → DB 探针全中
  → 双门全绿。同步：nextjs 守卫两文件钉值（636/537/CE6 describe 三用例）。

- feat(seeds): **批CE5——176 化学分析未立码 16 参数族立码（挂账 53②③，2026-11-19 人批）**——
  inspection_parameters.json 字典 +16（IP-0621~0636 连号，sort_order==code 数字
  全字典零例外口径，名称「X含量」形/method_text「见对应标准条款」/unit %；
  二氧化硅/三氧化二铁/三氧化二铝/氧化钙/二氧化钛/氧化钾/氧化钠/硫化物硫/
  一氧化锰/五氧化二磷/二氧化碳/氧化锌/氟离子/水溶性氧化钾/水溶性氧化钠/
  水溶性碱——GB/T 176-2025 式(33)-(53) 结果参数族）；inspection_standard_parameters.json
  挂链 +16（176 档 7→23，全文件 514→530）；inspection_object_parameters.json
  junction +16（OBJ-SP01-P1 全 RESTRICTED，remark 逐码记公式条款号，全文件 881→897）。
  ② IP-0568（SiO2+Al2O3+Fe2O3 总量）定性**不导 176**——176 语料无「总量」条款
  （三组分各自式(35)/(36)/(37)），其真源=GB/T 1596 粉煤灰（method_text 自证），
  转账 1596 链批（HISTORY 挂账新条）；③ calc 公式转录不在本批（挂账 1 长CJK
  坏写防线，另批）；XRF 熔片族 式(81)-(92) 定性工具面不导（同批CE3 试剂标定逻辑）。
  验证链：守卫先红（10 用例断言红，evidence 11:02:39）→ 种子三面 → 守卫+全量
  992 过 → seed:db --reset 重浇 + seed:check clean → DB 探针 16/16/16 全中 →
  双门全绿。同步：nextjs 守卫两文件钉值（635/530/176档23/16码形状）。

- feat(seeds): **默认兜底卡表格化+更名（2026-11-19 用户裁定）**——
  inspection_param_interfaces.json code=default v1→2：「默认四格卡」→「默认卡」，
  config 四格（requirement/result textarea）→单行表格（技术要求 req_select +
  检验结果 input，通用兜底无域单位故检验结果不带后缀；showLabel false）；
  description 注记四格退役。表格化批护栏 tests/seeds/flat-card-table-form.test.ts
  末位追钉 default 用例（前批「default 兜底卡除外」清单随之收口）。三处测试
  内旧名引用同步更名（mock fixture/注释，receipts/data-entry）。

- feat(seeds): **批CE4——GB/T 176-2025 化学成分已立码三件收口（挂账 53①，2026-11-19 人批）**——
  inspection_calculation_methods.json +3（OBJ-SP01-P1 × 176-2025：IP-0006 氧化镁
  式(39)原子吸收基准/式(61)(62)EDTA 差减两分支 + IP-0385 不溶物式(32) +
  IP-0403 游离钙式(75)-(78)四代用法，均 manual、公式 LaTeX 进 remark，
  sort 113-115，全文件 61→64）；inspection_standard_parameters.json 挂链 +3
  （176 × IP-0006/0385/0403，档 4→7）；inspection_object_parameters.json junction
  +2（P1 × IP-0385 RESTRICTED（GB 175 限值 ≤0.75/1.5）/ IP-0403 QUALIFIED（无限值））。
  转义指纹在册：`10^6` 经占位符替换被吞成 `10\6`，repr 回验抓到后定点修复——
  LaTeX 上标 `^` 禁走占位符替换面。nextjs 同步：calc 护栏 61→64、挂链双守卫
  511→514（cement/rebar surface-import）。双门全绿（nextjs+shared EXIT=0）。

- feat(seeds): **UI 表格化改造批——参数界面七卡平铺→表格（2026-11-18 用户图示+裁定两则）**——
  inspection_param_interfaces.json 七卡 version 1→2：①cement-setting-time v2 表格
  （rows=2，列 初凝/标准要求/终凝/标准要求 (min)，req_select 逐行标准要求下拉，
  图示表头「凝结时间(min)」形状）；②六张单值卡（cement-chloride/alkali/so3/
  loss-on-ignition、concrete-elastic-modulus、soil-optimum-moisture）v2 表格 rows=1
  （技术要求 req_select + 检验结果 (单位) input）。裁定在案：评定列不做（GB 175
  氯离子行 max=null 技术要求面未拆，机判不成立——评定保留卡头右上角）；
  IP-0550/0551 初凝/终凝绑定拆分（机判拆分）另批；已有表格卡（soundness/fineness）
  未加 req 列属候选扩面。护栏测试随 nextjs 同批（flat-card-table-form）；
  seed:db/--reset 已浇 + seed:check clean + 双门全绿。
- fix(seeds): **参数去重批——RN 关联删四行通用/误挂码（2026-11-18 人裁两则）**——
  inspection_report_name_parameters.json 260→256 行：①RN-101 删 IP-0001（凝结时间·通用）/
  IP-0002（安定性·通用）——保留 specific 码 IP-0550/0551（初凝/终凝）、IP-0552/0553
  （沸煮法/压蒸法），用户裁定「保留带括号细分、删通用」；②RN-105-3（混凝土拌合用水）删
  IP-0004（氯离子·通用）——specific IP-0580（氯离子（拌合用水））是正主；③RN-110-1
  （防水卷材）删 IP-0044（延伸率·通用）——specific IP-0011 是正主。判定链源头核实：
  RN-105-3 三标准 tech_req 只挂 IP-0055（1 行）、RN-110-1 九标准零 tech_req——删除不孤立
  任何限值；RN-101×IP-0004（水泥氯离子，GB 175/3183/2015 限值在）保留不动。
  specific 码 interface link 缺面在案（水泥初凝/终凝/沸煮/压蒸四码现走通用采集卡回退，
  卡形状改造归 UI 表格化批另议），param-interface-link-coverage T1 钉的 IP-0001/IP-0002
  link 面未动。DB 面 --reset 重浇（常规浇不删行、seed:check 陈旧 4 行红→收口），
  seed:check clean + 探针 0 行余留 + 双门全绿。测试面零断言扰动（receiptFormParamFilter
  「17 项」仅注释随批校正为 14）。
- fix(seeds): **账 44 人裁收口——calc 228.1 双胞胎变体行删 null 孪生（2026-11-18）**——
  (OBJ-SP01-P2, IP-0086/0087, GB/T 228.1-2021) 各两行孪生（RN-102-2 vs null 报告名、
  remark JGJ 107 尾注、sort 异），灌库 dedupe（非空字段数多者胜）各丢 1 → seeds≠DB。
  人裁留 RN-102-2 行（现行行胜先例同向），删 null 孪生两行 → 63→61 行，dedupe 零丢，
  种子↔DB 全等面恢复。DB 实面零变化（被丢行本不在库）。护栏镜像随 nextjs 同批
  （calc-method-formula 2b 63→61/P2 15→13、consistency 锚 IP-0087 sort4→16、
  calc-method-gate steel_tensile ≥4→≥3）。
- refactor(contract): **tech_req DTO 摘 tenantId（2026-11-18 人裁账 49：tech_req 归全局共享、
  DB 无 tenant_id 列，契约面同步删字段）**——tsp/models/technical-requirement.tsp
  TechnicalRequirement 删 `tenantId: string`（含人裁注记，对照 2026-11-09 schema.ts:44-47）；
  generated/openapi/openapi.yaml required 列表+properties 同步（emit 重浇，仅该 model 三行）。
  本批范围=shared+nextjs（人裁）：nextjs gen-shared 重浇生成物+marker 刷至本 commit，
  两 dom 测试摘 tenantId 注水。**其余五后端现状留档暂不动**（fastapi/django/rails/go 落 ''
  占位、aspnetcore Generated 属性 null、spring 已摘字段——gen-shared 重浇时各自收链，
  详见 suite standard-gen HISTORY 挂账 49）。
- feat(seeds): **批M 砂浆域立域批——mortar 域键+锚五件+70-2009 calc 十一行导入（2026-11-18，五域大批次第五域收官）**——
  seeds 面两处：① inspection_calculation_methods.json +11（52→63 行），全
  algorithm_type=manual、formula=null 的 prose 计算面（公式 LaTeX 入 remark）：
  OBJ-SP01-P8 + OBJ-SP07-P13 × JGJ/T 70-2009 各 4（IP-0055 立方体抗压
  $f_{cu}=K\times N_u/A$——式体 OCR 塌缩按符号族面唯一复原、remark 明示，
  9.0.5 三试件平均超 15% 取中值入 conditions，修约 0.1 MPa / IP-0001×8.0.5
  贯入阻力 $f=N_p/A_s$ 与×8.0.6 凝结时间两试样平均 ≤30min / IP-0225×6.0.4
  分层度前后稠度之差 / IP-0223×4.0.4 稠度两次平均——后三者修约 1mm）+
  OBJ-SP05-P1/P4/P5 × 70-2009 各 1（IP-0296 拉伸粘结 $f_{at}=F/A$，10.0.8
  十试件平均 20% 逐次剔除有效≥6 入 conditions，修约 0.01 MPa）；修约枚举
  新增「修约到 0.1 MPa」「修约到 1mm」。② inspection_object_standards.json
  +4（195→199 行）：TESTING 机械补链（SP07-P13、SP05-P1/P4/P5 × 70-2009），
  judgment-link-snapshot 钉值 195→199 随批改。**判重键裁定**：calcMethodKey
  两键（param|std）实现漂移修正为三键（obj|param|std）对齐 DB PK——同参同标
  不同对象行（P8+SP07-P13 首撞）不再误判 skip；现行两键双占仅账 44 双胞胎
  （三键 PK 下合法多对象行）零扰动。零硬凑面（保水率式体孤「1」/抹灰·砌筑
  拉伸粘结挂链缺/表观密度 junction 缺/抗渗 PH0.1 双解/抗冻·收缩·含气量·
  吸水率·轴压链缺/SL/T 352-2020 语料不在库）→ HISTORY 账 48；批AD 零导面
  定性→账 47。域面/锚面在 nextjs 仓（同批提交）：semantic-dictionary.json
  增 mortar 域；standard-extract-anchors.json 增 mortar 五锚。
- feat(seeds): **批WP 防水域立域批——wp 域键+锚五件+16777/328.8 calc 五行导入（2026-11-18，五域大批次第三域）**——
  seeds 面一处：inspection_calculation_methods.json +5（52 行）：OBJ-SP01-P10-防水涂料 ×
  GB/T 16777-2008×3（IP-0045 固体含量 X=(m2−m0)/(m1−m0)×100——式体 OCR 塌缩按 5.2
  步骤+式中符号面转写、remark 明示，修约 1% / IP-0057 粘结强度 σ=F/(a×b) ≥3 试件
  平均修约 0.01 MPa / IP-0034 拉伸强度 T=P/(B×D) 5 试件平均修约 0.01 MPa）+
  OBJ-SP01-P10-防水卷材 × GB/T 328.8-2007×2（IP-0010 拉力 5 试件平均修约 5N /
  IP-0011 延伸率平均修约 1%——均 prose 计算面 manual 无公式体），algorithm_type=
  manual 全族，remark 逐行人工判读描述。挂链零新增（P10 三对象×TESTING 七标先前
  已在；两标全在 method 40 集）。零硬凑面（式(4) 公式体丢失/式(5)(7) 参数未立码/
  撕裂·剥离单位分叉/328.26 M 系符号面丢失）→ HISTORY 账 46。域面/锚面在 nextjs 仓
  （同批提交）：semantic-dictionary.json 增 wp 域（label 防水材料，terms 空数组
  起步）；standard-extract-anchors.json 增 wp 五锚（solid-content/bond-strength/
  tensile-strength/tensile-force-avg/elongation-avg，clauseKind=clause）。
- feat(seeds): **批B 砖砌块域立域批——brick 域键+锚六件+三方法标 calc 十行导入（2026-11-18，覆盖推进第 6 批）**——
  seeds 面一处：inspection_calculation_methods.json +10（47 行）：OBJ-SP01-P4 ×
  GB/T 11969-2020×4（IP-0189 干密度 ρ0=M0/V×10⁶ 修约 1 kg/m³（语料 kg/m² OCR
  误置注记归一）/ IP-0055 抗压 fcc=P1/A1 修约 0.1 MPa / IP-0056 抗折
  ff=PL/(bh²) 修约 0.01 MPa / IP-0195 抗冻强度损失 Fm 式(17)）+ GB/T 2542-2012×3
  （IP-0055 抗压 R=P/(L×B)——式体 OCR 塌缩按 7.6.1 符号面转写、remark 明示 /
  IP-0059 吸水率 W24 式(6)+W3 式(7) / IP-0195 抗冻 Pm 式(3)+Gm 式(4)）+
  GB/T 4111-2013×3（IP-0055 附录 A 直测面修约 0.01 MPa（正文芯样推定族 B.5
  不导另注）/ IP-0059 吸水率式(7) 修约 0.1%（块材三件平均 1%）/ IP-0195 单块/
  平均损失率式(12)/(13) 修约 1%），algorithm_type=manual 全族，remark 逐行
  LaTeX 人工判读描述。挂链零新增（P4×三标 TESTING 先前已在；三标全在
  method 40 集）。域面/锚面在 nextjs 仓（同批提交）：semantic-dictionary.json
  增 brick 域（label 砖与砌块，terms 空数组起步——域零卡模板禁倒挂）；
  standard-extract-anchors.json 增 brick 六锚（density/compressive/flexural/
  frost-strength-loss/frost-mass-loss/absorption，clauseKind=clause 照三标
  block_type 实测）；锚/字典期望测试先红后绿（phase lock 正门取证）。
  零硬凑面（11969 劈裂抗拉/轴心抗压/弹模/干燥收缩/碳化等 + 2542 体积密度/
  孔洞率/饱和系数/泛霜/石灰爆裂等 + 4111 含水率/相对含水率/块体密度/空心率/
  B.5 芯样族）=新 IP 码面，转账 45。
  seed:db 重浇 + seed:check clean（dropped 2=账 44 既知）+ DB 探针 P4 十行
  全实；双门绿。守卫计数 37→47（真红 1 条在案；护栏批改顺序教训入账——
  见 HISTORY 教训 7）。兄弟仓同步清单：nextjs（域/锚 JSON+两测试文件+
  守卫计数随批改同批提交）；react/vue 零改动（种子唯一源无镜像回写）。

- feat(seeds): **批S2 土工域立域批——soil 域键+锚三件+GB/T 50123-2019 calc 两行导入（2026-11-18，覆盖推进第 5 批）**——
  seeds 面两处：inspection_calculation_methods.json +2（37 行）：OBJ-SP01-P9 ×
  IP-0226 最大干密度 / IP-0227 最优含水率 × GB/T 50123-2019，algorithm_type=manual，
  rounding=修约到 0.01 g/cm³ / 0.1%，remark 击实曲线族 LaTeX（13.4.2 式
  $\rho_d=\dfrac{\rho}{1+0.01w}$ + 13.4.4 峰值点纵/横坐标判读 + 补点试验条款；
  语料 g/cm² OCR 误置注记归一）。IP-0228 压实系数零硬凑（50123 无算式面，
  该面在验收规范）；JTG 3430-2020 侧击实三行先前已在（同键不同 std 不撞）。
  挂链零新增（P9×50123 TESTING 先前已在；50123 已在 method 40 集）。
  域面/锚面在 nextjs 仓（同批提交）：semantic-dictionary.json 增 soil 域
  （terms 空数组起步——域零卡模板禁倒挂）；standard-extract-anchors.json 增
  soil 三锚（13.4.1/13.4.2/13.4.4，clauseKind=clause 照 50123 语料 block_type
  实测）；锚/字典期望测试先红后绿（phase lock 正门取证）。
  30+ 其余方法扩面=新 IP 码面设计（junction/树镜像），转账 43。
  seed:db 重浇 + seed:check clean + DB 探针 2 行干净；双门绿。
  搭车发现：calc 种子 (P2,IP-0086/0087,228.1) 双胞胎变体行（他批已提交树内件，
  dedupe 各丢 1）→ 挂账 44。兄弟仓同步清单：nextjs（域/锚 JSON+两测试文件+
  守卫计数随批改同批提交）；react/vue 零改动（种子唯一源无镜像回写）。

- feat(seeds): **批CE2 水泥方法标批——GB/T 8074-2008 比表面积 calc 单行导入（2026-11-18，覆盖推进第 4 批）**——
  inspection_calculation_methods.json +1（35 行）：OBJ-SP01-P1 × IP-0548 ×
  GB/T 8074-2008，algorithm_type=manual，rounding=保留至 10 cm²/g，remark
  勃氏透气对比式族 LaTeX（式(2)-(7) $S=S_s\dfrac{\sqrt{T}}{\sqrt{T_s}}$ /
  η 粘度修正 / 空隙率因子 / 密度比 + 式(1) m=ρV(1-ε) + 7.3 空隙率
  PⅠ/PⅡ 0.500±0.005、其他 0.530±0.005 + 8.4.1 修约面）。挂链零新增
  （P1×8074 TESTING 先前已在；三标全在 method 40 集，白名单不动）。
  范围定性：GB/T 208 密度 / 2419 流动度参数码不在 P1 链→立码候选挂账
  36/37（账 29 族）。抽端转义纪律落地首例（Write 工具+chr(92) 构造，
  批R3 heredoc 指纹应用，一次干净）。
  seed:db 重浇 + seed:check clean + DB 探针干净 + 种子字节复核
  （TAB: False / `\sqrt` 字面在）。兄弟仓同步清单：nextjs（守卫计数随批改
  同批提交）；react/vue 零改动（种子唯一源无镜像回写）。

- feat(seeds): **批R3 钢筋方法标批——GB 13788-2024 重量偏差 calc 单行导入（2026-11-18，覆盖推进第 3 批）**——
  inspection_calculation_methods.json +1（34 行）：OBJ-SP01-P2 × IP-0153 ×
  GB 13788-2024，algorithm_type=manual，rounding=按 YB/T 081 修约，remark
  LaTeX 式(3)（$W=\dfrac{M-(L\times m)}{L\times m}\times100\%$，符号 M/L/m
  全按 7.5 条实文）+ 表4 取样挂面。挂链 +1：P2×GB 13788-2024 TESTING
  （JUDGMENT 链先前已在，真双链成形）。范围定性（七标准语料实测）：232/2651/
  2653 零导面；21839 公式面归账 1 公式转录批族；42901 滑移行语义重复不导（账 34）；
  JGJ/T 27 立码候选（账 35）；13788 表2 矩阵 OCR 塌缩等 PDF（账 33 RA-13788-1）。
  挂账总账 32→35。抽端转义事故修复在案（bash heredoc 吞反斜杠→TAB 进种子，
  Edit 工具修复+重浇，指纹入 HISTORY 教训段候选）。
  seed:db 重浇 + seed:check clean + DB 探针（remark 无 TAB、`\times` 字面在、
  J/T 双链齐）。兄弟仓同步清单：nextjs（守卫随批改同批提交）；react/vue 零改动
  （种子唯一源无镜像回写）。

- feat(seeds): **计算方法备注批——33 行备注换标准计算方法说明（含公式，md+LaTeX；2026-11-18 用户需求「备注里面写md计算方法说明（包括公式）」）**——
  inspection_calculation_methods.json 全 33 行 remark 逐行转写（updated_at
  2026-11-18）：公式行 LaTeX 化（GB/T 176 式 27/30/31/42-44/66、50081 抗压/
  抗折/劈裂/弹模、17671 式 1/2、1345 式 1、28900 式 10、JGJ 52 筛余、JTG
  3430 压实度等），manual 行换标准判读/判定方法说明（1346 凝结时间读数节
  奏/雷氏夹增值判定、28900 弯曲人工判定、50082 逐级加压+P=10H−1）；剔除
  规则/尺寸换算系数/修约全按条款实文。**公式转录坑在案**：语料公式块 OCR
  碎化（分式压平/下标丢失/LOI→LOD），纯机器转录必错——本批=语料锚定+
  人工转写+差异表人批（calc-remark-merge.py dry-run 默认、33/33 命中、
  calc-remark-diff-report.md 人批 2026-11-18 用户批「批准，照表写入」）。
  JTG 3430-2020 三行语料外（语料 0 块），人工转写并注记「语料外人工转写」
  待语料补齐另批校正。消费面：nextjs MarkdownRemark 已在（本批前收官），
  列表列/弹窗预览直接渲染公式。兄弟仓同步清单：nextjs（同批收尾提交）；
  react/vue/angular/RN 镜像批挂账不变。
  seed:db 重浇 + seed:check clean（dedupe 2 variant 行=PK 粒度常态）+
  DB 探针 27/31 行带 $ 公式。

- fix(seeds): **表格化批子批 3——15 张 series 卡换表格形 version+1（对照表人批 2026-11-18，用户原话「标准导入时尽量用表格界面」）**——
  inspection_param_interfaces.json 15 行 config 换表格形（version+1、
  updated_at 2026-11-18）：焊接抗拉/弯曲（=模板输出逐字节深等）、接头
  agt/residual（simple_avg 均值）、水泥抗压/抗折（=模板输出，rows 6/3 +
  area/span/width 协议常数）、混凝土/砂浆抗压（rows 3 + area 22500/5000）、
  抗渗（permTable rows 6 渗水压力/渗水情况 select）、劈裂抗拉（splitTable
  rows 3 manual 面）、土工击实（compactionTable rows 5）、压实度环刀/灌砂
  （maxDryDensity 留表外 number + degreeTable rows 6 文本量 input_text 列
  - showMaxDensityColumn params）、细度（finenessTable rows 2）、安定性
    （soundnessTable rows 2 无 computed）。**config.computed 全部原样保留**
    （引擎/verdict/record JSON 形状不变），列键=旧 series 键消费面零波及。
    空 params {} 一律删键（parseFormSchema 缺省 {}）。模板消费 4 行（焊接×2
    +水泥×2）与 card-templates 模板输出逐字节深等（护栏测试锚）。
    _work/tableize-15-interfaces.py 过程件留档（确定性变换防长 CJK Write 退化）。
    兄弟仓同步清单：nextjs（表格形模板/resolver/测试同批收官）；react/vue
    镜像批挂账不变（镜像 renderer 尚不支持 input_text/列 defaultValue）；
    angular 生成快照归 angular 镜像批。

- fix(seeds): **参数界面标题与内容一致化三行（2026-11-18 用户裁定）**——
  inspection_param_interfaces.json 三行换版：①rebar-mech-elongation v2→3
  名「断后伸长率+最大力总伸长率」→「断后伸长率」（Agt 半 2026-11-10 已拆分
  至 rebar-mech-agt，标题剔「+」陈尾，描述同步）；②rebar-mech-yield-ratio
  v2→3 名「强屈比+超强比」→「强屈比」（超强比半已拆至 rebar-mech-super-ratio，
  描述同步）；③rebar-mech-connection-tensile v3→4 断裂位置由表外独立
  select_series 并入表格 select 列（用户裁定「断裂位置作为表格列放在上面的
  表格不是正好」；mode:select+列级 options=2026-11-11 弯曲卡先例；键
  fractureLocations/存储形状 string[] 不变——algorithms/rebar-mechanics/
  报表模板 srecord 源全按键读，消费面零改动；模板 steel_tensile 屈服卡共用
  面不动，本行维持超模板手维护姿态）。护栏面：card-templates/assembler
  深等的是 config 非 name——改名零波及。seed:db 重浇 + seed:check clean。
  兄弟仓同步清单：nextjs（预览测试标题断言同批改）；angular 生成快照
  inspection-param-interface.json 仍持陈名——归 angular 镜像批（挂账）。

- feat(contracts): **specimen_count 归属迁移 Phase 3——calc 表删列收官**（tsp→
  openapi→DB 全链摘除）——契约：tsp/models/calculation-method.tsp 三 model
  （CalculationMethod/Create/Update）删 specimenCount，openapi.yaml 再生（0 命中）；
  DB：src/db/schema.ts 列删 + drizzle/0011_glossy_mandroid.sql（单条
  `DROP COLUMN IF EXISTS`，lab_dev+lab_test 均应用，列+not_null CHECK 双消）；
  种子：inspection_calculation_methods.json 33 行全摘键（diff 干净 33 删），
  inspection_param_interfaces.json remark 措辞同步（「组数由界面 schema rows 驱动」）；
  文档：docs/functions/function-tree.md M06.F05.I03 删「specimenCount 默认 1」。
  管线宿主侧（nextjs 同批）：A 档源改语料锚直读（assembler rowsOrThrow/countOrThrow
  fail-fast、6 锚 target 改 param_interface.count、calc-method-gate sanity 面退役
  12 键键集失配 throw）、calc 页 UI 摘除试件数量列与表单字段。contract-test 同步：
  全量断言审计零命中（specimen_count 无任何断言引用）——本批无测试面改动，按
  CLAUDE.md §2 记录清偿。seed:db 重浇 26 表 + seed:check clean；DB 探针 31 行
  （33−2 dedupe 常态）12 列无 specimen_count。兄弟仓同步清单：react/vue——
  SDK 契约删列再生 + inspection-capability 同款 UI 适配，随镜像批（徽标+列修复+
  Phase 2 回退链回放）一并回放，本批未动。

- feat(seeds): **specimen_count 归属迁移 Phase 1——12 参数补卡批**（2026-11-17
  人裁「按迁移序走：先补 interface count 面」）——审计定性：calc 表
  specimen_count 已成陈旧副本（DIFF 参数 live 用 interface 值；钢筋族 table+rows
  早已配齐），真缺口 = 14 参数无挂卡（无卡不在录入流）。本批 12 interface +
  12 link append（IP-0003 胶砂强度 / IP-0056 抗折强度 与 cement-compress/
  flexural 全量 links 对账：cement-compress 挂 IP-0556/0558、cement-flexural
  挂 IP-0555/0557，IP-0003/IP-0056 疑似新旧重复，排除待人裁）。卡形状：单值
  number 卡（凝结时间初凝/终凝、氯离子/碱/SO₃/烧失量、弹性模量、最优含水率）+
  series 卡（安定性 ×2、细度 ×2+simple_avg、接头延伸率/残余变形 ×3+simple_avg、
  劈裂 ×3）。护栏测试 tests/seeds/param-interface-link-coverage.test.ts 4 用例
  （T1 迁移锚先红后绿 / T2 零悬挂 / T3 series count+table rows 全覆盖不变量 /
  T4 裁值与 calc 行一致）4/4 绿；seed:db 重浇 27→39 interface / 24→36 link；
  seed:check clean；DB 探针全对。兄弟仓同步：react/vue 零改动（种子唯一源
  shared，无镜像回写）。

- feat(seeds): **账 6 三部解禁批（TB 10424-2018 / TB∕T 3275-2018）tech_req +35**——
  seeds/inspection_technical_requirements.json 406→441（10424 细 10+粗 5 /
  3275 细 12+粗 8；码形 TB∕T 全角 U+2215 对齐字典与挂链；grade 分档 <C30/C30~C45/≥C50
  首批入 tech_req，档位序由 3275 表头列序+两标值序互证+单调性三重支撑）；
  挂链零新增（四组 obj×std JUDGMENT 三键全在 skip）。**挂账**：账 27 RA-TB1
  （10424 硫化物乱码/压碎指标乱码/针片状塌缩/石粉MB 塌缩/级配表）；账 28 RA-TB2
  （3275 石粉MB 三档结构不符/表7/9/10 矩阵）；账 29 无参数面（粗骨料链缺
  吸水率/硫化物/氯化物/有机物 参数四行+紧密空隙率语义变体+岩石抗压强度≥1.5倍
  +云母——参数链扩容批候选）；账 30 < 界符面（碱活性 6 行+10424 预应力坚固性
  <5%——comparison "<" 枚举扩展批：管线 COMPARISONS/判定端/展示面/DB 四处同步）；
  账 31 limitKey 面（冻融吸水率 ×2+3275 预应力坚固性 3 行被 limitKey 不含
  conditions 批内互吞——limitKey 扩列批另立）；账 32 JTG 3420-2020（方法规程
  零 tech_req 面，calc 公式转录归账 1 专门批）。术语映射两处 remark 在案
  （氯化物→氯离子 IP-0004 / 机制砂→人工砂 IP-0181）。守卫先行出红（cement
  441/rebar 441 两计数断言 L4 真红）→ --write → phase --to green 正门消费。
  seed:db 重浇 441 行 + seed:check clean；DB 探针全对（15/20 拆分、针片状三档
  grade 行、挂链 7 条 JUDGMENT）；双门绿。兄弟仓同步：react/vue 零改动
  （种子唯一源 shared，无镜像回写）。

- feat(seeds): **批AG 骨料组批首行导入（GB/T 14685 粗骨料表观密度）**——
  seeds/inspection_technical_requirements.json +1（OBJ-SP01-P3-粗骨料 × IP-0177
  ≥2600 kg/m³，14685 §6.7 pg=10，verified/automatic；OCR 上标³误读为²，单位取
  参数链 IP-0177 声明 kg/m³）；seeds/inspection_object_standards.json +2
  JUDGMENT 补链（细骨料×JGJ 52 / P5×GB/T 50082-2009——既有缺链随批归一；新行
  挂链三键 粗骨料×14685 JUDGMENT 已在 → skip）。挂账：RA-AG 族（14684 表1/3/4/5/6/7/8
  - 14685 表1/2/3/4/5/7/8/9 矩阵限值 OCR 塌缩不导，解锁=原版 PDF 锚定）+
    RA-J52（JGJ 52-2006 语料碎片化灾难级——页面重复/语序打乱/条文说明混正文，整
    标准不导，解锁=语料重灌或 PDF）；细骨料 prose 有值无参数四例不硬凑（细度模数
    §6.1.2 / 机制砂片状 §6.7 / 堆积密度 ≥1400 §6.8 / 不规则颗粒·岩石抗压强度
    粗骨料侧）。lab_dev 重浇 seed:check clean；DB 探针全对（406/194）；双门绿。
    兄弟仓同步：react/vue 零改动（种子唯一源 shared，无镜像回写）。

- feat(seeds): **批R2 JGJ 107-2016 calc 三行导入（钢筋机械连接 prose 面）**——
  seeds/inspection_calculation_methods.json +3（OBJ-SP01-P2 × IP-0087
  steel_tensile sp=3 formula=ROUND_HALF_EVEN 复用现行引擎白名单串 / IP-0154
  simple_avg sp=3 / IP-0151 simple_avg sp=3，全部 report_name_code=null 不扩 RN 面）；
  seeds/inspection_object_standards.json +3 TESTING 补链（P2×JGJ 107-2016 真双链
  J+T 成形 / P2×裸 GB/T 28900 / P5×GB/T 50082-2009——后两枚为 REQ-2026-039 T3
  collectLinkPairs 扫全行暴露的既有缺链，账 21 前置护栏验证码均在字典在册，随批
  归一）。挂账：JGJ 107 表3.0.5/表3.0.7 限值矩阵 OCR 错列塌缩不导（RA-J1/J2，
  解锁=原版 PDF 锚定）；28900 IP-0151 手工法行（specimen_count 未规定不硬凑）；
  IP-0097 不在 P2 对象链不硬凑。guard 随批改：挂链总数 189→192 / calc 绝对计数
  30→33(P2 11→14) / TESTING 面白名单 3→4(+JGJ 107-2016)+50082-2009 版本错位例外。
  lab_dev 重浇 seed:check clean（dedupe dropped 2 variant rows=PK 粒度常态）；
  DB 探针 3 calc 行+4 链全对；shared/nextjs 双门绿。兄弟仓同步：react/vue 零改动
  （种子唯一源 shared，无镜像回写）。

- feat(seeds): **REQ-2026-042 码表清洗（T2.5）**——「——」占位行统一不增加（照
  2026-11-15 既裁「占位归渲染层」）：models/specs/grades 三表共删 23 行；名称去
  「（seed 补全）」注水后缀：5 文件 13 行归正，其中 grades 2 行（'42.5'/'P6'）去后缀
  后与同项目规范行真重复整行删。执行件=`_work/clean-catalog-seeds.py`（确定性变换，
  重跑逐字节一致）。终态行数 models 118 / specs 66 / grades 344 / brands 95 /
  interfaces 104。lab_dev `--reset` 重浇 + seed:check clean。兄弟仓同步清单：
  saas-identity-platform-shared（REQ-2026-042 T1 菜单种子已同批落地 dfd7f09）；
  lab-management-system-nextjs（T3 维护页另 commit）；react/vue 镜像另批挂账。

- fix(seeds): **catalog 4 表退出 SSO 镜像**（2026-11-17 人裁：码表平台级全局字典，无 tenant
  列、端点无租户过滤——镜像副本对任何登录形态同可见，只产生成对重复行）。live 实证：
  等级维护页水泥 grades 每行 ×2（`GR-…-20` + `GR-…-20-sso` 同 sort_order 成对，
  lab_dev catalog 4 表共 648 条 -sso 行）。`seed-db.mjs` SSO_MIRROR_TABLES 删
  brands/models/specs/grades 四目（业务 4 表租户镜像不变）；测试翻转
  tests/seed-db.test.ts「catalog 表仅 code 加后缀」→「catalog 4 表不镜像（返回 null）」。
  lab_dev `seed:db --reset` 重浇后归零（水泥 grades 20→10 行，业务镜像 samples 210
  完好），seed:check clean，shared/nextjs 双门绿。兄弟仓同步：无（灌库转换层单源
  lab shared；saas 家族 seed-db.mjs 无 mirror 特性；lab_test 不灌镜像面不受影响）。
  遗留：lab_prod 若曾带镜像 env 灌库同样存 -sso 码表行，prod 重浇另批（动远程库先过
  prod 政策）。

- fix(seeds): **REQ-2026-041 报告名称↔标准挂链洗链收官（T-2/T-4）+ REQ §6/§3 勘误回填**——
  `inspection_report_name_standards` 洗链（shared 78b1750+dd6eaf2）：A 组检验依据假腿
  42 删（43 行规则 −RN-110-3 移出翻转）+ RN-110-3 GB 50208-2011 T→J 翻转（裁 #9）+
  B 组判定依据 method 错挂 5 换裁（105-2→GB/T 50081-2019 / 108-2→GB/T 25181-2019 /
  109-1/2/3→JTG 3430-2020，裁 #7/#8）+ C 组 RN-103-5 删错挂 J（GB/T 14684-2022 砂
  产品标准，裁 #9），终态 135→**92 行**（TESTING 107→**64** / JUDGMENT **28**）；
  白名单 T 腿 10 保留（实况分布 **50081×4 + JGJ 52-2006×5 + 3430×1**——3430 T 腿仅
  RN-109-1 一条，REQ §3 勘误注记随本 commit）；J 缺失锚 {RN-103-5, RN-104-3}
  （REQ §5 人裁挂账）；J≤1 不变式全绿。护栏 +2（tests/seeds/
  report-name-standards-links.test.ts：①J 腿 obj 链 JUDGMENT 背书，
  JUDGMENT_BACKIN_EXCEPTIONS 钉 RN-105-3|GB 55008-2021 单条例外——REQ §6 勘误回填：
  「现状 J 腿逐个核过全满足」不成立，归一挂账拌合用水域覆盖批人裁三案
  （补链/换挂/删挂）②T 腿 ∈ method 40 锚 ∪ 白名单 3 条）。红绿证据：入红
  evidence_at 2026-11-17T07:51:58+0800 → gate L4 红（两断言 6 J 无背书+43 T 假腿）
  → phase.py --to green 07:52:51 → 全门绿。DB 收口（nextjs 侧 T-3，零代码零测试
  改动）：seed:db --reset 重浇 lab_dev（92 行）→ seed:check clean → psycopg 探针
  15 断言全过 failures=0 → 全量 vitest 926 passed/1 skipped 与 REQ-040 基线全等 →
  双门 gate exit 0（报告 shared `.superpowers/sdd/2026-11-17-req041-rn-wash/
task-T3-report.md`）。
  contract-test 硬约束 §2 核查无命中（read 面 items/total drop、写面自建
  per-target fixture，零种子行数/行内容钉死）。挂账：react/vue 等消费仓 junction
  消费面镜像另批（standard-gen HISTORY 账 23）；RN-105-3 归一随拌合用水域覆盖批
  人裁三案（账 23①）；RN-110-1 版本错位归一入账 21 扩面。**兄弟仓同步清单**：
  react——报告名称维护关联聚合 / 接样表单标准候选随洗链 role 面镜像核对（账 23③）；
  vue——同 react（账 23③）；其余后端栈 junction 字典消费面另批核对（账 23③）；
  shared 本体零待回放。

- docs(req): **REQ-2026-040 加载态统一收官登记**——行为标准
  `docs/requirements/REQ-2026-040-loading-state.md`（§2 裁定 / §3 规约 / §4 面清单）
  本批落地 nextjs（T1-T7 收口，2026-11-17）：A 组 8 面 B6 翻转（`loading &&
list.length === 0` 保旧行为 → loading 真值门控）+ B 组 9 面补门控 + C 组锚性质
  校验 + 三 store（sample/receipt/contract）loading 初始值翻转 + 核对面清单收口
  （TechnicalRequirementList 下拉源 / CategoryDictList 树源 / FlowStagePage 可撤回
  子表 / contracts 在位恢复 / ReceiptFormModal 三来源错误条）。台账 README 状态行
  改「已上线（2026-11-17，nextjs T1-T7 收口双门绿；react/vue 镜像挂账另批）」。
  双门绿（shared+nextjs gate exit 0）。**兄弟仓同步清单**：react——A/B 组加载态
  镜像 + store 初始值翻转 + dom 测试移植（standard-gen HISTORY 账 22）；vue——
  同 react（账 22）；shared 本体零待回放（本批 shared 无代码改动，仅文档）。

- fix(seeds): **REQ-2026-039 技术要求页判定挂链（role=JUDGMENT）过滤与假链清洗**——
  inspection_object_standards 一轮 17 条假 JUDGMENT 链清洗（16 删 1 翻转 GBJ 82-85@P5
  →TESTING，REQ §4 人批件）+ §5 判定行缺链补 2（GB/T 200-2025@P1 /
  GB/T 20065-2016@P2 各 +1 JUDGMENT）+ 二轮 TESTING 面镜像错挂 30 删 2 翻转
  （GB/T 21372-2024@P1 / GB/T 51003-2014@P7 →JUDGMENT）+ calc 行 4 迁 1 删
  （REQ §8 人批件，随迁 inspection_calculation_methods 种子），终态挂链 219→189
  （TESTING 83 / JUDGMENT 106）/ calc 31→30（shared 77efdcc 一轮 / 4a7f6bd 二轮 /
  f29abdb SP-SMK-001 专项 smoke 种子行删除）。护栏测试在消费仓 nextjs
  （tests/seeds/judgment-link-snapshot.test.ts：判定行⇒JUDGMENT 不变量含 2 版本错位
  显式例外钉锚 / 快照锚 EXPECTED_JUDGMENT_STANDARDS 106 对同源导出 / TESTING 链
  零 verdict 不变量，全绿）。DB 收口（nextjs 侧）：seed:db -- --reset 全量重浇
  lab_dev（二轮含删行，常规浇不删孤儿链）→ seed:check clean；psycopg 探针 7 项全过
  failures=0（总行 189 / GBJ 82-85@P5 翻转 / 17 假链零 JUDGMENT 残留 /
  GB 175-2023@P1 仅 JUDGMENT / 2 补链在 DB / DB JUDGMENT 集合=锚 106 对逐位等价 /
  specialties 零 SP-SMK* 且总行 9，报告 nextjs `_work/req039-probe-report.txt`）。
  双门绿（shared+nextjs gate exit 0）。挂账：react/vue 树过滤镜像与其余后端栈字典
  消费面另批（standard-gen HISTORY 账 20）；JGJ 52 / GB/T 50082 / GB/T 28900 版本
  错位归一另批（账 21，ensureObjectStandardLinks standards-存在性护栏随下次导入批
  前置）。**兄弟仓同步清单**：react——技术要求页树 JUDGMENT 过滤+计算方法页 TESTING
  过滤镜像（账 20）；vue——同 react（账 20）；其余后端栈（springboot/aspnetcore/
  fastapi/rails/kotlin/laravel/go/django）——inspection_object_standards 字典消费面
  role 语义另批核对（账 20）；shared 本体零待回放。

- feat(seeds): **钢筋组导面批——三部标准 tech_req +129 行（种子 284→413）+ 搭车修 HF-1~5（删 8/改 21，终态 405）+ 字典 +23 码（596→619）**
  （四批规划第二批，三裁纪律同批水泥导面；plan `docs/superpowers/plans/2026-11-16-rebar-domain-surface-import.md`，
  shared 提交 7811850 字典 / faf7a86 sort_order 修正 / 8c89b7e 技术要求+搭车）。
  三部明细（OBJ-SP01-P1，语料 dump `_work/surface/GB_1499.1-2024.txt` 等三份为真源，禁再打 Weaviate）：
  **GB 1499.1-2024 +11**（终态 19=8 旧+11 新）/ **GB 1499.2-2024 +109**（终态 188=79 旧+109 新，
  搭车删 8 后 180）/ **GB/T 20065-2016 +9**（终态 29=20 旧+9 新）；管线
  `tech-req:import --domain rebar --write` acceptedNew=129 / rejected=0 / medCount=87
  （flag 面 HIGH 42 / MED 87，旗标行 remark 留痕进人看闸）。
  字典 +23（IP-0598~~IP-0620，照批 200 形状；faf7a86 修正 23 新码 sort_order 对齐
  code 序号 IP-0598→598…IP-0620→620，纠正抽取端 per-std 尾段分配）。
  **管线 enrich 语义落库实证**：IP-0605 ≥0.055/≥0.060/≥0.065 → min_value 0.055/0.060/0.065
  （string 行同样回填，IP-0597 先例同款）。**三冲突+flag 行 remark 留痕**：Si 0.80 dump 为准
  （gap 报告 0.55 冲突）/反弯 D+1d 推导链/HRB600 合并格继承/疲劳应力范围 195 MPa；
  20065 疲劳两行人裁形状：IP-0103 8.4.2 target=`2×10^6 次循环 0.7Fm～(0.7Fm+Fr) 不断裂`、
  value_type=string+judgment_mode=manual（字典单位 kN 不适用，选择性协商项入 remark）。
  **搭车修 HF-1~5**（人看闸 2026-11-16 过目；删 8/改 21）：HF-1 删 7 条 clause='' 草稿行
  （IP-0086/0087/0150/0151/0559/0560，8 键判据）+删 IP-0153 clause=表4 Φ6~~12 min/max 空值
  同键 dup 1；HF-2 IP-0151 1499.2 存活 9 行 min_value 回填（普通 5 行 7.5 / E 4 行 9.0，
  零 null）；HF-3 含于 HF-1 清单（IP-0559/0560 brand=HRB400 草稿 2 行随删）；HF-4
  IP-0559/0560 ×8 remark 逐字订正（实测强屈比 Rm/ReL ≥1.25 / 实测超强比 R°eL/ReL ≤1.30，
  小数落 expression 注记 V014 挂账）；HF-5 1499.1 IP-0086/IP-0150 clause=表6 remark 补注记
  （Rp0.2 / 出厂检验时准许采用A / 仲裁检验时采用A / Agt/A 替代方向已对 dump 原文复核），
  值面零动。**HISTORY 账 9 随批收口**：6 组 8 键全等真重复（curated×抽取 disagreement）
  的 curated 草稿行随 HF-1 删行出局、文档抽取行存活——全库 405 行 8 键唯一（护栏断言
  即收口证据）；⚠ 消费点注记：DataEntryPage specStandardYield IP-0086 唯一 verified 行
  随裁定翻转为文档抽取行（≥300 MPa HPB300）。
  挂账 8 条（RA-D1~~D8，逐条缺口+解锁条件见 nextjs `_work/surface/rebar-deferred.md`，
  总账见 standard-gen HISTORY 账 19）：RA-D1 20065 表3 断后伸长率 A 五档 OCR 残缺 /
  RA-D2 20065 表2 外形尺寸逐档矩阵错序 / RA-D3 20065 松弛四行继承未逐格核（与 RA-D1
  同次解锁）/ RA-D4 1499.1 5.4.2 盘条交货批量面不导（硬约束 4 裁定）/ RA-D5~~D7 1499.2
  表3 内径 11 档+横肋高 13 档+横肋间距 15 档 OCR 错位 / RA-D8 1499.1 表3 Φ28~~40 档
  dump 缺失（语料块截断，人裁不猜测）。
  DB 收口：seed:db **--reset 全量重浇**（本批含删行+改键搭车，常规浇必留旧键孤儿——
  批水泥/批 1 同款指纹：改键搭车唯一收口=--reset，dev 库专用）→ seed:check clean
  （calc 面 dropped 2 = PK 粒度常态）。lab_dev 探针 12 项（psycopg UTF-8 落盘）：
  tech_req 总面 405、三部 19/180/29、DB↔种子 23 字段多重集深等、IP-0151 9 行
  7.5/9.0 零 null、IP-0152 表7/page 11/D=5d、IP-0153 Φ6~~12 表4/page 9/-5.5/5.5 唯一行、
  搭车删行零残留（三部内 clause 空面清零）、HF-4/5 remark 逐字在册、疲劳 string/manual
  行+195 MPa remark 在册、IP-0605 enrich ×3、字典 619+23 新码在册、绑定面 511 零触碰
  （per-std 6/7/0）、8 键全库唯一。双门绿（shared+nextjs exit 0）。同步清单：
  **react/vue 零改动**（本批只动 shared 种子+字典+nextjs 护栏，消费仓无代码面变化）；
  nextjs CHANGELOG 同批条（护栏消费侧）。

- feat(seeds): **水泥组导面批——三部标准 tech_req +76 行（种子 208→284）+ 字典 +2 码（594→596）+ 在库 5 行搭车修**
  （2026-11-16 人裁三裁：①按域分四批（水泥组/钢筋组/骨料组/方法标），本批为首；
  ②HIGH 直解全导、MED 双证过照导（旗标进人看闸）、LOW/双证失败挂账不导；
  ③疑点随域批搭车修。plan `docs/superpowers/plans/2026-11-16-cement-domain-surface-import.md`，
  shared 提交 fd71251 字典 / d3d39dd 技术要求）。
  三部明细（OBJ-SP01-P1，语料 dump `_work/surface/GB_175-2023.txt` 等三份为真源，禁再打 Weaviate）：
  **GB 175-2023 +53**（终态 58=5 旧+53 新：表 4 品种×限值矩阵 MED 双证面+表 5 强度 7 档
  IP-0555~~0558，含 62.5 档 3d 对与 52.5R 同值旗标 MED；另含水溶性铬挂账面相关行见挂账清单）、
  **GB/T 3183-2025 +12**（终态 20=8 旧+12 新：细度复用 IP-0217 记 sieve=80μm 方孔筛、
  放射性 IP-0062 单行 ≤1.0 合一照批 200 挂账先例）、**GB/T 2015-2017 +11**（终态 23=12 旧+11 新：
  白度 IP-0597 两行 model 挂等级 P·W-1/P·W-2、细度复用 IP-0549 45μm、碱含量选择性行
  照批 200 6.2 先例 remark 记条件）。
  字典 +2（fd71251，照 IP-0590~~0595 行形状）：IP-0596 水溶性铬（Ⅵ）unit=mg/kg（三部共用）/
  IP-0597 白度 unit=None（无量纲亨特白度，2015 独有）。
  **搭车 5 行**（人看闸 2026-11-16 过目；既有行改动仅此 5 行——4 行 42.5 补挂+氯离子
  旧键行删新键行插，其余既有行深等零漂移；种子文件既有 6 组 8 键全等重复对与账 9
  一致原样未动）：
  ①氯离子 IP-0004 model `P·O 42.5`→`''`（全品种适用，限值品种无关——**model 是 8 键 PK
  维度，改键=旧键行删+新键行插**，账 17 两列混用就此收口）+clause 7.1 表4/page 6+
  remark 品种注记；②IP-0555~~0558 42.5 四行 clause `7.4.3 表5`/page 7 补挂；
  ③其中 IP-0555 **D5 裁值 4.0**（人看闸 2026-11-16：语料 ≥4.0 为准，在库 remark 3.5 记废，
  min_value null→4.0+remark 改写）。
  **sort_order 偏差口径（ruling）**：candidates 抽取端 per-std 分配（各 std 现行 max+10）
  被管线全局 append 尾段 max+10 覆盖（批 200 同机制），终态 175=1424 起/3183=1954 起/
  2015=2074 起、步进 10，全库零撞——只记录不改码。
  挂账 5 条（D1~~D5，逐条缺口+解锁条件见 nextjs `_work/surface/cement-deferred.md`，
  总账见 standard-gen HISTORY 账 18）：D1/D3 水溶性铬 ≤10 mg/kg 双证失败（GB 31893 原文
  锚定解锁，双标准一次受益）/ D2 175 细度 45μm 方向存疑（原版 PDF 锚定）/ D4 175 表5
  五档 28d 对 OCR 未读出（原版表5 锚定）/ D5 已裁值收口（见搭车③）。
  DB 收口：seed:db append-only 常规浇 → seed:check **红（陈旧 1 行）**→ 根因=氯离子行
  model 改键（plan 预估「model 非键」误判——model 在 8 键 PK 内，upsert 按新键插入、
  旧键行残留）→ `seed:db -- --reset` 全量重浇（dev 库专用）→ seed:check clean。
  **指纹：改键搭车必炸常规浇，--reset 是唯一收口**。lab_dev 探针六项（psycopg UTF-8
  落盘）：三部行数 58/20/23 与新旧拆分 5+53/8+12/12+11 逐值过；搭车 5 行逐字段终态过；
  白度 2 行 vt=string/min 89·87/expression ≥89·≥87；字典 596 两新码在册；tech_req 总面
  278=284−dedupe 6（既有账 9 组）；绑定面 511 零触碰；8 键全库唯一。
  **白度 vt 消费面结论**：判定链（cement-strength autoVerdict/requirement 格式化/
  reportTemplateSeed/DynamicFormRenderer）全部以 comparison+minValue/maxValue 为消费键，
  `value_type` 仅 range 分支读——`string`+min_value 行走 numeric ≥ 路径正常判定，
  不忽略不报错；`string` 唯一作用=tech-req-gate 单位空豁免+报表 expression 显示。
  双门绿（shared + nextjs exit 0）。同步清单：**react/vue 零改动**（本批只动 shared
  种子+字典+nextjs 护栏，消费仓无代码面变化）；nextjs CHANGELOG 同批条（护栏消费侧）。

- feat(seeds): **JC/T 600-2010 龄期进参数名迁移批——16 行泛龄期码拆四龄期码（IP-0555~0558），spec 龄期迁入参数名，绑定 2→4**
  （2026-11-15 人批；plan `docs/superpowers/plans/2026-11-15-age-in-parameter-name-migration.md`）。
  旧键 (JC/T 600-2010, IP-0055 抗压强度 / IP-0056 抗折强度) 四行携 spec=3d/28d 表龄期 →
  按龄期拆码：IP-0555=3 天抗折强度 / IP-0556=3 天抗压强度 / IP-0557=28 天抗折强度 /
  IP-0558=28 天抗压强度；spec 清 '' 哨兵、brand=强度等级（32.5/32.5R/42.5/42.5R）、
  comparison 全 ≥、clause 表1。16 值映射表（brand → 0556/0558/0555/0557 min_value）：
  32.5→11/32.5/2.5/5.5；32.5R→16/32.5/3.5/5.5；42.5→16/42.5/3.5/6.5；42.5R→21/42.5/4/6.5
  （0556/0558 抗压、0555/0557 抗折）。绑定面 (JC/T 600-2010, IP-0555~0558) 各 1（2→4，
  旧键绑定删）；**泛码零误伤**——IP-0055/0056 其余绑定 38 行（30 标准）与 tech-req 行
  （GB/T 50081-2019 等）原样保留，GB/T 50081-2019 泛龄期行本批不迁（留观，同改键待后续人裁）。
  护栏：nextjs `tests/seeds/age-param-migration.test.ts` 钉 16 行终态+绑定 4+泛码零误伤
  （nextjs 6c9d875）。DB 收口：seed:db `--reset` 全量重灌（改码换键收旧键孤儿行的既有机制）→
  seed:check clean；lab_dev 探针 16 行逐值过 / 旧键 (JC/T 600, IP-0055/0056) 零残留 /
  GB/T 200-2025 35 行在 / tech_req 总面 202（种子 208−dedupe 6）/ 字典 594 不动。
  双门绿（shared + nextjs exit 0）。同步清单：react/vue 零改动（本批只动 shared 种子，
  消费仓经镜像吃种子无代码面变化）。

- feat(seeds): **GB/T 200-2025 全参数导入批——tech_req +21 行（种子 187→208）+ 字典 +6 码（588→594）**
  （2026-11-15，用户启动令「全参数导入批」；账 16 重开→收口；tech-req 管线 --write，
  dry-run acceptedNew=21/rejected=0/MED 旗标 12）。字典 6 码（64fdc3f）：IP-0590 3天水化热 /
  IP-0591 7天水化热 / IP-0592 28天水化热 / IP-0593 硅酸三钙含量 / IP-0594 硅酸二钙含量 /
  IP-0595 铝酸三钙含量。21 行明细（sort_order 1214..1414，管线写入分配）：化学 5 行
  6.1.1-6.1.5（IP-0006 氧化镁≤5.0（压蒸安定性合格放宽 6.0 入 remark）/IP-0008 三氧化硫≤3.5 /
  IP-0218 烧失量≤3.0 / IP-0385 不溶物≤0.75 / IP-0004 氯离子≤0.060）+ 碱 1 行 6.2
  （IP-0007≤0.60 选择性指标）+ 矿物 4 行 6.3/表1（IP-0593 C3S≤55 中热 / IP-0595 C3A≤6 中热 /
  IP-0594 C2S≥40 低热 / IP-0595 C3A≤6 低热）+ 物理 3 行 6.4.1/6.4.2（IP-0220 比表面积≥250
  m²/kg / IP-0550 初凝≥60min / IP-0551 终凝≤720min）+ 表3 水化热 6 行 6.4.6/表3（IP-0590
  3d：中热42.5≤241/低热32.5≤187/低热42.5≤220；IP-0591 7d：中热42.5≤283/低热32.5≤220/
  低热42.5≤250，表3 原文「<」归一「≤」逐行 remark 人批先例）+ 28d 水化热 2 行 6.4.7
  （IP-0592：低热32.5≤280/低热42.5≤300）。6.4.7 源块曾错挂 clause_id=32.5（OCR 错挂，
  文本锚定双证抽法纠正指纹）。挂账面五项不导（去向见 standard-gen HISTORY 账 16）：
  熟料 4.1/4.2（对象树无熟料对象）、6.1.6 水溶性铬(VI)（GB 31893 委托）、6.4.3/7.7
  安定性合格型、6.4.5 低热 90d 抗压≥62.5（既有裁定）、6.5 放射性（IP-0062 撞 8 键 PK
  变体面）。DB 收口：seed:db append-only 常规浇（无需 --reset）→ seed:check clean（漂移
  清单空）；lab_dev 探针 35 行（14 旧表2 + 21 新）逐值过、字典 6 码在册。双门绿（shared +
  nextjs exit 0）。同步清单：react/vue 零改动（本批只动 shared 种子+字典，消费仓只经
  镜像吃种子，无代码面变化）；nextjs CHANGELOG 同批条（管线消费侧）。

- fix(seeds): **GB/T 200-2025 龄期错位修复批——低热 3d 错挂行 ×4 删除 + 7d 列补齐，终态 14 行**（2026-11-15，
  2026-11-15 用户启动令人批；批史第二例管线外最小删除，3183 先例同款）。根因=批 C1 抽取端 v1
  缺列归因推断错误：低热水泥表2 3d 本为「—」（标准无要求），语料「—」被 OCR 整格吞，v1 归因
  「OCR 丢 7d 对」把 7d 真值错挂 3d（IP-0555/0556 × 低热水泥 × 32.5/42.5），4 行 verified 带
  「3 天…」自洽 remark 蒙过管线与评审；中热 7d 列因字典无 7 天码整列丢失。修复三件：
  ① 参数字典补 IP-0588=7天抗折强度 / IP-0589=7天抗压强度（顺延 0587，fb31cad）；
  ② 种子删 4 错行（6676545，node 同管线格式重写，diff 恰删零新增）；
  ③ 抽取端 v2 重抽 --write +6 行 7d 行（acceptedNew=6/skippedExisting=8/MED 旗标 8/拒收 0；
  中热 c7≥22.0/f7≥4.5 + 低热 32.5 c7≥10.0/f7≥3.0 + 低热 42.5 c7≥13.0/f7≥3.5；种子 185→187 行、
  DB tech_req 179→181（种子 187 − dedupe 6 既有账 9 组，本批 0 新增）。v2 机制=缺列归因禁令机械化：列 schema 由年龄行
  钉死（v1 误当超发垃圾 token 丢弃——实为真实列序「7 d | 7 d 3 d 28 d 3 d 28 d」与中热完整行 6 值
  1:1）；强度类型映射 8 枚举由中热完整行约束解唯一；低热缺列定位=人裁 pin（2026-11-15 标准原文
  人核）+ 约束解唯一双保险，pin 错/歧义未消即 exit 1（v1 审计只报不拦 → v2 起真拦）。
  6.4.5 低热 90d 抗压≥62.5 特殊条款仍挂账不进本批（既有裁定）。DB 收口：seed:db 常规浇后
  seed:check 红（陈旧 4 行）→ `seed:db -- --reset` 全量重浇 → clean；lab_dev 探针 14 行/低热 3d
  残留 0/7d 行 6 逐值过。护栏面：tests 无绝对计数断言零改动。双门绿（shared+nextjs exit 0）。
  同步清单：nextjs CHANGELOG 同批条（管线消费侧）；react/vue 不涉种子消费零改动。

- feat(seeds): **批 C1 收官——ce 域三部水泥产品标准 tech_req +32 行**（2026-11-15，
  tech-req 管线 --write，OBJ-SP01-P1；种子 153→185 行、diff 864 insertions=32×27）——
  ① GB/T 2015-2017（白色硅酸盐水泥）+12：表1 双护栏选表（clause_id+caption）+ 邻接
  prose 6.2.5 规则 #13，3 等级（32.5/42.5/52.5）× 4 参数（IP-0555 3d抗折 / IP-0557
  28d抗折 / IP-0556 3d抗压 / IP-0558 28d抗压，列→参数由组×年龄推导禁按列号硬编码），
  全 HIGH 直解；唯一脏点 32.5 行 3d 抗压 raw「≥>12.0」规则 #2 取首位比较符→「≥12.0」；
  自检锚 28d 抗压值==等级值三等级全成立。② GB/T 3183-2025（砌筑水泥）+8（fix round 1
  终态）：真表混合龄期（ground truth=gb-gbt.com 全文页同源实证，快照 nextjs
  `_work/gbt3183-groundtruth.html`）——12.5/22.5 低龄抗折=7d 无码撤行（首轮 9 行版
  IP-0555 两行撤，**批史首例裁定授权管线外最小删除**）、32.5 低龄=3d 保留 + 补 1 行
  32.5×IP-0556 3d 抗压≥10.0（首轮漏解析面，HIGH 直解，acceptedNew=1/skipped 7 零手改
  路径）；唯一 MED（12.5 低龄抗折「>1.5」→≥1.5 规则 #3 惯例归一）随撤行消失。
  ③ GB/T 200-2025（中热/低热硅酸盐水泥）+12：**品种→model 人裁首航**——表2 按品种×
  等级分行，model 落品种名 verbatim（中热水泥/低热水泥）、禁裸 grade 落行；中热42.5
  4 行 HIGH 直解，低热 8 行整行 MED（7d 对 OCR 整对丢弃靠三判对位；低热42.5 3d 抗压
  ≥13.0 三判行保 MED；「≥>3.5」规则 #2 确定性归一不降级）；GROUP BY param,grade,model
  探针证双品种同等级不互吞（8 键 PK model 维度首次真消费）；--write 后复跑 dry-run
  acceptedNew=0/skippedExisting=12 append-only 幂等实证。数字面：DB lab_dev/lab_test
  tech_req 147→179（seed 185 − dedupe 6 既有账 9 组，本批 0 新增）；tests/seeds 18/18
  绿、seed:check clean 双库、lab_test `-sso` 8 表 id/code 列探针全 0（mirror=off 无
  污染）；grade 列无 FK（pg_constraint 实测仅 object/parameter/judgment_standard 三
  FK），容忍面（对象域 code∨name 匹配口径）终态 25 行=本批 4（3183 12.5/22.5 无字典
  行 12.5×2+22.5×2，32.5 有 GR-OBJ-SP01-P1-32-5）+ 既有 21。不入库面挂账账 16：
  7d 抗压/抗折（中热42.5 ≥22.0/≥4.5 等已解析在册）、水化热表3 整表、矿物组成
  C3S/C2S/C3A 表1 整表、低热 90d 抗压/28d 水化热——全缺 IP 码不入库。三标准品种
  单一，model=''（2015/3183 人裁同款）；grade=等级真值、brand/spec/sieve '' 哨兵。
  抽取端+探针过程件在 nextjs 仓 `_work/`（import-2015/3183/200-tech-req.py、三部
  candidates/report 件、probe-200-db.py 等，gitignore 不入库）。同步清单：无仓内
  同步件（nextjs 仓内零变更，数据单源=本仓 seeds）。
- feat(seeds): **批 R1 Task 3 第二部标准入库——GB/T 20065-2016（预应力混凝土用螺纹钢筋）
  tech_req +20 行**（2026-11-15，tech-req 管线 --write，OBJ-SP01-P2）——**8 键 PK 扩维后
  首批真变体面**：表3 力学性能按 PSB 级别分行（PSB785/830/930/1080/1200 × 4 参数），
  grade 落级别真值、brand/model/spec/sieve '' 哨兵。IP-0086 屈服强度 ReL≥785/830/930/
  1080/1200 MPa + IP-0087 抗拉强度 Rm≥980/1030/1080/1230/1330 MPa 全 HIGH 直解（逐行
  OCR 锚）；IP-0151 Agt≥3.5% 与 IP-0100 应力松弛（1000h ≤4.0%，conditions=「初始应力
  =0.7Rm，1000h」）为表3 合并格内联——PSB930 直解 HIGH + 其余 4 牌号继承 MED（合并格
  判定三依据：值落中间行/表级量限「不小于」/限值表每牌号行必须有限值，人批详查结论=
  接受继承，medCount=8 过门旗标）；断后伸长率 A 列语料全空+垃圾行「1P0.21TV=」不可恢复
  →缺列明说不硬凑（本批无 IP-0150 行）；表4 出厂检验排除（誘误词护栏）、本标准无独立
  重量偏差限值表（无 IP-0153 行）；表3 标题=邻接 prose 7.4.1（规则 #12，锚审计 32 条
  全过）。dry-run 20/20 过门 0 拒收 retired=0；lab_dev 重浇 tech_req 147 行 upserted
  （seed JSON 153 − PK 粒度 dedupe dropped 6，6 组均 1499.2 两来源行既有挂账账 9，本批
  0 新增）、seed:check clean（26 表 mirror=on）；DB 探针 count=20 全 verified、grade<>''
  20 行 / grade='' 0 行。标准字典补行：inspection_standards.json +1（GB/T 20065-2016
  active/sort_order 11/源路径 raw/standards/pdf/GB_T 20065-2016.pdf——FK
  tech_req_judgment_standard_fk 依赖，GB 1499.1-2024 行后族邻插入）。管线依赖修复：
  nextjs 同日条（limitKey 4→8 键，V020 收尾缺口，批 R1 Task 3 人批裁定）。抽取端+探针
  过程件在 nextjs 仓 `_work/`（import-20065-tech-req.py / 20065-candidates.json /
  20065-tech-req-import-report.md）。同步清单：nextjs 同日条（fix 上述）。
- feat(seeds): **批 R1 Task 2 首部标准入库——GB 1499.1-2024（热轧光圆钢筋）tech_req +8 行**
  （2026-11-15，tech-req 管线 --write，OBJ-SP01-P2）：表4 重量偏差 3 行（IP-0153 range
  ±5.5/±4.5/±3.5，spec Φ6~~12/Φ14~~20/Φ22~25）+ 表6 力学性能 5 行（IP-0086 ≥300 MPa /
  IP-0087 ≥420 MPa / IP-0150 ≥25% / IP-0151 ≥10.0% / IP-0155 D=d eq，唯一牌号 HPB300，
  变体列 '' 哨兵、牌号进 remark）；全 HIGH 置信、dry-run 8/8 过门 0 拒收、无 superseded；
  lab_dev 重浇 127 行 upserted（seed JSON 133 行 − PK 粒度 dedupe dropped 6，6 组均为
  1499.2 curated×抽取两来源行既有挂账账 9，本批 0 新增）、seed:check clean；
  DB 探针 count=8 实值核对过。抽取端+探针过程件在 nextjs 仓 `_work/`（import-14991-tech-req.py /
  14991-candidates.json / 14991-tech-req-import-report.md / probe-14991-*.py）。同步清单：无
  （消费仓镜像面 B1 已退役，数据单源=本仓 seeds）。
- feat(schema): **tech_req PK 扩维 3→8 列（方案 A 人批 2026-11-15，standard-gen 挂账 3 收口）**——
  inspection_technical_requirements PK=(obj,param,std,brand,model,spec,grade,sieve)、变体列
  NOT NULL DEFAULT ''（'' 哨兵=不限维度）、撤 brand/model/grade/spec 四字典 FK（'' 过不了
  FK/set null 破 NOT NULL PK）；0010 迁移带 NULL→'' 回填；seeds tech_req 5 变体列 null→''
  归一（125 行 339 处）+ brands HRB600/CPB550 rename；seed:db 双库 41→119 行（dropped 6=
  curated×抽取 8 键同维度两来源行，内容有出入 unit/target_value/sort_order，挂账 HISTORY
  账 9；brand 9 值/spec 5 值字典缺口挂账账 10，specimen-config 通道）。同步清单：nextjs 同日条
  （schema 镜像+db 层 dup 8 键+pipeline coerce）；**兄弟后端仓同步挂账 HISTORY 账 11**。
- feat(seeds): 样品界面配置支首批落库（批 I，2026-11-15）——specimen 管线 --write 直写五文件：
  inspection_report_name_interfaces.json（sri-mech-joint v1→v2 jointType options=JGJ 107-2016
  五接头类型）+ inspection_report_name_links.json（5 links）+ inspection_brands/grades/models/specs.json
  （字典首批按需供货 8 append + 6 补全行收敛 update）；幂等复跑全 skip 实证；
  manifest 真源与管线在 nextjs 仓（standard-gen Step 4.5），护栏测试 tests/seeds/specimen-config.test.ts。
- chore(seeds): **B1 种子唯一源改造收官条**（Phase1-4 全闭环，2026-11-14）——种子唯一源=本仓
  `seeds/`（管线 --write 直写人批 + seed-db.mjs 直灌 + seed-drift-check 漂移门）；消费仓镜像面
  （nextjs src/seeds、src/data/generated、vendor/msw/src/seeds+fixtures 导出面、react
  src/data/generated）随 Phase4 整体退役（nextjs 36c578d / react 59af64e）。记忆条
  seeddb-pour-source-vendor-fixtures 与 seed-mirror-cascade-single-source 已改写收口
  （灌库链=shared 直读单条，镜像级联排查退役；模板单源方向与 IP-0554 先例保留）。
  spec/plan 见 suite 仓 `docs/superpowers/{specs,plans}/2026-11-14-seeds-single-source-b1*.md`。
  同步清单：nextjs（Task 11/12/13 三条已记）、react（Task 11/13 已记）。
- feat(seeds): **B1 Phase2 Task6 灌库收拢收官**——① scripts/seed-drift-check.mjs 漂移检测
  （种子按灌库同款语义 dedupe+mirror 算库应有面 vs 库逐行 canonical 对比 + 列集对比，
  不符 exit 1；canonical 归一 ISO datetime/numeric scale/jsonb 深排序三类假差实证消解）；
  ② seed-db.mjs 四修：buildUpsertSql 列集改全行并集并返回 cols（values 展开同列集，
  bind 数错位实证）、catalog 4 表镜像不注入 tenant_id（库无此列，ts 注释过时，lab_dev
  schema 实证）、mirror env 键改家族统一 SAAS_TENANT_ID、dedupeByPk 导出；③ 种子补齐
  NOT NULL 默认值列（库面真值实证）：sample_receipts 补 retest_mode(none)×208 +
  ext({})×210、test_records 补 ext({})×150（dump 快照早于列演化）；SP-SMK-001 date-only
  时间戳归真值 instant（2026-08-17T16:00:00Z）。lab_dev --reset 重灌 26 表 + drift clean
  （mirror=on）实证。tests: seed-db.test.ts 9 pass / seed-drift-check.test.ts 3 pass。
  同步清单：nextjs 仓薄壳化主条（seed:db/seed:check 指 shared，commit bb8ed40）。
- fix(seeds+scripts): **B1 Phase2 Task5 等值验证三修**（临时库 lab_equiv_a/b 双链对灌，
  用完即 DROP；报告 _work/equiv-report.md）——① seeds/inspection_param_interfaces.json
  4 行键大小写/时间戳死值修复（camelCase createdAt/updatedAt→snake；2026-11-10 死值
  按 fixtures 真值归 2026-01-01——三链分叉死值从未进库面）；② 种子补 2 个 FK 合成字典行
  （brands 91→92 `32.5`、specs 63→64 `3d`，ts 链 synthesize 形状，与 lab_dev 实测库面
  一致）；③ seed-db.mjs 补 dedupeByPk（PK 变体行灌库前去重，语义照 nextjs dedupe：
  非空字段多者胜/平局保首行；calc 报告级 2 行 dropped=2 实证）+ post-flight 对账基线改
  用去重后行数。等值结论：26 表 12 全等，14 差全归 a（SSO mirror 缺口→Task6 前置）/
  b（fixtures 陈旧面，种子胜出）/c（时间戳语义）三类，shared 为准。
  同步清单：nextjs 仓 B1 Phase2 主条（Task6 换链时回放）。
- refactor(seeds): **seeds-parity 门退役**（B1 Phase1 收官件，与 nextjs 同批）——删
  tests/seeds-parity.test.ts（shared ↔ nextjs src/seeds 双源 sha256 漂移防护，镜像双写
  约定的执行器）+ ci.yml sibling checkout 步摘除 + ARCHITECTURE 摘引用。本仓此后
  shared/seeds 唯一手写源（管线 --write 直写，人批 diff），镜像面废除。种子行集零变化。
  同步清单：nextjs 仓 B1 Phase1 主条（三管线切源 + 五护栏切锚 + parameter-dimension-deps
  搬家，commit 9b3e3d3 / ec652b2 / 16d1f23）。
- refactor(seeds): 删报告名称冒烟占位行 CAT-SMK-001「报告类别 smoke」（2026-11-14 人裁）——
  种子 31→30，与 nextjs 四镜像同批删行；lab_dev 14 行陈旧委托单对齐现种子 RN-101 后
  删类别行，全库引用清零。nextjs 护栏转正：entryToReportChain 撤豁免过滤（每个报告
  名称须有参数关联，RED→GREEN）。
  同步清单：nextjs 四镜像删行 + 护栏断言（随批回放）；contract-test seed.ts 删死常量
  smokeReportName。
- feat(db+seeds): **批H 三件**——① V018 calc PK 补 testing_standard_code 维度：schema
  `inspection_calculation_methods` PK 三列 `(obj,param,std)`（约束名历史遗留不改），testing_standard_code
  NOT NULL + FK set null→no action（**行为变更**：删被引用标准码由静默置空变报错阻断），迁移
  0009_sturdy_romulus.sql 已应用 lab_dev；② IP-0554 并入 IP-0006 + JC/T 600 补绑 IP-0006 种子回放
  （5 种子 byte-equal，ip-0554-merge guard 测试在 nextjs 仓封面）；③ 101 模板单源 assets/templates
  同步批H（IP-0554→IP-0006 4 处 param 标签）+ sample_receipts prettier 格式回放。双门绿。
  同步清单：nextjs 批H 主条（fd70c6e / aafc233）；lab-react / lab-vue 模板 parity 回放
  （7af221e / c6bedf6）。
- feat(seeds): IP-0002 安定性新行回放（lab-nextjs 批F 人裁落点同批）——
  inspection_calculation_methods.json +IP-0002 行（OBJ-SP01-P1 × GB 175-2023，
  manual×2；按 seeds-parity 门契约与 nextjs src/seeds 快照 byte-equal，真实导入
  时间戳）；nextjs 侧详单（--write 落盘 + seed:db 重浇 + file: 依赖陈旧副本指纹
  复发处置）见 nextjs CHANGELOG 同日条。
- fix(seeds): GB/T 200 种子升版 2017→2025 回放（lab-nextjs 同批，常设令第二例，
  语料 2025 版代替 2017）——standards 行 + 接样单 7 处 + 关联表，四镜像 byte-equal。
- fix(seeds): GB/T 1345 种子升版 2005→2026 回放（lab-nextjs 同批，2026-11-13 人裁
  「2026 有效、2005 过期，后续标准版本漂移都按语料现行版升种」）——
  inspection_standards 行 code/version 升 2026 + 接样单 testing_basis 14 处 +
  标准参数/对象标准/报告名标准关联表，四镜像 byte-equal。
- fix(seeds): 计算方法公式面 kN 语境同步（bb57dfc，lab-nextjs 批D 裁定① 随批回放）——
  IP-0086/0087 四行 formula `ROUND_HALF_EVEN(Fm / ...)` → `ROUND_HALF_EVEN(Fm * 1000 / ...)`，
  与 nextjs src/seeds、vendor/msw、data/generated 四镜像 byte-equal；引擎/REGISTRY 不动
  （Fm 键语义 N→kN，公式内 ×1000 补齐）。真值回放锚 358.2/Φ32→445 等实测锚过门。
- fix(seeds): 拆卡旧占位链清理 SSOT 侧——IP-0560/IP-0097 同款 link 遮蔽（2026-11-12
  用户裁定「同批清理」，与 IP-0152 旧链退役同模式）：2026-11-10 拆卡波只加新卡链
  没删旧占位链，同层先登记者胜出，旧链抢走解析——IP-0560 超强比旧链
  →rebar-mech-yield-ratio（2026-01-01 错绑强屈比卡）遮蔽 →rebar-mech-super-ratio；
  IP-0097 最大力总延伸率旧链 →rebar-mech-elongation（错绑断后伸长率卡）遮蔽
  →rebar-mech-agt。inspection_param_interface_links.json 删 2 行（26→24；IP-0559
  强屈比链不动）。消费仓实现详单（真种子回归锚三支、generated/vendor camel 镜像
  同步）见 nextjs CHANGELOG 同日条。
- fix(seeds): 焊接抗拉强度修约至 1 MPa 整数位 SSOT 侧（2026-11-12 用户裁定：
  JGJ/T 27-2014 §3 引 GB/T 228.1，GB/T 8170 四舍六入五成双）——纯消费仓代码批，
  shared 侧无种子面改动，仅记事。消费仓实现详单（tensileStrength/meanOfSpecimen/
  weldingTensile 均值转整数、DOM 五钉）见 nextjs CHANGELOG 同条。
- fix(seeds): 延伸率修约分档（2026-11-12 用户裁定：GB/T 1499.2 产品标准优先于
  GB/T 228.1 基底）SSOT 侧：inspection_calculation_methods.json IP-0150 断后
  伸长率 rounding_rule 修约到 1%→**0.5%**（旧值与速查表不符一并纠）、IP-0151
  最大力总延伸率 修约到 0.5%→**0.1%**（抗震钢筋习惯）。消费仓实现详单
  （elongationBy rounder 分档派发 / roundHalf 新导出 / 红-first 两用例）见
  nextjs CHANGELOG 同日条。
- fix(seeds): 强度修约收口至整数位（2026-11-12 用户裁定「修约至 1 MPa（保留 0 位
  小数）」SSOT 侧，第二批）：rebar-mech-* steel_tensile **列级** computed 补
  `"decimals": 0`（8 处；顶层 mean 9 处 `showDisplay:false` 不渲染不动），与消费仓
  三镜像同 commit 节奏 byte-equal。消费仓实现详单（显示层 `?? 1` 兜底暴露、
  steelTensile 均值转整数、批A 模板同步、测试钉值更新）见 nextjs CHANGELOG 同日条。
- chore(seeds): SAMPLE-FM-0017（YP-2026-F0017-01）牌号 HRB400→HRB400E、规格
  Φ25→Φ32（2026-11-12 用户裁定 SSOT 侧）：种子与消费仓 src/seeds byte-equal
  同改（含样品名勘误——旧值「钢筋机械连接接头试样」与报告 RN-102-1 钢筋力学
  性能不符，纠为「钢筋力学性能试样」）；消费仓 fixtures 派生面（flow-matrix
  n===17 单点覆写）、.next 陈旧缓存复发与 live PUT 详单见其 CHANGELOG 同日条。
- chore(seeds): RECEIPT-FM-0017 retest_mode double→none（2026-11-11 用户裁定
  「WS-2026-F0017 数据改成非复验报告」SSOT 侧）：live lab_dev 已 PUT 落库；
  种子双侧 byte-equal 同改，防下次 seed:db 翻回。消费仓详单见其 CHANGELOG 同日条。
- chore(seeds): inspection_calculation_methods.json shared 侧回放补欠账——批1
  （nextjs 25de2d4，2026-11-11 人审定稿表达式）只同步了消费仓三镜像、漏了
  shared SSOT 侧，seeds-parity 门红（本仓 L4）；字节拷贝恢复双写约定不变式，
  内容零改动（已人审定稿，非新内容）。另：批1 自己的延批待办「generated 镜像
  五行漂移」仍归批1 收口。
- fix(seeds): IP-0152 旧占位链退役——反向弯曲界面修复（2026-11-11 用户报障
  「反向弯曲界面没有改过来」SSOT 侧）：RN-102-1 下 IP-0152 同时挂旧占位链
  （→rebar-mech-tensile，2026-01-01 时代占位，把反向弯曲错绑抗拉表格卡）与新
  模板卡链（→rebar-reverse-bend），消费仓 resolveInterfaceByParam 同层先登记者
  胜出 → 旧链排前遮蔽新卡。四镜像删链（26 行；消费仓实现详单与真种子回归锚
  三支见 nextjs CHANGELOG 同日条）。
- feat(seeds): 弯曲性能/反向弯曲/重量偏差三卡 + IP-0153 verified min/max 回填
  （2026-11-11 用户裁定「反向弯曲、重量偏差（%）、弯曲性能按报告模板建卡」SSOT 侧）：
  ① inspection_param_interfaces 24→27——rebar-bend（弯心直径+弯曲结果 select
  无裂纹/裂纹，2 行，rebar_bend 顶层 computed showDisplay:false）、
  rebar-reverse-bend（同列 1 行）、rebar-weight-deviation（试样长度×5+实际总重+
  理论重量+req_select+computed 检测结果列，weight_deviation 算法 dev=(W−ρΣL)/(ρΣL)
  ×100 保留 1 位）；schema 渲染层新列模式 `select`（options 由种子携带）由消费仓
  渲染器同批支持。② inspection_param_interface_links 24→27——三参数（IP-0155/
  IP-0152/IP-0153）→ 三卡 scoped RN-102-1（钢筋力学报告；IP-0155 全局
  IP-0155→rebar-welding-bend 链保留供其他报告）。③
  inspection_technical_requirements IP-0153 verified Φ6~12 行 min/max 回填 ±5.5
  （remark 已有记载；ADR-0055 numeric(12,4) 落地后 integer 置 null 的候选 V014
  就此收口；reviewed ±4.5/±3.5 行不动——T-2b 人批前不入下拉/判定）。
  camel 镜像（消费仓 vendor 27/27/238 与 generated 27/28/159）同 commit 节奏同步，
  verified 行 min/max 消费仓镜像本就为 ±5.5 无需改；消费仓实现详单（rebar_bend/
  weight_deviation 算法、单项评定全线退役、录入卡排序）见 nextjs CHANGELOG 同日条。
- feat(seeds): 机械性能表格卡补顶层 computed（2026-11-11 用户报障「保存了但没自动
  评定」修复的 SSOT 侧）：rebar-mech-* 12 卡 config 只有列级 computed，顶层无
  computed → 消费仓 schema.computed 派发从不发生 → verdict 恒不产出。补
  yield/tensile/连接件×2 及 4 复验变体=steel_tensile；elongation/agt=elongation
  (+variant agt)；强屈比/超强比=yield_ratio/super_ratio。追加（同日）：顶层 computed
  增 `showDisplay:false`（不要均值行，只要右上角自动评定——2026-11-11 用户裁定）。
  二次追加（同日）：12 卡 table 字段增 `showLabel:false`（不渲染表题小标题——
  卡头已命名，「屈服强度测定」这类表题行重复，用户裁定去除；消费仓渲染器同批
  支持）。三镜像（shared SSOT / nextjs src byte-copy / vendor+generated camel）
  同 commit 节奏；
  消费仓修复详单见 nextjs CHANGELOG 同日条。
- feat(seeds): REQ-2026-038 T-2 人核通过 → 70 行转 reviewed 并入种子
  （32→102 行；+70 行带 clause/source_page/source_hash 溯源，GB 1499.2-2024
  表4/表6/表7 全量切片，verification_status=reviewed 待人批转 verified）。
  消费仓镜像同步：lab-nextjs 同 commit 节奏（vendor 238 / src 102，byte-copy
  本仓），见其 CHANGELOG。
- fix(seeds): 钢筋力学技术要求剥 spec/grade（2026-11-11 人裁定：力学性能只跟牌号，
  规格与等级必须空；grade 对 GB 1499.2 全参数清空，spec 仅弯曲/重量类保留——表7/表4
  直径段是要求本身）。根因与证据链落 `docs/requirements/REQ-2026-038` §6。同 commit
  兄弟仓（react/vue/aspnetcore/springboot/rails/fastapi/kotlin/laravel/go 等 20 仓）
  各自 seeds 镜像同节奏回放——**回放清单见 lab-nextjs CHANGELOG 同批条目**。
- chore(doc): REQ-2026-038 补 §6 根因记录（git 考古证据链 + 三层真因 + T-5 维度依赖
  声明机器不变式提案）。
- chore(rename): 系统显示名统一（suite 全家族批）——「实验室管理系统」→「建筑工程实验室管理系统」；「身份平台」名称位（标题/品牌/包描述/UI 标签）→「SaaS 多租户多应用身份平台」，行文短称保留。同批兄弟仓同节奏提交。

### Changed — 钢筋四接口结构化拆分 + M06.F09 树注册（2026-11-10 人裁第二波）

- **断后伸长率/最大力总伸长率拆两卡**：各自结构化表格（原始标距｜断后标距
  input → 伸长率 computed decimals 1｜标准要求 req_select），算法 elongation
  扩标距口径（gaugeLengths/fractureLengths → (Lu-L0)/L0×100，手输百分比回退）；
  最大力总伸长率 = algorithm elongation + variant agt。
- **强屈比/超强比拆两卡**：比值测定表 computed 列跨记录预填（crossRecord 联立，
  specimenCount=rows）；强屈比 yield_ratio decimals 2；超强比 = algorithm
  auto_calc_ratio + variant super_ratio（只吃 实测屈服/标准屈服）。
- **种子**：rebar-mech-elongation 换 elongationTable；新增 rebar-mech-agt /
  rebar-mech-super-ratio 两接口 + IP-0097/IP-0560 两条 link（24/24）。
- **树/契约**：M06.F09 功能树注册（I01-I07，人批）+ tsp 挂锚 + GET /links
  ADR-0034 §3 豁免；contract-test 同 commit 补 report-name-interfaces 读/写
  两测试文件（SSOT 覆盖 127/127）。
- 消费仓镜像同步：lab-nextjs 同 commit 节奏（渲染器/算法/页面/种子三镜像），
  见其 CHANGELOG。
- **种子格式收口（seeds-parity 追平 2fdc56e 先例）**：本批种子直写为展开形，
  parity 测（sha256 字节等）× nextjs prettier 90 列规范形双夹击红——shared seeds
  须按 nextjs .prettierrc（printWidth 90）canonical 形格式化后 byte-copy 消费仓，
  shared 无 prettier 门（L1=tsp compile）不会自己纠正。

— 2026-11-09/10

### Changed — 钢筋力学四接口结构化表格种子 + ADR-0056 种子漂移回灌（2026-11-10 人裁「落这个批」）

- **四个钢筋力学接口 config 转结构化表格列**（yield/tensile + connection 两变体）：
  `columns: [{loads input}, {diameters input}, {strengths computed steel_tensile},
{req static}]` + highlight 越限红显。阈值全部有 tech_req 种子背书不编数：
  IP-0086 屈服 ≥400 / IP-0087 抗拉 ≥540（GB 1499.2-2024 技术要求）。
  connection-tensile 断裂位置保留独立 select_series；version 1→2。
- **种子漂移收口（SSOT 纪律）**：发现 nextjs src/seeds 在 ADR-0056 回放时只改了
  消费仓没回灌本仓（variant 派发键 / 渗水情况 select_series / 抗压强度代表值
  label / 土工压实度 maxDryDensity 等字段细化，16/18 行语义领先）——本批以
  nextjs HEAD 语义为基准叠加四个结构化 config 回灌本仓 SSOT。消费仓镜像三处
  （nextjs src/seeds ↔ src/data/generated ↔ vendor/msw seeds）byte-identical。
- 消费仓镜像同步：lab-nextjs 渲染器扩展批同 commit 节奏（见其 CHANGELOG）。

### Changed — 动态表单 Schema/Data 解耦（ADR-0056，2026-11-10 人批 + 批中补充裁定）

**src/db/schema.ts（DB 唯一真源）**

- `inspection_param_interfaces`：**component_path 退役**（schema 驱动动态渲染是唯一
  渲染路径）；**is_official / sort_order 退役**（2026-11-10 批中追加裁定）；新增
  **version int default 1**（结构迭代）；`config` 语义升级为表单结构 schema
  （`{title?, fields[], computed[], params}`——fields=采集面 8 种字段类型；
  computed[].algorithm 与 ck_calc_algorithm_type 同域 7 值，计算逻辑归算法域；
  params=算法入参常数）。
- `test_records`：**requirement_code 退役**（批中补充裁定）；新增
  **data jsonb default '{}' notNull**（动态表单采集原值+计算产物）；requirement/
  result/verdict 保留为汇总快照列。
- `inspection_param_interface_links`：**config 退役**；新增
  **inspection_standard_code text**（绑定检测依据，可空=不限，FK set null，
  与 report_name_code 同款作用域语义）。

**drizzle/ + 库**

- 增量迁移 0001（纯 ADD version/data，两段式生成避开 drizzle-kit 交互式 rename
  询问）→ 0002（纯 DROP component_path/requirement_code）→ 0003（ADD
  links.inspection_standard_code）→ 0004（DROP is_official/sort_order/links.config）。
  lab_dev / lab_test 已 migrate，数据零动；**prod 未动**（随 ADR-0055 prod 窗口一并人批）。

**tsp/（API 契约）**

- `ParamInterface`：-componentPath/-isOfficial/-sortOrder，+version（响应必填）；
  Create/Update 请求同形（version 可选，服务端缺省 1）。
- `TestRecord`：-requirementCode，+data: Record<unknown>（响应必填，缺省 {}）；
  Create/Update 同形。
- `ParamInterfaceLink`：-config，+inspectionStandardCode?。
- 端点路径与状态码零变化；generated/openapi 已重编译。

**seeds**

- 18 个参数界面 config 全部 schema 化（ CementCompress/Flexural 带 gb17671 variant、
  抗渗 permeability_grade、级配 table 形 + 砂/石筛孔集入 params、焊接弯曲 3 试件、
  土工击实/压实度复合形状）；150 条 test_records 去 requirement_code；
  links 22 行去 config、加 inspection_standard_code: null。
- 三份镜像同步：nextjs src/seeds ↔ nextjs src/data/generated ↔ nextjs
  vendor/msw/src/seeds。

**决策记录**：suite `docs/adr/0056-lab-dynamic-form-schema-data-decoupling.md`。

### Changed — DB 六裁定落 SSOT + drizzle 全量 re-baseline（ADR-0055，2026-11-09 人批）

**src/db/schema.ts（DB 唯一真源）**

- 四小字典（brands/models/specs/grades）与技术要求（technical_requirements）
  **去 tenant_id**（全局共享；原「PK=code + tenant 唯一索引」自相矛盾 / tech_req
  PK 缺 tenant 跨租户必撞）。
- tech_req min/max：integer → **numeric(12,4)**。
- samples：model/specification/grade/brand **保持裸 TEXT 不挂 FK**（2026-11-09
  人裁翻案——字典表职责 = 值域校验 + UI 选项来源，校验在应用层；历史字典外值合法）。
  新增唯一索引 `idx_samples_tenant_code (tenant_id, sample_code)`。
- inspection_objects **直挂列 inspection_specialty_code 删除**——专项归属以
  junction 表 inspection_specialty_objects 为唯一真源（M:N；删前实测 111 对
  直挂与 junction 完全一致，零数据丢失）。
- 全库 created_at/updated_at：TEXT default '' → **timestamptz notNull defaultNow()**
  （mode:"string"）；业务时间字段（commission_date 等）仍 TEXT。
- 4 业务表 tenant_id **去 default ''**（notNull 无默认，身份必须显式，ADR-0019 同精神）。
- _\*12 个 ck_* CHECK 约束_*（contracts.status / receipts.flow_status /
  standards.status / params.source_type / obj_params.qualification_level /
  rn_std.role / obj_std.role / tech_req value_type·comparison·judgment_mode·
  verification_status / calc.algorithm_type）——值域与 TypeSpec enum 一字不差
  （含 ≥/≤/= CJK 符号）；预检脚本证实全部种子值落域。
- receipts 快照字段（projectName→witnessPhone）加注释：接样时刻冻结，
  合同带出 → 接样单可覆盖，不随合同变更联动。

**drizzle/ + 库**

- drizzle/ 全删重出 `0000_target_ddl.sql`（TEXT→timestamptz 无 USING 形态 +
  禁手改 drizzle SQL → 全量 re-baseline，先例 2026-09-13 批）。
- lab_dev / lab_test（127.0.0.1:54321）已 rebaseline + 重灌种子；
  备份 `_work/lab_dev-backup-20261109.json` / `_work/lab_test-backup-20261109.json`。
  **prod（100.79.128.25）未动**——迁移窗口需另行人批（rebaseline 脚本
  NODE_ENV=production + PG_REBASELINE_ALLOW=1 护栏在）。
- 种子确定性变换（过程件 `_work/seed-transform.mjs`）：空串时间戳 →
  `2026-01-01T00:00:00Z`（8706 处）；五表去 tenant_id（670 行）；objects 去
  直挂键（111 行）。samples 字典字段原值保留（#4 翻案后 FK 不存在，'' 与
  字典外值均合法）。

**决策记录**：suite `docs/adr/0055-lab-db-six-rulings-rebaseline.md`。

### 兄弟仓同步清单（「同步其他仓」照单回放，不依赖会话记忆）

全部 lab 消费仓（aspnetcore/springboot/rails/fastapi/laravel/go/ktor/django/swift/
flutter/react/vue/angular/miniprogram/android/harmonyos/react-native/e2e/contract-test）：

1. **重 pull DB schema**（bash scripts/pull-schema.sh 或各仓同款链）——表结构变了
   （字典/tech_req 无 tenant 列、objects 无直挂列、时间列 timestamptz、
   tech_req min/max numeric）。
2. **修自家租户查询**：凡对 brands/models/specs/grades/technical_requirements
   按 tenant_id 过滤/写入的代码——列已不存在，改全局查询（认证 401 边界不变）。
3. **objects 专项过滤**：直挂列查询改走 inspection_specialty_objects junction。
4. **时间列写入**：任何 `created_at/updated_at` 空串兜底（`?? ""`）必须退役——
   缺省落 DB now() 或应用层 toISOString()；'' 现在是非法输入（PG 22007/22008）。
5. **inline 种子/测试 fixture**：contracts/receipts 等 INSERT 显式带 tenant_id
   （default '' 已废除）；时间字面量改 ISO 8601。
6. **contract-test 仓**：涉及 catalog/objects/tech-req 的断言按新语义重放
   （全局集合、junction 过滤）；tenant 过滤断言退役。
7. 回放顺序建议：shared（本批）→ nextjs（已完成，见下）→ 其余仓按家族批次排队；
   每仓回放后跑自家 gate，exit code 唯一真相。

## [0.1.7] — 2026-08-27

- 初始化台账：契约仓：TypeSpec 真源，产出 OpenAPI 3.1 + SQL DDL。历史变更见 git log 与 `.state/session.json`。
