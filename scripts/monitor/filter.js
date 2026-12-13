/**
 * 过滤模块：从抓取的公告标题/正文中判断是否为目标英语事业编制岗位。
 * 
 * 命中规则：
 *   必须：包含“英语” + 包含“教师”或“招聘” + 包含“事业编制”或“编制内”或“公开招聘”
 *   排除：包含“小学”|“职校”|“中职”|“编外”|“合同工”|“劳务派遣”|“非编制”
 */

// 必须命中的关键词（全部满足）
const MUST_INCLUDE = ["英语"];

// 教师/招聘类关键词（满足其一即可）
const TEACHER_OR_RECRUIT = ["教师", "招聘"];

// 事业编制类关键词（满足其一即可）
const ESTABLISHMENT = ["事业编制", "编制内", "公开招聘"];

// 排除关键词（任一命中则剔除）
const EXCLUDE = [
  "小学",
  "职校",
  "中职",
  "编外",
  "合同工",
  "劳务派遣",
  "非编制",
];

/**
 * 判断单条公告是否为目标英语事业编制岗位。
 * @param {string} title 公告标题
 * @param {string} content 公告正文（可选）
 * @returns {{ isTarget: boolean; reason: string; matched: string[] }}
 */
export function filterAnnouncement(title, content = "") {
  const text = (title + " " + content).replace(/\s+/g, " ");
  const matched = [];

  // 1. 必须包含“英语”
  if (!/英语/.test(text)) {
    return { isTarget: false, reason: "不包含英语关键词", matched: [] };
  }
  matched.push("英语");

  // 2. 必须包含教师或招聘
  const teacherHit = TEACHER_OR_RECRUIT.find((k) => text.includes(k));
  if (!teacherHit) {
    return { isTarget: false, reason: "不包含教师/招聘关键词", matched };
  }
  matched.push(teacherHit);

  // 3. 必须包含事业编制相关
  const establishmentHit = ESTABLISHMENT.find((k) => text.includes(k));
  if (!establishmentHit) {
    return { isTarget: false, reason: "非事业编制岗位", matched };
  }
  matched.push(establishmentHit);

  // 4. 排除明确非目标的关键词
  const excludeHit = EXCLUDE.find((k) => text.includes(k));
  if (excludeHit) {
    return { isTarget: false, reason: `排除关键词：${excludeHit}`, matched };
  }

  return { isTarget: true, reason: "命中英语事业编制招聘", matched };
}

/**
 * 批量过滤公告列表。
 * @param {Array<{title: string, content?: string}>} announcements
 * @returns {Array<{title: string, content?: string, isTarget: boolean, reason: string, matched: string[]}>}
 */
export function filterAnnouncements(announcements) {
  return announcements.map((a) => {
    const result = filterAnnouncement(a.title, a.content || "");
    return { ...a, ...result };
  });
}
