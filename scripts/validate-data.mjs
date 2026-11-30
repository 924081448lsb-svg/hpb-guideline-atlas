import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDELINES, ORGANS, REGIONS, TYPES } from "../data/guidelines.js";
import { UPDATE_CANDIDATES } from "../data/update-candidates.js";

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
assertUnique(UPDATE_CANDIDATES, (item) => item.pmid, "候选 PMID");

const guidelineIds = new Set(GUIDELINES.map((item) => item.id));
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
    `数据校验通过：${GUIDELINES.length} 条指南，${UPDATE_CANDIDATES.length} 条更新候选，${localPdfPaths.length} 份本地 PDF。`
  );
}
