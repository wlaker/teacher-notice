import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import {
  eligibilityProfile,
  historicalSignals,
  officialPortals,
  planningEvents,
  publishedCampaigns,
  sourceMethod,
  watchMonths,
} from "../data.js";

test("主清单不会把旧届次公告冒充为2027届机会", () => {
  assert.equal(publishedCampaigns.length, 0);
  assert.equal(eligibilityProfile.cohort, "2027届应届毕业生");
  assert.equal(eligibilityProfile.outcome, "毕业后取得事业编制");
  assert.equal(eligibilityProfile.watchEnd, "2027-04-30");
});

test("观察期连续覆盖2026年7月至2027年4月", () => {
  assert.equal(watchMonths.length, 10);
  assert.equal(watchMonths[0].id, "2026-07");
  assert.equal(watchMonths.at(-1).id, "2027-04");
  assert.ok(watchMonths.every((month) => month.officialDate === ""));
  assert.ok(watchMonths.every((month) => month.portalIds.length > 0));
});

test("每个城市都有可直达的政府官网入口", () => {
  assert.equal(officialPortals.length, 6);
  for (const portal of officialPortals) {
    const url = new URL(portal.url);
    assert.equal(url.protocol, "https:");
    assert.match(url.hostname, /\.gov\.cn$/);
    assert.match(portal.result, /暂未发现.*2027届/);
  }
});

test("往届节奏全部明确声明不是2027届公告", () => {
  assert.ok(historicalSignals.length >= 2);
  for (const signal of historicalSignals) {
    assert.match(signal.url, /^https:\/\/.+\.gov\.cn\//);
    assert.match(signal.relevance, /不是2027届公告|必须等待新公告|今年批次未公布/);
  }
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
  assert.match(sourceMethod.verifiedAt, /^2026-07-31/);
  assert.match(sourceMethod.statement, /2027届可报/);
  assert.match(sourceMethod.statement, /事业编制/);
  assert.match(sourceMethod.currentResult, /尚未发现/);
  assert.match(sourceMethod.caveat, /不代表2027届公告已经发布/);
});
