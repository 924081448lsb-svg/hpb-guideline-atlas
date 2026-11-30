import assert from "node:assert/strict";
import test from "node:test";
import { mergeUpdateCandidates } from "./merge-update-candidates.js";

const baseCandidate = {
  id: "pubmed-100",
  pmid: "100",
  organ: "liver",
  title: "Existing record",
  journal: "Journal A",
  pubdate: "2026 Oct",
  firstSeen: "2026-11-16",
  lastChecked: "2026-11-16",
  status: "pending",
  priority: "high",
  note: "Editorial note"
};

test("重复 PMID 保留人工状态和备注", () => {
  const { queue, added } = mergeUpdateCandidates({
    existingCandidates: [baseCandidate],
    foundCandidates: [
      {
        id: "pubmed-100",
        pmid: "100",
        organ: "liver",
        title: "Updated remote title",
        journal: "Journal A",
        pubdate: "2026 Oct"
      }
    ],
    today: "2026-11-30"
  });

  assert.equal(added.length, 0);
  assert.equal(queue.length, 1);
  assert.equal(queue[0].status, "pending");
  assert.equal(queue[0].note, "Editorial note");
  assert.equal(queue[0].title, "Existing record");
  assert.equal(queue[0].lastChecked, "2026-11-30");
});

test("新 PMID 只加入一次且默认为待核验", () => {
  const found = {
    id: "pubmed-200",
    pmid: "200",
    organ: "pancreas",
    title: "New guideline",
    journal: "Journal B",
    pubdate: "2026 Nov"
  };
  const { queue, added } = mergeUpdateCandidates({
    existingCandidates: [baseCandidate],
    foundCandidates: [found, found],
    today: "2026-11-30"
  });

  assert.equal(added.length, 1);
  assert.equal(queue.length, 2);
  assert.equal(queue[0].pmid, "200");
  assert.equal(queue[0].status, "pending");
  assert.equal(queue[0].firstSeen, "2026-11-30");
  assert.equal(queue[0].lastChecked, "2026-11-30");
});

test("数字和字符串 PMID 按同一记录处理", () => {
  const { queue, added } = mergeUpdateCandidates({
    existingCandidates: [{ ...baseCandidate, pmid: 100 }],
    foundCandidates: [{ ...baseCandidate, pmid: "100" }],
    today: "2026-11-30"
  });

  assert.equal(added.length, 0);
  assert.equal(queue.length, 1);
  assert.equal(queue[0].pmid, 100);
});

test("已收录候选复核时保留原核验日期", () => {
  const { queue } = mergeUpdateCandidates({
    existingCandidates: [
      {
        ...baseCandidate,
        status: "included",
        guidelineId: "some-guideline",
        lastChecked: "2026-11-20"
      }
    ],
    foundCandidates: [{ ...baseCandidate }],
    today: "2026-11-30"
  });

  assert.equal(queue[0].status, "included");
  assert.equal(queue[0].guidelineId, "some-guideline");
  assert.equal(queue[0].lastChecked, "2026-11-20");
});

test("新候选发生 ID 冲突时生成唯一 ID", () => {
  const { queue, added } = mergeUpdateCandidates({
    existingCandidates: [baseCandidate],
    foundCandidates: [{ ...baseCandidate, pmid: "201" }],
    today: "2026-11-30"
  });

  assert.equal(added.length, 1);
  assert.equal(queue[0].id, "pubmed-100-2");
  assert.equal(queue[1].id, "pubmed-100");
});
