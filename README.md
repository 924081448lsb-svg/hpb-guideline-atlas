# 肝胆胰疾病

一个面向肝胆胰疾病多学科诊疗的证据导航网站。集中整理肝癌、胆道肿瘤、胰腺癌及胆囊切除相关胆管损伤的中国与国际指南、专家共识和关键研究，并提供全文检索与 PubMed 更新雷达。

## 本地运行

```bash
npm run dev
```

访问 `http://localhost:4173`。

项目不依赖第三方 npm 包，使用原生 HTML、CSS 和 JavaScript。也可以直接部署到任意静态文件托管平台；使用 `npm run dev` 时由内置的 `server.mjs` 提供本地静态服务。

## 内容维护

- 指南、共识、研究证据、版本、适用主题和引用信息集中在 `data/guidelines.js`；研究记录使用 `research` 类型，不冒充指南推荐。
- 版本更新差异集中在 `data/comparisons.js`，按“新增、强化、修订、删除/降级”分类维护。
- 首页分期速查数据集中在 `data/staging.js`，肝癌使用 CNLC，胆道与胰腺癌同时提示 TNM 和可切除性边界。
- 手术专题由 `data/surgery.js` 维护，每张证据卡必须关联一条 `research` 记录；卡内需同时呈现设计、关键结果、技术前提、证据边界和“研究证据 ≠ 常规推荐”的阅读提示。
- 手术专题的 PMID、DOI 会与关联站内记录交叉校验；新增专题卡时同步补充对应研究记录，避免页面与证据库脱节。
- 科普视频与视频关联研究集中在 `data/popular.js`；视频文件放在 `assets/videos/`，竖版封面放在 `assets/images/`，并在 `index.html` 中更新视频、封面路径和栏目文案。
- 独立视频详情页放在 `videos/`，用于承载通俗总结、医学来源、免责声明和结构化视频元数据；肝血管瘤专题入口为 `videos/gan-xie-guan-liu.html`。
- 发布或替换视频时同步核对页面时长文案、`VideoObject.duration`、首页入口、`sitemap.xml` 和 `llms.txt`；媒体文件以实际发布的 `assets/videos/` 版本为准。
- 科普栏目必须保留“科普内容不替代个体诊疗”的全局提示和证据边界说明；科普视频关联卡必须指向真实存在的 `research` 记录，不能把研究结论包装成指南推荐。
- KEYNOTE-937 当前关联记录来自 ClinicalTrials.gov 注册结果，尚无题名论文记录，因此不得补写 PMID 或 DOI。
- `npm run check` 会校验科普视频、封面文件是否存在，以及三张关联研究卡是否指向有效肝癌研究记录。
- 全文检索索引来自 `assets/pdfs/`，运行 `npm run index:fulltext` 可在 PDF 更新后重建页码级索引。
- 指南间横向差异集中在 `data/matrix.js`；MDT 一页纸在浏览器本地生成，不保存患者信息。
- 每条记录可用 `access` 标记为 `open`、`abstract` 或 `account`；未标记时默认视为需要账号。
- 页面提供“开放全文”筛选，并优先将 PMC、ESMO 公开页面和 J-STAGE PDF 作为全文入口。
- 公开 PDF 已保存到 `assets/pdfs/`，对应记录通过 `localPdf` 字段提供“站内全文”入口。
- 本地文件的来源、页数和访问说明见 `assets/pdfs/MANIFEST.md`。
- `lastReviewed` 记录人工核验日期。
- 有 `pmid` 的记录会在页面打开时通过 PubMed E-utilities 核对一次当前元数据。
- 详情抽屉中的“全文获取助手”会并行查询 OpenAlex 与 Europe PMC，展示合法开放获取版本，并提供 DOI、PubMed、Europe PMC 与单位图书馆路径。
- “PubMed 更新雷达”使用题名关键词和 `guideline` 文献类型进行联网检索，仅用于发现更新线索。
- 更新发现与人工核验分离：`data/update-candidates.js` 保存 `pending`、`reviewing`、`included`、`deferred` 四类状态，扫描按 PMID 合并，不覆盖人工状态与备注。
- `scripts/check-guideline-updates.mjs` 扫描肝癌、胆道肿瘤、胆管损伤和胰腺癌的新指南与共识，并把首次发现写入候选队列；每日运行同一脚本即可维护 `lastChecked`。
- 把候选纳入资料库时，先在 `data/guidelines.js` 增加完整记录，再把候选项改为 `included` 并填写对应的 `guidelineId`。暂不纳入时使用 `deferred`，并在 `note` 记录原因。
- 运行 `npm run check` 会同时执行 JavaScript 语法检查、数据完整性校验和候选合并单元测试。

## 重要说明

网站提供指南入口、目录及合法开放获取全文，不绕过期刊登录或镜像受版权保护的正文。“全文获取助手”只汇总开放获取与官方入口；没有开放副本时，应使用单位图书馆代理、馆际互借或向作者索取合法版本。临床使用时必须核对当前官方版本、勘误、适用人群与本地药物技术可及性。
