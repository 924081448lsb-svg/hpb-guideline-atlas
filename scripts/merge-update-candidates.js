export const mergeUpdateCandidates = ({
  existingCandidates = [],
  foundCandidates = [],
  today
}) => {
  if (!today) throw new Error("mergeUpdateCandidates requires a today value");
  const queue = structuredClone(existingCandidates);
  const byPmid = new Map(
    queue.filter((item) => item.pmid).map((item) => [String(item.pmid), item])
  );
  const ids = new Set(queue.map((item) => item.id));
  const added = [];

  for (const found of foundCandidates) {
    const pmid = String(found.pmid || "");
    if (!pmid) continue;
    const existing = byPmid.get(pmid);
    if (existing) {
      const index = queue.findIndex((item) => item.id === existing.id);
      queue[index] = {
        ...existing,
        lastChecked: ["pending", "reviewing"].includes(existing.status)
          ? today
          : existing.lastChecked,
        title: existing.title || found.title || "",
        journal: existing.journal || found.journal || "",
        pubdate: existing.pubdate || found.pubdate || ""
      };
      continue;
    }

    let id = found.id || `pubmed-${pmid}`;
    if (ids.has(id)) {
      let suffix = 2;
      while (ids.has(`${id}-${suffix}`)) suffix += 1;
      id = `${id}-${suffix}`;
    }
    const queued = {
      id,
      pmid,
      organ: found.organ,
      title: found.title || "",
      journal: found.journal || "",
      pubdate: found.pubdate || "",
      firstSeen: today,
      lastChecked: today,
      status: "pending",
      priority: found.priority || "medium",
      note: ""
    };
    queue.unshift(queued);
    byPmid.set(pmid, queued);
    ids.add(id);
    added.push(queued);
  }

  return { queue, added };
};
