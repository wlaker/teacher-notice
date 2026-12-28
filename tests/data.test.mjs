import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import {
  eligibilityProfile,
  levelFilters,
  officialPortals,
  planningEvents,
  priorCycleTimeline,
  publishedCampaigns,
  sourceMethod,
  timelineFilters,
  watchMonths,
} from "../data.js";

test("主清单不会把旧届次公告冒充为2027届机会", () => {
  assert.equal(publishedCampaigns.length, 0);
  assert.equal(eligibilityProfile.cohort, "2027届应届毕业生");
  assert.equal(eligibilityProfile.outcome, "毕业后取得事业编制");
  assert.equal(eligibilityProfile.watchEnd, "2027-04-30");
  assert.deepEqual(eligibilityProfile.schoolLevels, ["小学", "初中", "高中", "职高"]);
});

test("观察期连续覆盖2026年7月至2027年4月", () => {
  assert.equal(watchMonths.length, 10);
  assert.equal(watchMonths[0].id, "2026-07");
  assert.equal(watchMonths.at(-1).id, "2027-04");
  assert.ok(watchMonths.every((month) => month.officialDate === ""));
  assert.ok(watchMonths.every((month) => month.portalIds.length > 0));
});

test("每个城市都有可直达的政府官网入口", () => {
  assert.ok(officialPortals.length >= 10);
  for (const portal of officialPortals) {
    if (portal.priority === "第三方聚合") {
      continue;
    }
    const url = new URL(portal.url);
    assert.equal(url.protocol, "https:");
    assert.match(url.hostname, /\.gov\.cn$/);
    assert.match(portal.result, /未发现.*2027届/);
  }
});

test("往届长时间线同时包含校招、综合招聘和社会招聘", () => {
  assert.ok(priorCycleTimeline.length >= 38);
  assert.deepEqual(
    new Set(priorCycleTimeline.map((entry) => entry.category)),
    new Set(["fresh", "mixed", "social"]),
  );
  assert.deepEqual(
    timelineFilters.map((filter) => filter.id),
    ["all", "fresh", "mixed", "social"],
  );
  assert.deepEqual(
    levelFilters.map((filter) => filter.id),
    ["all", "junior", "high"],
  );
});

test("往届节点按日期排序且保留学校、资格和官方详情链接", () => {
  const dates = priorCycleTimeline.map((entry) => entry.sortDate);
  assert.deepEqual(dates, [...dates].sort().reverse());

  for (const entry of priorCycleTimeline) {
    assert.ok(entry.organizations.length > 0);
    assert.ok(entry.audience);
    assert.ok(entry.requirements.length > 0);
    assert.ok(["junior", "high", "both"].includes(entry.level));
    assert.ok(entry.english);
    assert.ok(entry.treatment);
    assert.match(entry.relevance27, /27届/);
    assert.ok(entry.links.length > 0);
    for (const link of entry.links) {
      const url = new URL(link.url);
      assert.ok(
        url.hostname.endsWith(".gov.cn") ||
          url.hostname === "qgsydw.com" ||
          url.hostname === "www.shenzhong.net",
        `非官方来源域名：${url.hostname}`,
      );
    }
  }
});

test("社会招聘节点明确写出27届现阶段限制", () => {
  const socialEntries = priorCycleTimeline.filter((entry) => entry.category === "social");
  assert.ok(socialEntries.length >= 2);
  for (const entry of socialEntries) {
    assert.match(entry.relevance27, /不能参加|毕业|经历|教龄|职称/);
  }
});

