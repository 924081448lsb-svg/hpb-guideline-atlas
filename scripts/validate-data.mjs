import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDELINES, ORGANS, REGIONS, TYPES } from "../data/guidelines.js";
import { SURGERY_TOPICS } from "../data/surgery.js";
import { UPDATE_CANDIDATES } from "../data/update-candidates.js";
import { POPULAR_VIDEO } from "../data/popular.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANDIDATE_STATUSES = new Set(["pending", "reviewing", "included", "deferred"]);
const ACCESS_VALUES = new Set(["open", "abstract", "account"]);
const errors = [];

const fail = (message) => errors.push(message);
const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;
const normalizeIdentifier = (value) => String(value || "").trim().toLowerCase();

const assertUnique = (items, getValue, label) => {
  const seen = new Map();
  items.forEach((item, index) => {
    const value = normalizeIdentifier(getValue(item));
    if (!value) return;
    if (seen.has(value)) {
      fail(`${label} 重复：${value}（第 ${seen.get(value) + 1} 与 ${index + 1} 条）`);
      return;
    }
    seen.set(value, index);
  });
};

assertUnique(GUIDELINES, (item) => item.id, "指南 ID");
assertUnique(GUIDELINES, (item) => item.pmid, "指南 PMID");
assertUnique(GUIDELINES, (item) => item.doi, "指南 DOI");
assertUnique(UPDATE_CANDIDATES, (item) => item.id, "候选 ID");
assertUnique(SURGERY_TOPICS, (item) => item.id, "手术专题 ID");
assertUnique(UPDATE_CANDIDATES, (item) => item.pmid, "候选 PMID");

const guidelineIds = new Set(GUIDELINES.map((item) => item.id));
const guidelinesById = new Map(GUIDELINES.map((item) => [item.id, item]));
const candidateIds = new Set(UPDATE_CANDIDATES.map((item) => item.id));

GUIDELINES.forEach((guideline, index) => {
  const label = `指南第 ${index + 1} 条（${guideline.id || "无 ID"}）`;
  ["id", "title", "shortTitle", "organ", "region", "type", "source", "summary", "why", "citation"].forEach(
    (field) => {
      if (!isNonEmptyString(guideline[field])) fail(`${label} 缺少 ${field}`);
    }
  );
  if (guideline.organ && !ORGANS[guideline.organ]) fail(`${label} organ 非法：${guideline.organ}`);
  if (guideline.region && !REGIONS[guideline.region]) fail(`${label} region 非法：${guideline.region}`);
  if (guideline.type && !TYPES[guideline.type]) fail(`${label} type 非法：${guideline.type}`);
  if (guideline.access && !ACCESS_VALUES.has(guideline.access)) {
    fail(`${label} access 非法：${guideline.access}`);
  }
  if (!Array.isArray(guideline.scope) || guideline.scope.length === 0) {
    fail(`${label} 缺少 scope`);
  }
  if (guideline.localPdf && !guideline.localPdf.startsWith("./assets/pdfs/")) {
    fail(`${label} localPdf 不在 assets/pdfs/ 下：${guideline.localPdf}`);
  }
});

SURGERY_TOPICS.forEach((topic, index) => {
  const label = `手术专题第 ${index + 1} 条（${topic.id || "无 ID"}）`;
  [
    "id",
    "code",
    "organ",
    "category",
    "title",
    "question",
    "design",
    "population",
    "technique",
    "metricNote",
    "takeaway",
    "guidelineId",
    "relatedLabel",
    "pmid",
    "doi"
  ].forEach((field) => {
    if (!isNonEmptyString(topic[field])) fail(`${label} 缺少 ${field}`);
  });
  if (topic.organ && !ORGANS[topic.organ]) fail(`${label} organ 非法：${topic.organ}`);
  if (topic.guidelineId && !guidelineIds.has(topic.guidelineId)) {
    fail(`${label} 引用了不存在的站内记录：${topic.guidelineId}`);
  }
  if (!Array.isArray(topic.metrics) || topic.metrics.length === 0) {
    fail(`${label} 缺少 metrics`);
  } else {
    topic.metrics.forEach((metric, metricIndex) => {
      if (!isNonEmptyString(metric.value) || !isNonEmptyString(metric.label)) {
        fail(`${label} 第 ${metricIndex + 1} 个 metric 缺少 value 或 label`);
      }
    });
  }
  if (!Array.isArray(topic.prerequisites) || topic.prerequisites.length === 0) {
    fail(`${label} 缺少 prerequisites`);
  }
  if (!Array.isArray(topic.limits) || topic.limits.length === 0) {
    fail(`${label} 缺少 limits`);
  }
  const linked = GUIDELINES.find((guideline) => guideline.id === topic.guidelineId);
  if (linked && linked.pmid !== topic.pmid) {
    fail(`${label} PMID 与站内记录不一致：${topic.pmid} vs ${linked.pmid}`);
  }
  if (linked && linked.doi !== topic.doi) {
    fail(`${label} DOI 与站内记录不一致：${topic.doi} vs ${linked.doi}`);
  }
});

