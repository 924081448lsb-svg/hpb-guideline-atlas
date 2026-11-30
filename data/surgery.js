export const SURGERY_TOPICS = [
  {
    id: "icg-hyperselective-anatomical-liver",
    code: "HCC / ICG",
    organ: "liver",
    category: "ICG 导航 · 解剖性肝切除",
    title: "超选择性门静脉造影辅助 ICG 阳性染色腹腔镜解剖性肝切除",
    question:
      "在腹腔镜解剖性肝切除中，能否更稳定地对目标门静脉支完成 ICG 染色，同时不牺牲肿瘤学结果与围手术期安全？",
    design: "单中心回顾性队列 · 1:2 倾向评分匹配",
    population:
      "2019–2024 年接受腹腔镜解剖性肝切除的 HCC 150 例；ICG 组 27 例，非 ICG 组 123 例。",
    technique:
      "DSA 下超选择性门静脉置管，锥形束 CT 核验切除边界，再以搏动式手动推注 ICG。",
    metrics: [
      { value: "27/27", label: "单次穿刺成功" },
      { value: "92.6%", label: "获得满意染色" },
      { value: "100%", label: "R0 切除" },
      { value: "270 vs 215", label: "手术时间 · 分钟" }
    ],
    metricNote:
      "造影操作中位 118 分钟；含造影的合计中位手术时间 380 分钟。主要并发症 11.1% vs 5.6%，OR 2.12（95% CI 0.45–10.09），P=0.395。",
    takeaway:
      "该技术显示较高的技术成功率，但依赖杂交手术室、介入放射与额外造影流程；单中心可行性结果不能直接升级为常规推荐。",
    prerequisites: [
      "具备术中 DSA / 锥形束 CT 的杂交手术室",
      "介入放射团队与外科团队协同",
      "可接受造影剂、辐射和更长麻醉时间"
    ],
    limits: [
      "单中心、单术者、回顾性设计",
      "ICG 组仅 27 例，匹配后仍可能存在残余混杂",
      "随访结果未证明长期肿瘤学优效"
    ],
    guidelineId: "hcc-icg-hyperselective-lap-alr-2026",
    relatedLabel: "中国原发性肝癌诊疗指南（2026年版）",
    pmid: "43076972",
    doi: "10.1007/s00464-026-13537-3"
  },
  {
    id: "icg-intraoperative-cholangiography",
    code: "BILIARY / ICG",
    organ: "biliary",
    category: "近红外胆道造影 · 给药时机",
    title: "术中低剂量 vs 术前 ICG：腹腔镜胆囊切除近红外胆道造影",
    question:
      "术中 0.05 mg ICG 能否在胆道可视化上不劣于术前 0.25 mg/kg，并减少患者往返和给药流程负担？",
    design: "单中心、开放标签、非劣效随机对照试验",
    population:
      "168 例接受腹腔镜胆囊切除的患者，按 1:1 随机分为术中组与术前组，各 84 例。",
    technique:
      "术中组给予 ICG 0.05 mg；术前组在手术前 1 天给予 0.25 mg/kg，比较信号背景比与术者评分。",
    metrics: [
      { value: "3.0 vs 3.1", label: "CBD–肝背景 SBR" },
      { value: "P=0.636", label: "非劣效比较" },
      { value: "9.4 vs 11.0", label: "达到 CVS · 分钟" },
      { value: "46.3 vs 70.4", label: "肝背景荧光强度" }
    ],
    metricNote:
      "肝总管可视化评分 4.1±0.7 vs 3.7±0.6，P<0.01；术中组肝背景荧光更低，关键安全视野显露更快。",
    takeaway:
      "CBD–肝背景 SBR 达到非劣效，术中给药还降低了肝背景荧光并加快 CVS 显露；但研究以可视化为替代终点，不能据此推断胆管损伤发生率下降。",
    prerequisites: [
      "近红外荧光腹腔镜系统",
      "标准化 ICG 剂量、给药时点和成像参数",
      "术者熟悉荧光胆道造影的判读与局限"
    ],
    limits: [
      "单中心、开放标签，共 168 例",
      "替代终点为胆道可视化，而非胆管损伤发生率",
      "结论需结合本中心设备与流程进行验证"
    ],
    guidelineId: "biliary-icg-intraop-vs-preop-rct-2025",
    relatedLabel: "胆囊切除术中预防胆管损伤多学会实践指南",
    pmid: "39412164",
    doi: "10.1097/XCS.0000000000001226"
  },
  {
    id: "cares-009-perioperative-hcc",
    code: "HCC / PERIOP",
    organ: "liver",
    category: "围手术期治疗 · 可切除 HCC",
    title: "CARES-009：可切除高危 HCC 围手术期卡瑞利珠单抗 + 利沃塞尼",
    question:
      "对复发风险中高、仍可切除的 HCC，手术前后加入免疫联合抗血管生成治疗能否改善无事件生存？",
    design: "中国 16 家中心 · 开放标签 · 随机 2/3 期试验",
    population:
      "CNLC Ib–IIIa、无 Vp4 门静脉癌栓及肝外转移的 HCC 294 例；围手术期组 148 例，单纯手术组 146 例。",
    technique:
      "2 周期新辅助卡瑞利珠单抗 + 利沃塞尼，随后手术，术后继续同方案辅助治疗。",
    metrics: [
      { value: "42.1 vs 19.4", label: "中位 EFS · 月" },
      { value: "HR 0.59", label: "95% CI 0.41–0.85" },
      { value: "38%", label: "≥3 级治疗相关 AE" },
      { value: "2 例", label: "新辅助期治疗相关死亡" }
    ],
    metricNote:
      "中位随访 21.3 个月；EFS 差异 P=0.0040。总生存尚未成熟，围手术期组 ≥3 级治疗相关不良事件为 53 例。",
    takeaway:
      "围手术期方案显著改善 EFS，但毒性负担和治疗相关死亡不可忽视；在 OS 成熟前，不能据此改变所有可切除 HCC 的常规治疗路径。",
    prerequisites: [
      "复发风险中高且经 MDT 判断可切除",
      "无 Vp4 门静脉癌栓与肝外转移",
      "具备免疫相关毒性监测、手术窗口评估和全程管理能力"
    ],
    limits: [
      "OS 尚未成熟，需继续随访",
      "开放标签，主要终点由未设盲的研究者评估",
      "不能外推至 Vp4、肝外转移或低复发风险人群"
    ],
    guidelineId: "hcc-cares-009-perioperative-2025",
    relatedLabel: "中国原发性肝癌转化及围手术期治疗共识（2024版）",
    pmid: "41125112",
    doi: "10.1016/S0140-6736(25)01720-9"
  }
];
