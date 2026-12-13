/**
 * 更新模块：自动更新机制的核心入口。
 * 流程：抓取所有入口 -> 过滤英语事业编制岗位 -> 提取8个关键字段 -> 与 data.js 比对 -> 写入新增/变更条目。
 * 
 * 自动抓取的条目会标记 status: "pending-review"，供维护者人工二次核验后再写入正式 publishedCampaigns。
 */

import { fetchAllPortals } from "./fetch.js";
import { filterAnnouncements } from "./filter.js";
import { extractEnglishFields } from "./extract.js";
import fs from "node:fs/promises";

const DATA_JS_PATH = new URL("../../data.js", import.meta.url).pathname;

/**
 * 主流程：执行一次自动监控更新。
 */
export async function runMonitor() {
  console.log("[monitor] 开始抓取招聘信息入口...");
  const portals = await fetchAllPortals();

  // 收集所有抓取到的公告条目（标题 + URL）
  const allAnnouncements = [];
  for (const portal of portals) {
    for (const item of portal.items) {
      allAnnouncements.push({
        title: item.title,
        url: item.url,
        portalId: portal.portalId,
        portalName: portal.portalName,
      });
    }
  }

  console.log(`[monitor] 抓取到 ${allAnnouncements.length} 条原始公告，开始过滤...`);

  // 过滤：只保留英语事业编制岗位
  const filtered = filterAnnouncements(
    allAnnouncements.map((a) => ({ title: a.title, content: "" })),
  );
  const targets = filtered.filter((f) => f.isTarget);

  console.log(`[monitor] 过滤后命中英语事业编制岗位 ${targets.length} 条`);

  // 提取8个关键字段（此处 content 为空，提取结果多为 null，需后续人工补全）
  const candidates = targets.map((t) =>
    extractEnglishFields({
      title: t.title,
      content: "",
      url: t.url,
    }),
  );

  // 读取现有 data.js，比对已有条目（基于 URL 去重）
  const dataJs = await fs.readFile(DATA_JS_PATH, "utf8");
  const existingUrls = extractExistingUrls(dataJs);

  const newCandidates = candidates.filter((c) => !existingUrls.has(c.sourceUrl));

  console.log(
    `[monitor] 去重后新增 ${newCandidates.length} 条待写入 data.js`,
  );

  if (newCandidates.length > 0) {
    await writeCandidatesToDataJs(dataJs, newCandidates);
    console.log("[monitor] 已将新增条目写入 data.js（status: pending-review）");
  } else {
    console.log("[monitor] 无新增条目，无需更新");
  }

  return { total: allAnnouncements.length, targets: targets.length, new: newCandidates.length };
}

/**
 * 从 data.js 文本中提取已有的 links.url（用于去重）。
 */
function extractExistingUrls(dataJs) {
  const urls = new Set();
  const urlRegex = /url:\s*"([^"]+)"/g;
  let match;
  while ((match = urlRegex.exec(dataJs)) !== null) {
    urls.add(match[1]);
  }
  return urls;
}

/**
 * 将新增候选条目写入 data.js 的 priorCycleTimeline 数组。
 * 由于 data.js 是 ES Module 格式，这里采用文本插入方式：在数组末尾（.sort 之前）插入新条目。
 */
async function writeCandidatesToDataJs(dataJs, candidates) {
  const entriesJs = candidates
    .map(
      (c) => `  {
    id: "auto-${c.sourceUrl.replace(/[^a-zA-Z0-9]/g, "-").slice(0, 60)}",
    sortDate: new Date().toISOString().slice(0, 10),
    date: new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, "·"),
    city: "待核验",
    area: "待核验",
    category: "social",
    categoryLabel: "自动抓取待审核",
    level: "both",
    levelLabel: "待核验",
    state: "待人工审核",
    title: c.title,
    organizations: ["待核验"],
    audience: "待核验",
    scale: "待核验",
    english: {
      englishMatch: c.englishMatch,
      education: c.education,
      major: c.major,
      qualifications: c.qualifications,
      schedule: c.schedule,
    },
    treatment: "待核验",
    relevance27: "自动抓取，待人工核验是否面向27届及是否为事业编制",
    links: [
      {
        label: "原公告",
        url: c.sourceUrl,
      },
    ],
  }`,
    )
    .join(",\n");

  // 在 ].sort(...) 之前插入新条目
  const sortMarker = "].sort((a, b) => a.sortDate.localeCompare(b.sortDate));";
  const insertIdx = dataJs.indexOf(sortMarker);
  if (insertIdx === -1) {
    throw new Error("无法在 data.js 中找到 priorCycleTimeline 排序标记");
  }

  const newContent =
    dataJs.slice(0, insertIdx) +
    `,\n${entriesJs}\n` +
    dataJs.slice(insertIdx);

  await fs.writeFile(DATA_JS_PATH, newContent, "utf8");
}

/**
 *  CLI 入口
 */
if (process.argv[1] && process.argv[1].endsWith("update.js")) {
  runMonitor()
    .then((result) => {
      console.log(`[monitor] 完成：总计 ${result.total} 条，命中 ${result.targets} 条，新增 ${result.new} 条`);
      process.exit(0);
    })
    .catch((err) => {
      console.error("[monitor] 执行失败:", err);
      process.exit(1);
    });
}