if (!isNonEmptyString(POPULAR_VIDEO.id)) fail("科普视频缺少 id");
if (!isNonEmptyString(POPULAR_VIDEO.title)) fail("科普视频缺少 title");
if (!POPULAR_VIDEO.videoPath?.startsWith("./assets/videos/")) {
  fail(`科普视频不在 assets/videos/ 下：${POPULAR_VIDEO.videoPath || "空"}`);
}
if (!POPULAR_VIDEO.posterPath?.startsWith("./assets/images/")) {
  fail(`科普封面不在 assets/images/ 下：${POPULAR_VIDEO.posterPath || "空"}`);
}
if (!Array.isArray(POPULAR_VIDEO.evidence) || POPULAR_VIDEO.evidence.length === 0) {
  fail("科普视频缺少关联研究");
} else {
  assertUnique(POPULAR_VIDEO.evidence, (item) => item.id, "科普关联研究 ID");
  POPULAR_VIDEO.evidence.forEach((item, index) => {
    const label = `科普关联研究第 ${index + 1} 条（${item.id || "无 ID"}）`;
    ["id", "code", "title", "result", "note"].forEach((field) => {
      if (!isNonEmptyString(item[field])) fail(`${label} 缺少 ${field}`);
    });
    const linked = guidelinesById.get(item.id);
    if (!linked) {
      fail(`${label} 引用了不存在的站内研究：${item.id}`);
      return;
    }
    if (linked.type !== "research") {
      fail(`${label} 关联记录不是 research 类型：${item.id}`);
    }
    if (linked.organ !== "liver") {
      fail(`${label} 关联记录不是肝癌研究：${item.id}`);
    }
  });
}

UPDATE_CANDIDATES.forEach((candidate, index) => {
  const label = `候选第 ${index + 1} 条（${candidate.id || "无 ID"}）`;
  ["id", "pmid", "organ", "title", "status"].forEach((field) => {
    if (!isNonEmptyString(candidate[field])) fail(`${label} 缺少 ${field}`);
  });
  if (candidate.organ && !ORGANS[candidate.organ]) fail(`${label} organ 非法：${candidate.organ}`);
  if (candidate.status && !CANDIDATE_STATUSES.has(candidate.status)) {
    fail(`${label} status 非法：${candidate.status}`);
  }
  if (candidate.guidelineId && !guidelineIds.has(candidate.guidelineId)) {
    fail(`${label} 引用了不存在的指南：${candidate.guidelineId}`);
  }
  if (candidate.status === "included" && !candidate.guidelineId) {
    fail(`${label} 状态为 included，但缺少 guidelineId`);
  }
  if (candidate.status !== "included" && candidate.guidelineId) {
    fail(`${label} 尚未收录，但设置了 guidelineId`);
  }
  if (candidate.id && candidateIds.has(candidate.id)) return;
  fail(`${label} 未进入候选索引`);
});

const popularMediaPaths = [
  POPULAR_VIDEO.videoPath,
  POPULAR_VIDEO.posterPath
].filter(Boolean);

for (const relativePath of popularMediaPaths) {
  const absolutePath = path.resolve(ROOT, relativePath);
  try {
    await access(absolutePath);
  } catch {
    fail(`科普媒体文件不存在：${relativePath}`);
  }
}

const localPdfPaths = [
  ...new Set(GUIDELINES.map((guideline) => guideline.localPdf).filter(Boolean))
];
for (const relativePath of localPdfPaths) {
  const absolutePath = path.resolve(ROOT, relativePath);
  try {
    await access(absolutePath);
  } catch {
    fail(`PDF 文件不存在：${relativePath}`);
  }
}

const fulltextIndexPath = path.join(ROOT, "assets/fulltext-index.json");
let fulltextIndexedPdfs = new Set();
try {
  const index = JSON.parse(await readFile(fulltextIndexPath, "utf8"));
  fulltextIndexedPdfs = new Set(
    (index.documents || []).map((document) => path.basename(document.pdf || ""))
  );
} catch (error) {
  fail(`无法读取全文索引：${error.message}`);
}

localPdfPaths.forEach((relativePath) => {
  if (!fulltextIndexedPdfs.has(path.basename(relativePath))) {
    fail(`PDF 未进入全文索引：${relativePath}`);
  }
});

if (errors.length) {
  console.error(`数据校验失败，共 ${errors.length} 个问题：`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(
    `数据校验通过：${GUIDELINES.length} 条指南/研究，${SURGERY_TOPICS.length} 个手术专题，${UPDATE_CANDIDATES.length} 条更新候选，${POPULAR_VIDEO.evidence.length} 条科普关联研究，${localPdfPaths.length} 份本地 PDF。`
  );
}
