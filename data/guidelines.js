export const SITE_META = {
  lastReviewed: "2026-12-14",
  reviewNote:
    "目录与官方入口已人工核验。实时版本、适用人群和推荐内容请始终以原始指南页面为准。"
};

export const ORGANS = {
  liver: {
    label: "肝癌",
    short: "HCC",
    accent: "rust",
    description: "肝细胞癌的筛查、诊断、分期与全病程治疗"
  },
  biliary: {
    label: "胆道疾病",
    short: "BILIARY",
    accent: "gold",
    description: "胆道肿瘤与良性疾病，包括胆囊切除相关胆管损伤"
  },
  pancreas: {
    label: "胰腺癌",
    short: "PDAC",
    accent: "teal",
    description: "胰腺导管腺癌的可切除性评估与综合治疗"
  }
};

export const REGIONS = {
  china: "中国",
  international: "国际"
};

export const TYPES = {
  guideline: "综合指南",
  focused: "专题指南",
  living: "动态指南",
  update: "专题更新",
  consensus: "共识 / 路径",
  research: "研究证据"
};

export const GUIDELINES = [
  {
    id: "hcc-china-2026",
    title: "原发性肝癌诊疗指南（2026年版）",
    shortTitle: "中国肝癌诊疗指南 2026",
    organ: "liver",
    region: "china",
    type: "guideline",
    source: "国家卫生健康委员会",
    sourceShort: "NHC",
    displayVersion: "2026 版",
    updatedAt: "2026-04-30",
    updatedLabel: "2026.04 发布",
    featured: true,
    status: "重点推荐",
    access: "open",
    localPdf: "./assets/pdfs/hcc-china-2026.pdf",
    localPdfPages: 226,
    summary:
      "中国肝癌临床诊疗的核心综合指南，覆盖筛查监测、影像与病理诊断、分期、外科、消融、介入及系统治疗。",
    why: "适合作为中国临床场景下的首要入口，便于从诊断到治疗选择建立完整路径。",
    scope: ["筛查与诊断", "分期评估", "外科治疗", "介入治疗", "系统治疗"],
    officialUrl:
      "https://www.nhc.gov.cn/yzygj/c100067/202604/3371c9cb2f7f4f55b18c709ff2c53ab8/files/%E5%8E%9F%E5%8F%91%E6%80%A7%E8%82%9D%E7%99%8C%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882026%E7%89%88%EF%BC%89.pdf",
    officialLabel: "直接下载官方全文 PDF",
    doi: "10.3760/cma.j.cn112139-20260410-00150",
    pmid: "42056046",
    citation:
      "中华人民共和国国家卫生健康委员会. 原发性肝癌诊疗指南（2026年版）. 中华外科杂志, 2026, 64(6): 549-580.",
    pubmedTitle: "Guideline for diagnosis and treatment of hepatocellular carcinoma（2026 edition）."
  },
  {
    id: "hcc-china-pvtt-2026",
    title: "中国肝细胞癌合并门静脉癌栓诊疗指南（2026年版）",
    shortTitle: "中国肝癌门静脉癌栓指南 2026",
    organ: "liver",
    region: "china",
    type: "focused",
    source: "中国肝癌协会 / 中国医师协会",
    sourceShort: "CN-HCC",
    displayVersion: "2026 版",
    updatedAt: "2026-02-12",
    updatedLabel: "2026.02 发布",
    featured: true,
    status: "2026 专题",
    summary:
      "针对肝细胞癌合并门静脉癌栓的中国专题指南，采用程氏分型，并覆盖外科、HAIC、TACE、放疗、系统治疗及转化治疗。",
    why: "适合处理国际指南差异较大、需要结合肝功能、可切除性和癌栓分型进行个体化决策的中国临床场景。",
    scope: ["门静脉癌栓", "程氏分型", "HAIC", "联合治疗", "转化治疗"],
    officialUrl:
      "https://doi.org/10.3760/cma.j.cn112137-20251211-03271",
    officialLabel: "查看 DOI 原文",
    doi: "10.3760/cma.j.cn112137-20251211-03271",
    pmid: "41672891",
    citation:
      "中国肝癌协会, 中国医师协会. 中国肝细胞癌合并门静脉癌栓诊疗指南（2026年版）. 中华医学杂志, 2026, 106: 41-55.",
    pubmedTitle:
      "Guidelines for diagnosis and treatment of hepatocellular carcinoma with portal vein tumor thrombus in China(2026 edition)."
  },
  {
    id: "hcc-china-tace-2026",
    title: "中国肝细胞癌经动脉介入治疗指南（2026年版）",
    shortTitle: "中国肝癌 TACE 指南 2026",
    organ: "liver",
    region: "china",
    type: "focused",
    source: "中国医师协会介入医师分会临床指南委员会",
    sourceShort: "CCI",
    displayVersion: "2026 版",
    updatedAt: "2026-06-02",
    updatedLabel: "2026.06 发布",
    featured: false,
    status: "2026 专题",
    summary:
      "中国肝细胞癌经动脉介入治疗专题指南，覆盖治疗适应证、技术路径、围术期管理、联合治疗与随访评估。",
    why: "适合在 TACE 与其他局部或系统治疗的联合决策中，使用中国本土适应证和操作规范进行核对。",
    scope: ["TACE", "介入适应证", "联合治疗", "围术期管理", "疗效评估"],
    officialUrl:
      "https://doi.org/10.3760/cma.j.cn112137-20260211-00457",
    officialLabel: "查看 DOI 原文",
    doi: "10.3760/cma.j.cn112137-20260211-00457",
    pmid: "42097631",
    citation:
      "中国医师协会介入医师分会临床指南委员会. 中国肝细胞癌经动脉介入治疗临床实践指南（2026年版）. 中华医学杂志, 2026, 106(20): 1998-2021.",
    pubmedTitle:
      "Chinese clinical practice guidelines for transarterial interventions of hepatocellular carcinoma (2026 edition)."
  },
  {
    id: "hcc-nccn",
    title: "NCCN 肝细胞癌临床实践指南",
    shortTitle: "NCCN Hepatocellular Carcinoma",
    organ: "liver",
    region: "international",
    type: "living",
    source: "National Comprehensive Cancer Network",
    sourceShort: "NCCN",
    displayVersion: "官方实时版本",
    updatedAt: "2026-11-11",
    updatedLabel: "持续更新",
    featured: true,
    status: "实时入口",
    summary:
      "以多学科决策和治疗流程见长的美国综合指南。实际版本号、具体推荐与更新日期在 NCCN 官方页面持续变化。",
    why: "适合快速查看风险分层、治疗路径和药物方案的系统化表述；访问全文通常需要 NCCN 账号。",
    scope: ["风险分层", "治疗路径", "系统治疗", "随访"],
    officialUrl:
      "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1514",
    officialLabel: "打开 NCCN 官方入口",
    doi: "",
    pmid: "",
    citation:
      "NCCN Clinical Practice Guidelines in Oncology: Hepatocellular Carcinoma. NCCN, current version.",
    pubmedTitle: ""
  },
  {
    id: "hcc-esmo-2025",
    title: "ESMO 肝细胞癌诊断、治疗与随访指南",
    shortTitle: "ESMO Hepatocellular Carcinoma",
    organ: "liver",
    region: "international",
    type: "guideline",
    source: "European Society for Medical Oncology",
    sourceShort: "ESMO",
    displayVersion: "2025",
    updatedAt: "2025-05-01",
    updatedLabel: "2025.05 发布",
    featured: false,
    status: "已收录",
    access: "open",
    summary:
      "欧洲肿瘤内科学会综合指南，强调多学科诊疗、证据分级与治疗线次，并附诊断、治疗和随访建议。",
    why: "适合了解欧洲证据框架及与中国、NCCN 路径之间的差异。",
    scope: ["诊断", "治疗决策", "系统治疗", "随访"],
    officialUrl:
      "https://www.esmo.org/guidelines/esmo-clinical-practice-guideline-hepatocellular-carcinoma",
    officialLabel: "直接阅读 ESMO 全文",
    doi: "10.1016/j.annonc.2025.02.006",
    pmid: "39986353",
    citation:
      "ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2025;36(5):491-506.",
    pubmedTitle:
      "Hepatocellular carcinoma: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up."
  },
  {
    id: "hcc-ihpba-2026",
    title: "IHPBA 2026 肝癌资源可及性全球指南",
    shortTitle: "IHPBA Global HCC Guideline",
    organ: "liver",
    region: "international",
    type: "guideline",
    source: "International Hepato-Pancreato-Biliary Association",
    sourceShort: "IHPBA",
    displayVersion: "2026",
    updatedAt: "2026-09-30",
    updatedLabel: "2026.09 发布",
    featured: false,
    status: "2026 新收录",
    access: "abstract",
    summary:
      "面向医疗资源受限场景的全球肝癌管理指南，补充了高收入国家路径之外的分层决策与资源适配。",
    why: "适合需要结合药物、技术和转诊资源可及性进行本土化判断的团队。",
    scope: ["资源分层", "诊疗路径", "转诊", "系统治疗"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42869716/",
    officialLabel: "查看 PubMed 记录",
    doi: "10.1016/j.hpb.2026.08.2009",
    pmid: "42869716",
    citation:
      "IHPBA 2026 global guideline for the management of hepatocellular carcinoma in resource-constrained healthcare settings. HPB (Oxford). 2026.",
    pubmedTitle:
      "IHPBA 2026 global guideline for the management of hepatocellular carcinoma in resource-constrained healthcare settings."
  },
  {
    id: "hcc-asco-2024",
    title: "ASCO 晚期肝细胞癌系统治疗指南更新",
    shortTitle: "ASCO Advanced HCC",
    organ: "liver",
    region: "international",
    type: "update",
    source: "American Society of Clinical Oncology",
    sourceShort: "ASCO",
    displayVersion: "2024",
    updatedAt: "2024-05-20",
    updatedLabel: "2024.05 更新",
    featured: false,
    status: "专题",
    access: "abstract",
    summary:
      "聚焦不可切除或晚期肝细胞癌的一、二线系统治疗选择，提供明确的证据基础与临床问题回答。",
    why: "当决策已进入系统治疗阶段，可作为综合指南之外的专题交叉核对入口。",
    scope: ["晚期 HCC", "一线治疗", "二线治疗", "药物选择"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/38502889/",
    officialLabel: "查看 PubMed 记录",
    doi: "10.1200/JCO.23.02745",
    pmid: "38502889",
    citation:
      "Systemic Therapy for Advanced Hepatocellular Carcinoma: ASCO Guideline Update. J Clin Oncol. 2024;42(15):1830-1850.",
    pubmedTitle:
      "Systemic Therapy for Advanced Hepatocellular Carcinoma: ASCO Guideline Update."
  },
  {
    id: "hcc-panasia-2026",
    title: "2026 亚洲版 ESMO 肝细胞癌临床实践指南",
    shortTitle: "Pan-Asian ESMO Hepatocellular Carcinoma 2026",
    organ: "liver",
    region: "international",
    type: "guideline",
    source: "ESMO / Asian oncology societies",
    sourceShort: "ESMO Asia",
    displayVersion: "2026 亚洲版",
    updatedAt: "2026-08-01",
    updatedLabel: "2026.08 发布",
    featured: true,
    status: "公开全文",
    access: "open",
    localPdf: "./assets/pdfs/hcc-panasia-2026.pdf",
    localPdfPages: 21,
    summary:
      "在 ESMO 肝癌指南基础上完成亚洲情境适配，兼顾亚洲病因构成、药物可及性、筛查体系与多学科资源配置。",
    why: "适合在中国与国际指南之间寻找区域化桥梁，并直接阅读无需登录的完整推荐与证据说明。",
    scope: ["亚洲适配", "诊断", "系统治疗", "局部治疗", "随访"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13542233/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1016/j.esmoop.2026.107771",
    pmid: "42660571",
    citation:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment, and follow-up of patients with hepatocellular carcinoma. ESMO Open. 2026;11(8):107771.",
    pubmedTitle:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment, and follow-up of patients with hepatocellular carcinoma."
  },
  {
    id: "hcc-china-open-2024",
    title: "中国肝癌诊疗指南（2024版·开放获取英文版）",
    shortTitle: "China Liver Cancer Guidelines 2024",
    organ: "liver",
    region: "china",
    type: "guideline",
    source: "中国肝癌指南专家组",
    sourceShort: "China-HCC",
    displayVersion: "2024 英文版",
    updatedAt: "2025-12-01",
    updatedLabel: "2024 版 · 2025 发表",
    featured: true,
    status: "公开全文",
    access: "open",
    localPdf: "./assets/pdfs/hcc-china-open-2024.pdf",
    localPdfPages: 57,
    summary:
      "中国肝癌诊疗指南的开放获取英文发表版，系统呈现筛查、诊断、分期、外科、介入、放疗和系统治疗路径。",
    why: "适合需要立即阅读完整内容、但无法登录中文期刊账号的场景；最新中文版仍应优先核对 2026 年版。",
    scope: ["筛查诊断", "分期", "外科", "介入", "系统治疗"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12503762/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1159/000546574",
    pmid: "41063733",
    citation:
      "China Liver Cancer Guidelines for the Diagnosis and Treatment of Hepatocellular Carcinoma (2024 Edition). Liver Cancer. 2025;14(6):779-835.",
    pubmedTitle:
      "China Liver Cancer Guidelines for the Diagnosis and Treatment of Hepatocellular Carcinoma (2024 Edition)."
  },
  {
    id: "hcc-china-conversion-perioperative-2024",
    title: "中国原发性肝癌转化及围手术期治疗共识（2024版）",
    shortTitle: "中国肝癌转化及围手术期共识 2024",
    organ: "liver",
    region: "china",
    type: "consensus",
    source: "中国抗癌协会肝癌专业委员会转化治疗联盟",
    sourceShort: "CACA",
    displayVersion: "2024 英文版",
    updatedAt: "2026-06-01",
    updatedLabel: "2024 版 · 2026 发表",
    featured: false,
    status: "公开全文",
    access: "open",
    localPdf: "./assets/pdfs/hcc-china-conversion-perioperative-2024.pdf",
    localPdfPages: 29,
    summary:
      "聚焦原发性肝癌转化治疗、围手术期系统治疗与局部治疗组合、手术时机和术后管理，提供开放获取全文。",
    why: "适合不可切除肝癌的转化评估、MDT 再分期和围手术期路径讨论。",
    scope: ["转化治疗", "围手术期", "联合治疗", "手术时机", "MDT"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13247948/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.21037/hbsn-2025-129",
    pmid: "42273581",
    citation:
      "Chinese expert consensus on conversion and perioperative therapy of primary liver cancer (2024 edition). Hepatobiliary Surg Nutr. 2026;15(3):72.",
    pubmedTitle:
      "Chinese expert consensus on conversion and perioperative therapy of primary liver cancer (2024 edition)."
  },
  {
    id: "hcc-brazil-consensus-2026",
    title: "巴西肝癌预防、监测与早期发现多学科共识（2026）",
    shortTitle: "Brazilian HCC Prevention & Surveillance Consensus",
    organ: "liver",
    region: "international",
    type: "consensus",
    source: "Brazilian Society of Surgical Oncology / 13 national societies",
    sourceShort: "SBCO",
    displayVersion: "2026",
    updatedAt: "2026-08-17",
    updatedLabel: "2026.08 在线发表",
    featured: true,
    status: "开放全文",
    access: "open",
    localPdf: "./assets/pdfs/hcc-brazil-consensus-2026.pdf",
    localPdfPages: 20,
    summary:
      "由巴西外科肿瘤学会联合 13 家全国学会、43 名专家形成的肝癌共识，围绕 18 条推荐覆盖一级预防、风险分层监测、超声规范、小肝结节处理与选择性横断面影像。",
    why:
      "适合比较不同病因与资源环境下的肝癌筛查路径。其证据基础为非系统性文献回顾，具体监测策略仍需结合所在地区指南与医疗资源。",
    scope: ["一级预防", "风险分层监测", "超声筛查", "小肝结节", "早期发现"],
    officialUrl:
      "https://www.scielo.br/j/abcd/a/JvH4krFcgJKzybcsD775VbL/?lang=en",
    officialLabel: "直接阅读 SciELO 全文",
    doi: "10.1590/0102-672020260000018e1947",
    pmid: "42615769",
    citation:
      "Coimbra FJF, Godoy AL, Fernandes PHS, et al. Prevention, surveillance, and early detection of hepatocellular carcinoma - a Brazilian multidisciplinary consensus. Arq Bras Cir Dig. 2026;39:e1947.",
    pubmedTitle:
      "Prevention, surveillance, and early detection of hepatocellular carcinoma - a Brazilian multidisciplinary consensus."
  },
  {
    id: "hcc-brazil-treatment-consensus-2026",
    title: "巴西肝癌切除、肝移植与局部治疗多学科共识（2026）",
    shortTitle: "Brazilian HCC Curative & Local Therapy Consensus",
    organ: "liver",
    region: "international",
    type: "consensus",
    source: "Brazilian Society of Surgical Oncology / 13 national societies",
    sourceShort: "SBCO",
    displayVersion: "2026",
    updatedAt: "2026-11-21",
    updatedLabel: "2026 在线发表",
    featured: false,
    status: "开放全文",
    access: "open",
    summary:
      "巴西外科肿瘤学会联合 13 家全国学会，围绕 36 个临床问题形成肝癌切除、肝移植与局部治疗共识，覆盖可切除性、肝功能储备、移植适应证及消融与肝动脉介入路径。",
    why:
      "适合与现有筛查共识及中国、ESMO 路径并列查看。该共识强调资源分层和多学科整合，但需结合所在地区药物、技术与移植体系取舍。",
    scope: ["肝癌切除", "肝移植", "消融", "肝动脉介入", "MDT"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13810653/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1590/0102-672020260000057e1986",
    pmid: "43097550",
    citation:
      "Coimbra FJF, Godoy AL, Fernandes PHS, et al. Liver resection, transplantation, and local therapies for hepatocellular carcinoma: a Brazilian multidisciplinary consensus. Arq Bras Cir Dig. 2026;39:e1986.",
    pubmedTitle:
      "Liver resection, transplantation, and local therapies for hepatocellular carcinoma: a Brazilian multidisciplinary consensus."
  },
  {
    id: "btc-nccn",
    title: "NCCN 胆道恶性肿瘤临床实践指南",
    shortTitle: "NCCN Biliary Tract Cancers",
    organ: "biliary",
    region: "international",
    type: "living",
    source: "National Comprehensive Cancer Network",
    sourceShort: "NCCN",
    displayVersion: "官方实时版本",
    updatedAt: "2026-11-11",
    updatedLabel: "持续更新",
    featured: true,
    status: "实时入口",
    summary:
      "覆盖肝内、肝外胆管癌和胆囊癌的分期、可切除性评估、围手术期及晚期系统治疗路径。",
    why: "适合需要按解剖部位和治疗阶段快速定位建议的多学科团队。",
    scope: ["肝内胆管癌", "肝外胆管癌", "胆囊癌", "围手术期", "系统治疗"],
    officialUrl:
      "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1517",
    officialLabel: "打开 NCCN 官方入口",
    doi: "",
    pmid: "",
    citation:
      "NCCN Clinical Practice Guidelines in Oncology: Biliary Tract Cancers. NCCN, current version.",
    pubmedTitle: ""
  },
  {
    id: "btc-china-whole-course-2023",
    title: "中国胆道恶性肿瘤全程规范化管理共识（2023）",
    shortTitle: "中国胆道肿瘤全程管理共识",
    organ: "biliary",
    region: "china",
    type: "consensus",
    source: "中华医学会外科学分会胆道外科学组 / 中国医师协会",
    sourceShort: "CMA",
    displayVersion: "2023 版",
    updatedAt: "2024-06-01",
    updatedLabel: "2024.06 发表",
    featured: true,
    status: "公开 PDF",
    access: "open",
    localPdf: "./assets/pdfs/btc-china-whole-course-2023.pdf",
    localPdfPages: 10,
    summary:
      "面向胆道恶性肿瘤全程管理的中国专家共识，连接筛查诊断、手术、病理评估、辅助治疗、复发监测与晚期系统治疗。",
    why: "适合作为胆道肿瘤 MDT 的中国路径底稿。已检索到公开 PDF 镜像，正式引用仍以期刊 DOI 为准。",
    scope: ["全程管理", "胆管癌", "胆囊癌", "围手术期", "随访"],
    officialUrl:
      "https://www.ddzxhospital.com/library/up_f/file/20240725/202407251459309975.pdf",
    officialLabel: "打开公开全文 PDF",
    accessNote:
      "经网络检索找到的医院图书馆公开 PDF，共 10 页，元数据与《中华外科杂志》2024 年原文一致。",
    doi: "10.3760/cma.j.cn112139-20240203-00062",
    pmid: "38682619",
    citation:
      "中华医学会外科学分会胆道外科学组, 中国医师协会外科医师分会胆道外科专家工作组. 中国胆道恶性肿瘤全程规范化管理专家共识（2023）. 中华外科杂志, 2024, 62(6): 504-513.",
    pubmedTitle:
      "Chinese expert consensus on the whole-course standardized management of biliary tract cancer(2023)."
  },
  {
    id: "btc-china-hilar-2025",
    title: "中国肝门部胆管癌诊断与治疗共识（2025年版）",
    shortTitle: "中国肝门部胆管癌共识 2025",
    organ: "biliary",
    region: "china",
    type: "consensus",
    source: "中国肝门部胆管癌多中心专家组",
    sourceShort: "CN-hCCA",
    displayVersion: "2025 版",
    updatedAt: "2025-09-17",
    updatedLabel: "2025.09 发布",
    featured: false,
    status: "2025 共识",
    access: "open",
    summary:
      "由国内多中心多学科专家形成的肝门部胆管癌诊疗共识，覆盖筛查、诊断、分型分期、手术、局部治疗和系统治疗。",
    why: "适合肝门部胆管癌术前可切除性判断、胆道引流和 MDT 治疗路径的国内参考。",
    scope: ["肝门部胆管癌", "可切除性", "胆道引流", "手术", "系统治疗"],
    officialUrl:
      "https://www.jstage.jst.go.jp/article/bst/19/4/19_2025.01233/_pdf",
    officialLabel: "直接下载开放全文 PDF",
    doi: "10.5582/bst.2025.01233",
    pmid: "40803877",
    citation:
      "Chinese multicenter expert consensus on the diagnosis and treatment of hilar cholangiocarcinoma: 2025 edition. Biosci Trends. 2025;19(4):379-403.",
    pubmedTitle:
      "Chinese multicenter expert consensus on the diagnosis and treatment of hilar cholangiocarcinoma: 2025 edition."
  },
  {
    id: "btc-china-conversion-2025",
    title: "中国胆道恶性肿瘤转化治疗专家共识（2025）",
    shortTitle: "中国胆道肿瘤转化治疗共识 2025",
    organ: "biliary",
    region: "china",
    type: "consensus",
    source: "中华医学会外科学分会胆道外科学组 / 中国医师协会",
    sourceShort: "CMA",
    displayVersion: "2025 版",
    updatedAt: "2025-06-01",
    updatedLabel: "2025.06 发表",
    featured: true,
    status: "转化治疗",
    summary:
      "聚焦不可切除或临界可切除胆道恶性肿瘤的转化治疗，讨论病例选择、方案设计、疗效评估和转化后手术决策。",
    why: "适合在局部进展期胆道肿瘤中评估转化机会、设定再评估节点并组织多学科决策。",
    scope: ["转化治疗", "病例选择", "联合方案", "再评估", "转化后手术"],
    officialUrl:
      "https://doi.org/10.3760/cma.j.cn112139-20250310-00118",
    officialLabel: "查看 DOI 原文",
    doi: "10.3760/cma.j.cn112139-20250310-00118",
    pmid: "40258785",
    citation:
      "中华医学会外科学分会胆道外科学组, 中国医师协会外科医师分会胆道外科专家工作组. 中国胆道恶性肿瘤转化治疗专家共识（2025）. 中华外科杂志, 2025, 63(6): 453-460.",
    pubmedTitle:
      "Expert consensus on conversion therapy of biliary tract cancer (2025)."
  },
  {
    id: "btc-china-laparoscopic-icc-2026",
    title: "中国肝内胆管癌腹腔镜根治术临床实践指南（2026）",
    shortTitle: "中国肝内胆管癌腹腔镜指南 2026",
    organ: "biliary",
    region: "china",
    type: "focused",
    source: "中华医学会外科学分会胆道外科学组 / 中国医师协会",
    sourceShort: "CMA",
    displayVersion: "2026 版",
    updatedAt: "2026-10-01",
    updatedLabel: "2026.10 发布",
    featured: true,
    status: "2026 手术",
    summary:
      "围绕肝内胆管癌腹腔镜根治术的适应证、术前评估、淋巴结清扫、肝切除范围、联合切除与转化后手术形成实践推荐。",
    why: "适合外科团队在病例选择和关键技术环节中核对中国最新手术规范，并明确微创手术的边界。",
    scope: ["肝内胆管癌", "腹腔镜手术", "淋巴结清扫", "肝切除", "转化后手术"],
    officialUrl:
      "https://doi.org/10.3760/cma.j.cn112139-20260727-00324",
    officialLabel: "查看 DOI 原文",
    doi: "10.3760/cma.j.cn112139-20260727-00324",
    pmid: "42669434",
    citation:
      "中华医学会外科学分会胆道外科学组, 中国医师协会外科医师分会胆道外科专家工作组. 中国肝内胆管癌腹腔镜根治术临床实践指南（2026）. 中华外科杂志, 2026, 64(10): 1013-1020.",
    pubmedTitle:
      "Clinical practice guideline for laparoscopic radical resection of intrahepatic cholangiocarcinoma(2026)."
  },
  {
    id: "btc-esmo-2025",
    title: "ESMO 胆道恶性肿瘤管理指南中期更新",
    shortTitle: "ESMO Biliary Tract Cancer",
    organ: "biliary",
    region: "international",
    type: "update",
    source: "European Society for Medical Oncology",
    sourceShort: "ESMO",
    displayVersion: "2025 中期更新",
    updatedAt: "2025-01-01",
    updatedLabel: "2025.01 更新",
    featured: false,
    status: "中期更新",
    access: "open",
    localPdf: "./assets/pdfs/btc-esmo-2025.pdf",
    localPdfPages: 5,
    summary:
      "在 2023 版综合指南基础上更新胆道肿瘤管理中的关键进展，并与 ESMO 官方指南页联动。",
    why: "适合核对系统治疗与分子分型相关变化，再回到综合指南查看完整路径。",
    scope: ["分子检测", "系统治疗", "晚期管理", "更新条目"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11846563/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1016/j.esmoop.2024.104003",
    pmid: "39864891",
    citation:
      "ESMO Clinical Practice Guideline interim update on the management of biliary tract cancer. ESMO Open. 2025;10(1):104003.",
    pubmedTitle:
      "ESMO Clinical Practice Guideline interim update on the management of biliary tract cancer."
  },
  {
    id: "btc-asco-2026",
    title: "ASCO 晚期胆道肿瘤治疗动态指南",
    shortTitle: "ASCO Living Biliary Guideline",
    organ: "biliary",
    region: "international",
    type: "living",
    source: "American Society of Clinical Oncology",
    sourceShort: "ASCO",
    displayVersion: "Version 2026.1.0",
    updatedAt: "2026-10-14",
    updatedLabel: "2026.10 更新",
    featured: true,
    status: "动态版本",
    access: "abstract",
    summary:
      "聚焦晚期胆道肿瘤的系统治疗，采用动态指南形式持续纳入新证据，并标注版本号。",
    why: "适合在晚期治疗决策前快速查看最近一次证据更新和 ASCO 当前推荐。",
    scope: ["晚期胆道肿瘤", "系统治疗", "证据更新", "动态推荐"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42874012/",
    officialLabel: "查看 PubMed 记录",
    doi: "10.1200/JCO-26-02462",
    pmid: "42874012",
    citation:
      "Treatment of Advanced Biliary Tract Cancer: ASCO Living Guideline, Version 2026.1.0. J Clin Oncol. 2026.",
    pubmedTitle:
      "Treatment of Advanced Biliary Tract Cancer: ASCO Living Guideline, Version 2026.1.0."
  },
  {
    id: "btc-panasia-2024",
    title: "2024 亚洲版 ESMO 胆道肿瘤临床实践指南",
    shortTitle: "Pan-Asian ESMO Biliary Tract Cancer",
    organ: "biliary",
    region: "international",
    type: "guideline",
    source: "ESMO / Asian oncology societies",
    sourceShort: "ESMO Asia",
    displayVersion: "2024 亚洲版",
    updatedAt: "2024-08-01",
    updatedLabel: "2024.08 发布",
    featured: false,
    status: "公开全文",
    access: "open",
    localPdf: "./assets/pdfs/btc-panasia-2024.pdf",
    localPdfPages: 18,
    summary:
      "ESMO 胆道肿瘤指南的亚洲适配版本，针对区域内病因、诊疗资源、分子检测和药物可及性调整推荐路径。",
    why: "适合比较亚洲与会话所在地的实践条件，并直接阅读开放获取的完整指南。",
    scope: ["亚洲适配", "胆管癌", "胆囊癌", "分子检测", "系统治疗"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11410730/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1016/j.esmoop.2024.103647",
    pmid: "39232586",
    citation:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with biliary tract cancer. ESMO Open. 2024;9(8):103647.",
    pubmedTitle:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with biliary tract cancer."
  },
  {
    id: "bdi-china-prevention-2024",
    title: "腹腔镜胆囊切除术中胆管及血管损伤防范中国专家共识（2024版）",
    shortTitle: "中国胆管及血管损伤防范共识 2024",
    organ: "biliary",
    region: "china",
    type: "consensus",
    source: "中华医学会外科学分会胆道外科学组 / 中国医师协会外科医师分会胆道外科专家工作组",
    sourceShort: "CMA / CMDA",
    displayVersion: "2024 版",
    updatedAt: "2024-03-01",
    updatedLabel: "2024.03 发表",
    featured: true,
    status: "中国共识",
    access: "account",
    summary:
      "面向腹腔镜胆囊切除术的国内专家共识，聚焦胆管与血管损伤的危险因素、解剖辨识、关键安全操作、术中处置及培训体系。",
    why:
      "适合术前风险分层、困难胆囊决策、术中胆管损伤识别与科室安全流程建设；知网提供题录与摘要，全文下载通常需要账号或机构权限。",
    scope: ["胆管损伤", "血管损伤", "困难胆囊", "关键安全视野", "术中处置"],
    officialUrl:
      "https://read.cnki.net/web/Journal/Article/ZGWK202403002.html",
    officialLabel: "打开知网原文入口",
    accessNote:
      "本站不镜像受版权保护的全文；全文阅读或下载权限以中国知网和期刊页面为准。",
    doi: "",
    pmid: "",
    citation:
      "中华医学会外科学分会胆道外科学组, 中国医师协会外科医师分会胆道外科专家工作组. 腹腔镜胆囊切除术中胆管及血管损伤防范中国专家共识（2024版）[J]. 中国实用外科杂志, 2024, 44(3): 9-18, 23.",
    pubmedTitle: ""
  },
  {
    id: "bdi-safe-cholecystectomy-2020",
    title: "胆囊切除术中预防胆管损伤多学会实践指南与共识",
    shortTitle: "Safe Cholecystectomy Multi-society Consensus",
    organ: "biliary",
    region: "international",
    type: "guideline",
    source: "SAGES / AHPBA / IHPBA / SSAT / EAES",
    sourceShort: "Multi-society",
    displayVersion: "2020",
    updatedAt: "2020-07-01",
    updatedLabel: "2020.07 发表",
    featured: false,
    status: "预防指南",
    access: "abstract",
    summary:
      "由五个国际外科组织开展的多学会实践指南，围绕 18 个关键问题形成安全胆囊切除和胆管损伤预防建议，采用 GRADE 方法。",
    why:
      "适合建立胆囊切除安全操作、术中影像使用、困难病例处置与疑似损伤转诊的标准流程；多数推荐因证据确定性低而为条件推荐。",
    scope: ["关键安全视野", "术中胆道影像", "困难胆囊", "损伤预防", "转诊"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/32404658/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.1097/SLA.0000000000003791",
    pmid: "32404658",
    citation:
      "Brunt LM, Deziel DJ, Telem DA, et al. Safe Cholecystectomy Multi-society Practice Guideline and State of the Art Consensus Conference on Prevention of Bile Duct Injury During Cholecystectomy. Ann Surg. 2020;272(1):3-23.",
    pubmedTitle:
      "Safe Cholecystectomy Multi-society Practice Guideline and State of the Art Consensus Conference on Prevention of Bile Duct Injury During Cholecystectomy."
  },
  {
    id: "bdi-sages-ahpba-2025",
    title: "SAGES-AHPBA 2025 胆囊切除术后胆管损伤手术处理指南",
    shortTitle: "SAGES-AHPBA Bile Duct Injury 2025",
    organ: "biliary",
    region: "international",
    type: "guideline",
    source: "Society of American Gastrointestinal and Endoscopic Surgeons / Americas Hepato-Pancreato-Biliary Association",
    sourceShort: "SAGES / AHPBA",
    displayVersion: "2025",
    updatedAt: "2025-11-20",
    updatedLabel: "2025.11 在线发表",
    featured: true,
    status: "2025 国际指南",
    access: "abstract",
    summary:
      "聚焦胆囊切除术后胆管损伤确定性修复的时机与方式，采用 GRADE 形成修复时机、微创或开放、非手术或手术以及胆肠吻合方式建议。",
    why:
      "适合损伤已确诊后的修复路径讨论。指南总体证据确定性低至极低，具体决策仍需结合损伤分型、感染控制、术者经验和 HPB 中心条件。",
    scope: ["胆管损伤", "修复时机", "胆肠吻合", "微创修复", "HPB 转诊"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/41266841/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.1007/s00464-025-12352-6",
    pmid: "41266841",
    citation:
      "Calabrese EC, Slater BJ, Awad Z, et al. SAGES-AHPBA 2025 guideline for the surgical management of bile duct injury following cholecystectomy. Surg Endosc. 2026;40(1):1-17.",
    pubmedTitle:
      "SAGES-AHPBA 2025 guideline for the surgical management of bile duct injury following cholecystectomy."
  },
  {
    id: "bdi-sages-ahpba-review-2025",
    title: "SAGES-AHPBA 2025 胆管损伤手术处理系统综述与 Meta 分析",
    shortTitle: "SAGES-AHPBA BDI Evidence Review",
    organ: "biliary",
    region: "international",
    type: "research",
    source: "SAGES / AHPBA Guideline Panel",
    sourceShort: "SAGES / AHPBA",
    displayVersion: "2025 证据基础",
    updatedAt: "2025-12-01",
    updatedLabel: "2025.12 发表",
    featured: false,
    status: "指南证据",
    access: "abstract",
    summary:
      "支撑 SAGES-AHPBA 2025 胆管损伤指南的系统综述与 Meta 分析，汇总确定性修复时机、路径及胆肠吻合方式的比较证据。",
    why:
      "适合需要追踪指南推荐背后证据的人群，可核对研究数量、比较方向与证据空白，不应脱离指南单独外推。",
    scope: ["系统综述", "Meta 分析", "修复时机", "修复方式", "证据分级"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/41193912/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.1007/s00464-025-12357-1",
    pmid: "41193912",
    citation:
      "Esparham A, Calabrese EC, Ganescu O, et al. SAGES-AHPBA 2025: a systematic review and meta-analysis on the surgical management of bile duct injury following cholecystectomy. Surg Endosc. 2025;39(12):7905-7925.",
    pubmedTitle:
      "SAGES-AHPBA 2025: a systematic review and meta-analysis on the surgical management of bile duct injury following cholecystectomy."
  },
  {
    id: "bdi-life-meta-2025",
    title: "胆囊切除术后医源性胆管损伤管理：1995—2025 系统综述与 Meta 分析",
    shortTitle: "Iatrogenic BDI Management Meta-analysis",
    organ: "biliary",
    region: "international",
    type: "research",
    source: "Life (Basel) / MDPI",
    sourceShort: "Life",
    displayVersion: "2025",
    updatedAt: "2025-12-03",
    updatedLabel: "2025.12 发表",
    featured: true,
    status: "开放全文",
    access: "open",
    localPdf: "./assets/pdfs/bdi-life-meta-2025.pdf",
    localPdfPages: 23,
    summary:
      "纳入 28 项研究、超过 18,000 例患者的管理证据汇总：手术修复成功率高于内镜治疗，HPB 中心转诊与并发症降低相关，修复时机需结合感染控制和患者稳定度。",
    why:
      "适合快速读取胆管损伤治疗路径的量化证据；结论来自观察性研究和二次汇总，需注意原始研究异质性及适应证差异。",
    scope: ["系统综述", "Meta 分析", "修复时机", "HPB 转诊", "狭窄与成功率"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12734171/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.3390/life15121858",
    pmid: "41465797",
    citation:
      "Piriianu C, Toma EA, Enciu O, et al. Management of Iatrogenic Bile-Duct Injury After Cholecystectomy, 1995-2025: Systematic Review and Meta-Analysis. Life (Basel). 2025;15(12):1858.",
    pubmedTitle:
      "Management of Iatrogenic Bile-Duct Injury After Cholecystectomy, 1995-2025: Systematic Review and Meta-Analysis."
  },
  {
    id: "bdi-minimally-invasive-2026",
    title: "医源性胆管损伤微创修复的安全性与疗效：系统综述与 Meta 分析",
    shortTitle: "Minimally Invasive BDI Repair Meta-analysis",
    organ: "biliary",
    region: "international",
    type: "research",
    source: "Surgical Endoscopy",
    sourceShort: "Surg Endosc",
    displayVersion: "2026",
    updatedAt: "2026-03-30",
    updatedLabel: "2026.03 在线发表",
    featured: false,
    status: "开放全文",
    access: "open",
    localPdf: "./assets/pdfs/bdi-minimally-invasive-2026.pdf",
    localPdfPages: 19,
    summary:
      "汇总 16 项研究、246 例微创胆管损伤修复：总体并发症 16.2%，胆漏 4.8%，吻合口狭窄 3.9%，中转开放 2.3%。",
    why:
      "适合了解腹腔镜或机器人修复的短期结果与技术边界。现有证据以病例系列为主，不能据此把微创修复推广为所有损伤的首选。",
    scope: ["微创修复", "腹腔镜", "机器人", "胆肠吻合", "术后并发症"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13161001/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1007/s00464-026-12715-7",
    pmid: "42377515",
    citation:
      "Alogakos M, Ghani A, Ayesh AR, et al. Minimally invasive repair of iatrogenic bile duct injuries: a systematic review and meta-analysis. Surg Endosc. 2026;40(5):3609-3627.",
    pubmedTitle:
      "Minimally invasive repair of iatrogenic bile duct injuries: a systematic review and meta-analysis."
  },
  {
    id: "bdi-china-endoscopic-vs-surgery-2023",
    title: "迟发性医源性胆管损伤：内镜与外科治疗的倾向评分匹配研究",
    shortTitle: "中国迟发性胆管损伤内镜与手术比较",
    organ: "biliary",
    region: "china",
    type: "research",
    source: "中华医学杂志 / 兰州大学第一医院",
    sourceShort: "NCM / LZU",
    displayVersion: "2023",
    updatedAt: "2023-10-01",
    updatedLabel: "2023.10 发表",
    featured: false,
    status: "中国研究",
    access: "abstract",
    summary:
      "129 例 SG 1～2 级迟发性医源性胆管损伤的回顾性队列，匹配后各 48 例；在胆管连续性存在的患者中，内镜治疗手术时间和住院更短、严重并发症更少。",
    why:
      "适合了解中国单中心真实世界证据；结论限于特定分型、胆管连续性和有经验的诊疗团队，不能直接外推至横断或高位复杂损伤。",
    scope: ["内镜治疗", "外科修复", "Strasberg-Bismuth E1", "倾向评分匹配", "中国队列"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/37653989/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.3760/cma.j.cn112139-20230119-00033",
    pmid: "37653989",
    citation:
      "Han HT, Yue P, Meng WB, et al. The comparison between endoscopic and surgical treatment of delayed iatrogenic bile duct injury by propensity score matching. Zhonghua Wai Ke Za Zhi. 2023;61(10):871-879.",
    pubmedTitle:
      "The comparison between endoscopic and surgical treatment of delayed iatrogenic bile duct injury by propensity score matching."
  },
  {
    id: "pdac-nccn",
    title: "NCCN 胰腺腺癌临床实践指南",
    shortTitle: "NCCN Pancreatic Adenocarcinoma",
    organ: "pancreas",
    region: "international",
    type: "living",
    source: "National Comprehensive Cancer Network",
    sourceShort: "NCCN",
    displayVersion: "官方实时版本",
    updatedAt: "2026-11-11",
    updatedLabel: "持续更新",
    featured: true,
    status: "实时入口",
    summary:
      "覆盖胰腺癌诊断、遗传风险评估、可切除性分层、围手术期和晚期系统治疗的完整决策路径。",
    why: "适合作为 MDT 讨论前的路径底稿，注意核对页面上的当前版本号与最新修订。",
    scope: ["可切除性", "围手术期", "局部晚期", "转移性治疗", "遗传评估"],
    officialUrl:
      "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1455",
    officialLabel: "打开 NCCN 官方入口",
    doi: "",
    pmid: "",
    citation:
      "NCCN Clinical Practice Guidelines in Oncology: Pancreatic Adenocarcinoma. NCCN, current version.",
    pubmedTitle: ""
  },
  {
    id: "pdac-china-national-2022",
    title: "中国胰腺癌诊疗指南（2022年版）",
    shortTitle: "中国胰腺癌国家指南 2022",
    organ: "pancreas",
    region: "china",
    type: "guideline",
    source: "国家卫生健康委员会",
    sourceShort: "NHC",
    displayVersion: "2022 版",
    updatedAt: "2022-06-30",
    updatedLabel: "2022.06 发表",
    featured: true,
    status: "国家指南",
    access: "open",
    localPdf: "./assets/pdfs/pdac-china-national-2022.pdf",
    localPdfPages: 27,
    summary:
      "中国国家级胰腺癌综合诊疗指南的英文发表版本，覆盖筛查诊断、分期、可切除性评估、外科、放疗、系统治疗与随访。",
    why: "适合作为中国胰腺癌综合路径入口；使用时应与 2025 年精准检测共识及后续国际更新交叉核对。",
    scope: ["诊断与分期", "可切除性", "外科治疗", "系统治疗", "随访"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273582/",
    officialLabel: "查看 PMC 全文",
    doi: "10.21147/j.issn.1000-9604.2022.03.05",
    pmid: "35873891",
    citation:
      "National guidelines for diagnosis and treatment of pancreatic cancer 2022 in China (English version). Chin J Cancer Res. 2022;34(3):238-255.",
    pubmedTitle:
      "National guidelines for diagnosis and treatment of pancreatic cancer 2022 in China (English version)."
  },
  {
    id: "pdac-china-csco-2022",
    title: "CSCO 胰腺癌诊疗指南（2022）",
    shortTitle: "CSCO 胰腺癌指南 2022",
    organ: "pancreas",
    region: "china",
    type: "guideline",
    source: "中国临床肿瘤学会（CSCO）",
    sourceShort: "CSCO",
    displayVersion: "2022 版",
    updatedAt: "2022-12-01",
    updatedLabel: "2022.12 发表",
    featured: false,
    status: "学会指南",
    access: "open",
    localPdf: "./assets/pdfs/pdac-china-csco-2022.pdf",
    localPdfPages: 11,
    summary:
      "CSCO 胰腺癌诊断与治疗指南的国际期刊版本，提供面向中国临床实践的分层推荐和诊疗路径。",
    why: "适合与国家级综合指南并列查看，重点关注适合中国药物可及性和临床实践条件的推荐层级。",
    scope: ["诊疗路径", "分层推荐", "系统治疗", "中国实践", "随访"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11256594/",
    officialLabel: "查看 PMC 全文",
    doi: "10.1016/j.jncc.2022.08.006",
    pmid: "39036552",
    citation:
      "Chinese Society of Clinical Oncology (CSCO): Clinical guidelines for the diagnosis and treatment of pancreatic cancer. J Natl Cancer Cent. 2022;2(4):205-215.",
    pubmedTitle:
      "Chinese Society of Clinical Oncology (CSCO): Clinical guidelines for the diagnosis and treatment of pancreatic cancer."
  },
  {
    id: "pdac-china-precision-2025",
    title: "中国胰腺癌精准检测与分子诊断专家共识（2025）",
    shortTitle: "中国胰腺癌精准检测共识 2025",
    organ: "pancreas",
    region: "china",
    type: "consensus",
    source: "CSCO 胰腺癌专家委员会",
    sourceShort: "CSCO",
    displayVersion: "2025 版",
    updatedAt: "2026-09-01",
    updatedLabel: "2025 共识 · 2026 发表",
    featured: true,
    status: "2025 共识",
    access: "abstract",
    summary:
      "CSCO 胰腺癌专家委员会的多学科共识，覆盖胚系与体细胞检测、KRAS/BRCA/MSI 等标志物、液体活检和精准影像。",
    why: "适合在病理诊断阶段规划分子检测，并为靶向和免疫治疗决策建立可复现的检测路径。",
    scope: ["分子检测", "KRAS", "BRCA", "MSI", "液体活检"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42498744/",
    officialLabel: "查看 PubMed 记录",
    doi: "10.1038/s41416-026-03522-x",
    pmid: "42498744",
    citation:
      "Chinese expert consensus on precision testing and molecular diagnosis of pancreatic cancer (2025). Br J Cancer. 2026;135(6):845-855.",
    pubmedTitle:
      "Chinese expert consensus on precision testing and molecular diagnosis of pancreatic cancer (2025)."
  },
  {
    id: "pdac-panasia-2025",
    title: "2025 亚洲版 ESMO 胰腺癌临床实践指南",
    shortTitle: "Pan-Asian ESMO Pancreatic Cancer",
    organ: "pancreas",
    region: "international",
    type: "guideline",
    source: "ESMO / Asian oncology societies",
    sourceShort: "ESMO Asia",
    displayVersion: "2025 亚洲版",
    updatedAt: "2025-10-01",
    updatedLabel: "2025.10 发布",
    featured: true,
    status: "公开全文",
    access: "open",
    localPdf: "./assets/pdfs/pdac-panasia-2025.pdf",
    localPdfPages: 28,
    summary:
      "在 ESMO 胰腺癌指南基础上进行亚洲情境适配，覆盖可切除性、围手术期治疗、局部晚期及转移性疾病管理。",
    why: "适合在亚洲药物可及性和诊疗资源框架下阅读完整路径，并与 NCCN、中国指南交叉核对。",
    scope: ["亚洲适配", "可切除性", "围手术期", "系统治疗", "随访"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12546840/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1016/j.esmoop.2025.105826",
    pmid: "41067164",
    citation:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with pancreatic cancer. ESMO Open. 2025;10(10):105826.",
    pubmedTitle:
      "Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with pancreatic cancer."
  },
  {
    id: "pdac-esmo-2023",
    title: "ESMO 胰腺癌诊断、治疗与随访指南",
    shortTitle: "ESMO Pancreatic Cancer",
    organ: "pancreas",
    region: "international",
    type: "guideline",
    source: "European Society for Medical Oncology",
    sourceShort: "ESMO",
    displayVersion: "2023 主指南",
    updatedAt: "2023-11-01",
    updatedLabel: "2023.11 发布",
    featured: false,
    status: "主指南",
    access: "open",
    summary:
      "欧洲胰腺癌综合指南，系统覆盖诊断、分期、手术、放疗、系统治疗和随访。",
    why: "用作完整路径参考；系统治疗部分应结合其后的 Express Update 一起查看。",
    scope: ["诊断与分期", "外科治疗", "放疗", "系统治疗", "随访"],
    officialUrl:
      "https://www.esmo.org/guidelines/esmo-clinical-practice-guideline-pancreatic-cancer",
    officialLabel: "直接阅读 ESMO 全文",
    doi: "10.1016/j.annonc.2023.08.009",
    pmid: "37678671",
    citation:
      "Pancreatic cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2023;34(11):987-1002.",
    pubmedTitle:
      "Pancreatic cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up."
  },
  {
    id: "pdac-esmo-2025",
    title: "ESMO 转移性胰腺癌治疗 Express Update（2025）",
    shortTitle: "ESMO Metastatic Pancreatic Cancer 2025",
    organ: "pancreas",
    region: "international",
    type: "update",
    source: "European Society for Medical Oncology",
    sourceShort: "ESMO",
    displayVersion: "2025 Express Update",
    updatedAt: "2025-04-09",
    updatedLabel: "2025.04 更新",
    featured: true,
    status: "2025 更新",
    access: "open",
    localPdf: "./assets/pdfs/pdac-esmo-2025.pdf",
    localPdfPages: 4,
    summary:
      "针对转移性胰腺癌一线和二线系统治疗的快速更新，纳入 NALIRIFOX 一线推荐及 FOLFIRINOX 后吉西他滨联合白蛋白紫杉醇治疗。",
    why: "适合与 2023 年 ESMO 主指南配合阅读，快速定位一线方案与二线治疗选择的更新。",
    scope: ["转移性 PDAC", "NALIRIFOX", "FOLFIRINOX", "二线治疗"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12125698/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1016/j.esmoop.2025.104528",
    pmid: "40287191",
    citation:
      "ESMO Clinical Practice Guideline Express Update on the management of metastatic pancreatic cancer. ESMO Open. 2025;10(4):104528.",
    pubmedTitle:
      "ESMO Clinical Practice Guideline Express Update on the management of metastatic pancreatic cancer."
  },
  {
    id: "pdac-esmo-2026",
    title: "ESMO 转移性胰腺癌 daraxonrasib 快速更新（2026）",
    shortTitle: "ESMO daraxonrasib Update 2026",
    organ: "pancreas",
    region: "international",
    type: "update",
    source: "European Society for Medical Oncology",
    sourceShort: "ESMO",
    displayVersion: "2026 Express Update",
    updatedAt: "2026-11-01",
    updatedLabel: "2026.11 更新",
    featured: true,
    status: "最新更新",
    access: "abstract",
    summary:
      "针对转移性胰腺癌中 daraxonrasib 证据的快速更新，是 2023 主指南和 2025 系统治疗更新之后的专题补充。",
    why: "用于追踪分子靶向治疗的新证据；正式推荐需核对期刊全文、适应证和本地药物可及性。",
    scope: ["转移性 PDAC", "daraxonrasib", "分子靶向", "新证据"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42617733/",
    officialLabel: "查看 PubMed 记录",
    doi: "10.1016/j.annonc.2026.08.003",
    pmid: "42617733",
    citation:
      "ESMO Clinical Practice Guideline Express Update on daraxonrasib in the treatment of metastatic pancreatic cancer. Ann Oncol. 2026;37:1463-1466.",
    pubmedTitle:
      "ESMO Clinical Practice Guideline Express Update on daraxonrasib in the treatment of metastatic pancreatic cancer."
  },
  {
    id: "pdac-rediscover-2024",
    title: "REDISCOVER 交界可切除及局部晚期胰腺癌围手术期指南",
    shortTitle: "REDISCOVER Pancreatic Perioperative Care",
    organ: "pancreas",
    region: "international",
    type: "consensus",
    source: "REDISCOVER International Consortium",
    sourceShort: "REDISCOVER",
    displayVersion: "2024",
    updatedAt: "2024-07-01",
    updatedLabel: "2024.07 发布",
    featured: false,
    status: "围手术期",
    access: "open",
    localPdf: "./assets/pdfs/pdac-rediscover-2024.pdf",
    localPdfPages: 10,
    summary:
      "面向交界可切除和局部晚期胰腺癌外科患者的国际围手术期管理建议，补充综合指南中的手术细节。",
    why: "适合术前评估、新辅助治疗后的再分期及围手术期路径核对。",
    scope: ["交界可切除", "局部晚期", "新辅助", "围手术期管理"],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11161250/",
    officialLabel: "直接阅读 PMC 全文",
    doi: "10.1097/SLA.0000000000006248",
    pmid: "38407228",
    citation:
      "REDISCOVER International Guidelines on the Perioperative Care of Surgical Patients With Borderline-resectable and Locally Advanced Pancreatic Cancer. Ann Surg. 2024;280(1):56-65.",
    pubmedTitle:
      "REDISCOVER International Guidelines on the Perioperative Care of Surgical Patients With Borderline-resectable and Locally Advanced Pancreatic Cancer."
  },
  {
    id: "pdac-astro-2026",
    title: "ASTRO 胰腺癌放射治疗临床实践指南（2026）",
    shortTitle: "ASTRO Pancreatic Cancer RT Guideline 2026",
    organ: "pancreas",
    region: "international",
    type: "focused",
    source: "American Society for Radiation Oncology",
    sourceShort: "ASTRO",
    displayVersion: "2026",
    updatedAt: "2026-08-11",
    updatedLabel: "2026.08 在线发表",
    featured: true,
    status: "放疗专题",
    access: "abstract",
    summary:
      "基于系统文献回顾和分级共识方法，覆盖可切除、交界可切除、局部晚期、转移及姑息场景的放疗适应证、时机、剂量分割、靶区和实施技术。",
    why:
      "适合放疗科与胰腺 MDT 在围手术期、局部晚期和姑息治疗中核对放疗角色。该指南不替代外科、内科及影像专科对完整治疗路径的判断。",
    scope: ["放疗适应证", "剂量分割", "靶区", "局部晚期", "姑息治疗"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42580553/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.1016/j.prro.2026.07.002",
    pmid: "42580553",
    citation:
      "Chuong MD, Jethwa KR, Ludmir E, et al. Radiation Therapy for Pancreatic Cancer: An ASTRO Clinical Practice Guideline. Pract Radiat Oncol. 2026;16(6):598-625.",
    pubmedTitle:
      "Radiation Therapy for Pancreatic Cancer: An ASTRO Clinical Practice Guideline."
  },
  {
    id: "pdac-danish-ipmn-2026",
    title: "丹麦胰腺癌协作组胰腺 IPMN 管理共识（2026）",
    shortTitle: "Danish Pancreatic IPMN Consensus 2026",
    organ: "pancreas",
    region: "international",
    type: "consensus",
    source: "Danish Pancreatic Cancer Group",
    sourceShort: "DPCG",
    displayVersion: "2026",
    updatedAt: "2026-09-01",
    updatedLabel: "2026.09 在线发表",
    featured: false,
    status: "IPMN 共识",
    access: "abstract",
    summary:
      "放射科与胰腺外科多学科共识，建议以 MRI/MRCP 作为胰腺 IPMN 诊断和监测的主要方式，按高危征象、可疑特征和随访间变化进行风险分层。",
    why:
      "适合胰腺囊性病变门诊与 MDT 讨论。共识基于叙述性文献回顾、既有国际指南和专家讨论，未采用正式 Delphi 流程，适用性需结合当地监测体系。",
    scope: ["IPMN", "MRI/MRCP", "风险分层", "随访终止", "手术评估"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/42678719/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    doi: "10.1177/02841851261477089",
    pmid: "42678719",
    citation:
      "Abdolalizadeh B, Fristrup C, Larsen LP, Fallentin E, Ewertsen C. Danish Pancreatic Cancer Group consensus guidelines on the management of pancreatic IPMN. Acta Radiol. 2026;67(10):859-867.",
    pubmedTitle:
      "Danish Pancreatic Cancer Group consensus guidelines on the management of pancreatic IPMN."
  },
  {
    id: "hcc-icg-hyperselective-lap-alr-2026",
    title: "超选择性门静脉造影辅助 ICG 阳性染色腹腔镜解剖性肝切除",
    shortTitle: "ICG 超选择性染色辅助腹腔镜 ALR",
    organ: "liver",
    region: "international",
    type: "research",
    source: "Surgical Endoscopy / 远东纪念医院",
    sourceShort: "Surg Endosc",
    displayVersion: "2026 在线发表",
    updatedAt: "2026-11-24",
    updatedLabel: "2026.11 在线发表",
    featured: false,
    status: "技术可行性研究",
    access: "abstract",
    summary:
      "单中心回顾性研究比较 DSA 超选择性门静脉置管 ICG 阳性染色与非 ICG 解剖性肝切除：单次穿刺成功 27/27，满意染色 25/27，R0 切除 100%，但含造影的合计手术时间明显更长。",
    why:
      "适合评估 ICG 导航在腹腔镜解剖性肝切除中的技术路径和资源前提，不宜据此把该技术视为常规标准。研究依赖杂交手术室、介入放射、辐射与造影剂，且为小样本单中心回顾性设计。",
    scope: ["ICG 阳性染色", "解剖性肝切除", "门静脉造影", "锥形束 CT", "倾向评分匹配"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/43076972/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    accessNote:
      "研究证据不等于指南推荐；技术实施需结合设备、团队、患者选择和当地规范。",
    doi: "10.1007/s00464-026-13537-3",
    pmid: "43076972",
    citation:
      "Siow TF, Hsieh CH, Huang CC, et al. Indocyanine green positive staining using a hyperselective portal vein angiographic approach in laparoscopic anatomical liver resection for hepatocellular carcinoma. Surg Endosc. Published online November 24, 2026. doi:10.1007/s00464-026-13537-3",
    pubmedTitle:
      "Indocyanine green positive staining using a hyperselective portal vein angiographic approach in laparoscopic anatomical liver resection for hepatocellular carcinoma."
  },
  {
    id: "biliary-icg-intraop-vs-preop-rct-2025",
    title: "术中低剂量与术前 ICG 用于腹腔镜胆囊切除近红外胆道造影的随机对照试验",
    shortTitle: "ICG 给药时机胆道造影 RCT",
    organ: "biliary",
    region: "china",
    type: "research",
    source: "Journal of the American College of Surgeons / 南方医科大学珠江医院",
    sourceShort: "J Am Coll Surg",
    displayVersion: "2025 正式发表",
    updatedAt: "2025-03-01",
    updatedLabel: "2025.03 发表",
    featured: false,
    status: "随机对照试验",
    access: "abstract",
    summary:
      "168 例腹腔镜胆囊切除患者的开放标签非劣效 RCT：术中 0.05 mg ICG 的 CBD–肝背景信号比不劣于术前 0.25 mg/kg；术中组肝背景荧光更低，达到关键安全视野更快。",
    why:
      "适合比较两种 ICG 给药流程在胆道可视化、背景噪声和工作流上的差异。研究以可视化为替代终点，不能证明胆管损伤发生率下降，仍需结合本中心设备和标准操作流程。",
    scope: ["ICG 给药时机", "近红外胆道造影", "关键安全视野", "信号背景比", "非劣效 RCT"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/39412164/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    accessNote:
      "研究比较的是可视化与流程结局，不等同于胆管损伤预防效果的指南推荐。",
    doi: "10.1097/XCS.0000000000001226",
    pmid: "39412164",
    citation:
      "Lin W, Tao H, Zeng X, et al. Efficacy of Intraoperative vs Preoperative Indocyanine Green Administration for Near-Infrared Cholangiography During Laparoscopic Cholecystectomy: An Open-Label, Noninferiority, Randomized Controlled Trial. J Am Coll Surg. 2025;240(3):245-253.",
    pubmedTitle:
      "Efficacy of Intraoperative vs Preoperative Indocyanine Green Administration for Near-Infrared Cholangiography During Laparoscopic Cholecystectomy: An Open-Label, Noninferiority, Randomized Controlled Trial."
  },
  {
    id: "hcc-imbrave050-adjuvant-updated-2026",
    title: "IMbrave050 更新分析：高危 HCC 根治后辅助阿替利珠单抗联合贝伐珠单抗",
    shortTitle: "IMbrave050 高危 HCC 辅助治疗",
    organ: "liver",
    region: "international",
    type: "research",
    source: "Journal of Hepatology / 全球多中心",
    sourceShort: "J Hepatol",
    displayVersion: "2026 更新分析",
    updatedAt: "2026-06-01",
    updatedLabel: "2026.06 更新发表",
    featured: false,
    status: "3 期随机试验更新分析",
    access: "abstract",
    summary:
      "668 例根治性切除或消融后的高复发风险 HCC：首次中期分析 RFS HR 0.72（95% CI 0.53–0.98），但更新分析 RFS HR 为 0.90（95% CI 0.72–1.12），早期信号未保持；中位随访约 35.1 个月，中位 RFS 33.2 vs 36.0 个月。OS 仍未成熟（HR 1.26，95% CI 0.85–1.87）。",
    why:
      "适合用来解释“早期阳性信号为什么必须等更新随访”。更新结果不支持把阿替利珠单抗联合贝伐珠单抗作为 HCC 辅助常规治疗；OS 数据未成熟，不能据此推断总生存获益或损害。",
    scope: ["辅助治疗", "免疫联合抗血管生成", "无复发生存", "总生存", "高危 HCC"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/41580093/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    accessNote:
      "这是更新分析，不是新的指南推荐。早期 RFS 信号未在更新后保持，临床决策仍需结合现行指南与患者选择。",
    doi: "10.1016/j.jhep.2026.01.006",
    pmid: "41580093",
    citation:
      "Yopp A, Chen M, Cheng AL, et al. Updated data from IMbrave050: Adjuvant atezolizumab plus bevacizumab for high-risk hepatocellular carcinoma. J Hepatol. 2026;84(6):1102-1111. doi:10.1016/j.jhep.2026.01.006",
    pubmedTitle:
      "Updated data from IMbrave050: Adjuvant atezolizumab plus bevacizumab for high-risk hepatocellular carcinoma."
  },
  {
    id: "hcc-keynote-937-adjuvant-2026",
    title: "KEYNOTE-937：HCC 根治后辅助帕博利珠单抗随机 3 期试验",
    shortTitle: "KEYNOTE-937 HCC 术后单药免疫",
    organ: "liver",
    region: "international",
    type: "research",
    source: "ClinicalTrials.gov / Merck Sharp & Dohme",
    sourceShort: "NCT03867084",
    displayVersion: "注册结果（2026-04-24 更新）",
    updatedAt: "2026-04-24",
    updatedLabel: "2026.04 结果更新",
    featured: false,
    status: "3 期随机试验注册结果",
    access: "open",
    summary:
      "959 例根治性切除或局部消融后达到完整影像学缓解的 HCC，随机接受帕博利珠单抗 200 mg 或安慰剂，最多 17 周期。中位随访约 50.7 个月，中位 RFS 46.7 vs 45.5 个月，RFS HR 1.06（95% CI 0.88–1.26；p=0.719），结果阴性；两组中位 OS 均未达到。",
    why:
      "用于说明术后单药免疫治疗未能改善 RFS。该结论只针对本试验的帕博利珠单抗单药方案，不能外推为所有免疫治疗或围手术期联合方案均无效。",
    scope: ["辅助治疗", "单药免疫治疗", "无复发生存", "总生存", "注册结果"],
    officialUrl: "https://clinicaltrials.gov/study/NCT03867084?tab=results",
    officialLabel: "查看 ClinicalTrials.gov 注册结果",
    accessNote:
      "当前公开来源为试验注册结果，尚无 PubMed 题名论文记录；不能把注册结果当作指南推荐，也不能据此给该试验补写 PMID 或 DOI。",
    doi: "",
    pmid: "",
    citation:
      "Merck Sharp & Dohme LLC. A Phase 3 Double-blinded, Two-arm Study to Evaluate the Safety and Efficacy of Pembrolizumab (MK-3475) Versus Placebo as Adjuvant Therapy in Participants With Hepatocellular Carcinoma and Complete Radiological Response After Surgical Resection or Local Ablation (KEYNOTE-937). ClinicalTrials.gov identifier: NCT03867084. Results updated April 24, 2026.",
    pubmedTitle:
      "KEYNOTE-937 adjuvant pembrolizumab versus placebo hepatocellular carcinoma complete radiological response surgical resection local ablation"
  },
  {
    id: "hcc-cares-009-perioperative-2025",
    title: "CARES-009：可切除中高危复发 HCC 围手术期卡瑞利珠单抗联合利沃塞尼随机试验",
    shortTitle: "CARES-009 HCC 围手术期治疗",
    organ: "liver",
    region: "china",
    type: "research",
    source: "The Lancet / 中国 16 家中心",
    sourceShort: "Lancet",
    displayVersion: "2025 正式发表",
    updatedAt: "2025-11-01",
    updatedLabel: "2025.11 发表",
    featured: true,
    status: "随机 2/3 期试验",
    access: "abstract",
    summary:
      "294 例 CNLC Ib–IIIa、无 Vp4 门静脉癌栓的可切除 HCC：2 周期新辅助卡瑞利珠单抗联合利沃塞尼、手术及辅助同方案使中位 EFS 延长至 42.1 个月，对照组为 19.4 个月（HR 0.59）。",
    why:
      "适合在可切除高危 HCC 的 MDT 中评估围手术期免疫联合抗血管生成治疗。EFS 获益明确，但 ≥3 级治疗相关不良事件达 38%，新辅助期发生 2 例治疗相关死亡，且 OS 尚未成熟。",
    scope: ["围手术期治疗", "免疫治疗", "抗血管生成", "无事件生存", "可切除 HCC"],
    officialUrl: "https://pubmed.ncbi.nlm.nih.gov/41125112/",
    officialLabel: "查看 PubMed 摘要与原文入口",
    accessNote:
      "研究证据不等于常规推荐；适用人群、手术窗口、毒性管理和 OS 成熟度均需在 MDT 中核对。",
    doi: "10.1016/S0140-6736(25)01720-9",
    pmid: "41125112",
    citation:
      "Wang Z, Fan J, et al. Perioperative camrelizumab plus rivoceranib versus surgery alone in patients with resectable hepatocellular carcinoma at intermediate or high risk of recurrence (CARES-009): a randomised phase 2/3 trial. Lancet. 2025;406(10515):2089-2099.",
    pubmedTitle:
      "Perioperative camrelizumab plus rivoceranib versus surgery alone in patients with resectable hepatocellular carcinoma at intermediate or high risk of recurrence (CARES-009): a randomised phase 2/3 trial."
  }

];

export const SOURCE_DIRECTORY = [
  {
    name: "国家卫生健康委员会",
    abbreviation: "NHC",
    description: "中国国家级诊疗规范与行业政策入口",
    url: "https://www.nhc.gov.cn/",
    mark: "华"
  },
  {
    name: "中华医学会",
    abbreviation: "CMA",
    description: "中华医学会及外科学分会胆道外科学组等指南入口",
    url: "https://www.cma.org.cn/",
    mark: "医"
  },
  {
    name: "中国临床肿瘤学会",
    abbreviation: "CSCO",
    description: "CSCO 指南、专家共识与肿瘤诊疗规范入口",
    url: "https://www.csco.org.cn/",
    mark: "C"
  },
  {
    name: "NCCN",
    abbreviation: "NCCN",
    description: "美国综合癌症网络，官方页面持续更新版本",
    url: "https://www.nccn.org/guidelines/category_1",
    mark: "N"
  },
  {
    name: "ESMO",
    abbreviation: "ESMO",
    description: "欧洲肿瘤内科学会临床实践指南",
    url: "https://www.esmo.org/guidelines",
    mark: "E"
  },
  {
    name: "ASCO",
    abbreviation: "ASCO",
    description: "美国临床肿瘤学会指南与动态指南",
    url: "https://www.asco.org/practice-patients/guidelines",
    mark: "A"
  },
  {
    name: "SAGES",
    abbreviation: "SAGES",
    description: "美国胃肠内镜外科医师学会，胆管损伤与安全胆囊切除指南入口",
    url: "https://www.sages.org/publications/guidelines/",
    mark: "S"
  },
  {
    name: "IHPBA",
    abbreviation: "IHPBA",
    description: "国际肝胆胰协会，关注全球与资源分层场景",
    url: "https://ihpba.org/",
    mark: "I"
  },
  {
    name: "PubMed",
    abbreviation: "PubMed",
    description: "检索指南、共识与版本更新的文献入口",
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    mark: "P"
  }
];

export const RADAR_QUERIES = {
  liver: {
    label: "肝癌",
    query:
      '("hepatocellular carcinoma"[Title] OR "liver cancer"[Title]) AND guideline[Publication Type]'
  },
  biliary: {
    label: "胆道疾病与损伤",
    query:
      '(("biliary tract cancer"[Title] OR cholangiocarcinoma[Title]) OR ("bile duct injury"[Title/Abstract] OR "biliary injury"[Title/Abstract])) AND (guideline[Publication Type] OR consensus[Title])'
  },
  pancreas: {
    label: "胰腺",
    query:
      '("pancreatic cancer"[Title] OR "pancreatic adenocarcinoma"[Title]) AND guideline[Publication Type]'
  }
};