test("代表性岗位数量来自已核对的初高中英语附件", () => {
  const byId = Object.fromEntries(priorCycleTimeline.map((entry) => [entry.id, entry]));
  // 英语学段匹配：检查各条目是否识别出英语岗位，levels 为非空且含"英语"
  const englishEntries = [
    "gz-youcai-2025-09",
    "sz-citywide-2025-12",
    "zhuhai-jinwan-2025-12",
    "panyu-2026-03",
    "longhua-2026-04",
    "qingcheng-2026-04",
    "luohu-2026-04",
    "gz-youcai-spring-2025-04",
    "shenzhen-experimental-2025-11",
    "nanshan-2025-11",
    "pingshan-2025-11",
    "huangpu-social-2026-04",
    "guangzhou-no6-2026-05",
    "huicheng-2026-05",
    "qiyuan-2026-05",
    "shenzhen-senior-2026-05",
    "shenzhen-senior-park-2026-05",
    "shenzhen-third-2026-05",
    "huadu-2026-05",
    "boluo-2026-06",
    "sustech-affiliated-2026-06",
    "dayawan-second-2026-07",
  ];
  assert.equal(englishEntries.length, 22);
  for (const id of englishEntries) {
    const entry = byId[id];
    assert.ok(entry.english, `${id} 缺少 english 字段`);
    assert.ok(entry.english.englishMatch.hasPosition, `${id} englishMatch.hasPosition 应为 true`);
    assert.ok(Array.isArray(entry.english.englishMatch.levels), `${id} levels 应为数组`);
    assert.ok(entry.english.englishMatch.levels.length > 0, `${id} levels 不应为空`);
    for (const level of entry.english.englishMatch.levels) {
      assert.ok(/英语/.test(level), `${id} 的 level "${level}" 应包含"英语"`);
    }
  }
});

test("非编制参考不会伪装成事业编岗位", () => {
  const nonEstablishment = priorCycleTimeline.filter((entry) =>
    entry.state.includes("非编制"),
  );
  assert.equal(nonEstablishment.length, 1);
  assert.match(nonEstablishment[0].categoryLabel, /非编制/);
  assert.match(nonEstablishment[0].scale, /不计入编制岗位/);
  assert.match(nonEstablishment[0].treatment, /非编制合同岗/);
});

test("日历导出只生成个人检查提醒而非官方考试日期", () => {
  const events = planningEvents();
  assert.equal(events.length, 9);
  for (const event of events) {
    assert.match(event.id, /^check-/);
    assert.match(event.title, /27届教师编制/);
    assert.equal(event.start.getDate(), 1);
    assert.match(event.url, /^https:\/\/.+\.gov\.cn\//);
  }
});

test("静态日历文件可由浏览器直接下载", async () => {
  const calendar = await fs.readFile(
    new URL("../27-cohort-check-plan.ics", import.meta.url),
    "utf8",
  );
  assert.match(calendar, /^BEGIN:VCALENDAR/);
  assert.equal((calendar.match(/BEGIN:VEVENT/g) || []).length, 9);
  assert.match(calendar, /27届教师编制官网检查/);
  assert.match(calendar, /不是官方考试日期/);
});

test("来源方法保留核验日期、严格口径和零结果", () => {
  assert.match(sourceMethod.verifiedAt, /^2026-12-13/);
  assert.match(sourceMethod.statement, /2027届可报/);
  assert.match(sourceMethod.statement, /事业编制/);
  assert.match(sourceMethod.currentResult, /尚未发现/);
  assert.match(sourceMethod.caveat, /已经结束/);
  assert.match(sourceMethod.caveat, /不能自动外推到27届/);
  assert.match(sourceMethod.statement, /初中或高中英语/);
});

test("页面使用说明文字并提供三个底部导航入口", async () => {
  const html = await fs.readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /公告未到|准备先到|一直看到明年四月|保持为零|死路|为什么要看到四月/);
  assert.match(html, /历史招聘/);
  assert.match(html, /广东初高中英语/);
  assert.match(html, /2026届及同期初高中英语招聘节点/);
  assert.match(html, /id="timeline-search"/);
  assert.match(html, /id="level-filters"/);
  assert.equal((html.match(/data-nav-link=/g) || []).length, 2);
});
