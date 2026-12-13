/**
 * 提取模块：从抓取的公告详情页文本中提取英语教师岗位的 8 个关键信息字段。
 * 
 * 提取字段：
 *   1. 是否有英语教师岗位（小学/初中英语/高中英语/职高英语等英语匹配）
 *   2. 学历要求（是否明确本科或者研究生）
 *   3. 专业要求（资格条件是否要求本科为英语或者教育专业，给出专业代号）
 *   4. 资格条件英语专业八级是否要求
 *   5. 资格条件雅思或者托福分数要求
 *   6. 网上报名时间
 *   7. 线下考试时间
 *   8. 面试时间
 * 
 * 注意：各地公告格式不一，以下正则为通用兜底规则，提取结果可能为 null（未公开）。
 * 如需更高准确率，需针对重点入口编写专用解析器。
 */

// 常见师范/英语类专业代号（教育部本科专业目录，供参考）
const MAJOR_CODES_MAP = {
  英语: "050201",
  教育学: "040101",
  "英语方向教育学": "040101T",
};

/**
 * 从详情页文本中提取8个关键字段。
 * @param {Object} params
 * @param {string} params.title 公告标题
 * @param {string} params.content 公告正文文本
 * @param {string} params.url 公告源地址
 * @returns {Object} 提取结果，未公开字段为 null
 */
export function extractEnglishFields({ title, content = "", url = "" }) {
  const text = content.replace(/\s+/g, " ");

  // 1. 英语岗位匹配：识别学段
  const levels = [];
  if (/小学英语/.test(text)) levels.push("小学英语");
  if (/初中英语/.test(text)) levels.push("初中英语");
  if (/高中英语/.test(text)) levels.push("高中英语");
  if (/职高英语|中职英语/.test(text)) levels.push("职高英语");

  const englishMatch = {
    hasPosition: levels.length > 0,
    levels,
  };

  // 2. 学历要求
  let education = { requirement: null, degree: null };
  if (/研究生/.test(text)) {
    education.requirement = "研究生及以上";
    education.degree = "硕士及以上";
  } else if (/本科/.test(text)) {
    education.requirement = "本科及以上";
    education.degree = "学士及以上";
  }

  // 3. 专业要求与代号
  const majors = [];
  const majorCodes = [];
  for (const [name, code] of Object.entries(MAJOR_CODES_MAP)) {
    if (new RegExp(name, "i").test(text)) {
      majors.push(name);
      majorCodes.push(code);
    }
  }

  // 4. 英语专业八级
  const requiresTEM8 = /专业八级|TEM-8|TEM8/.test(text);

  // 5. 雅思 / 托福分数
  const ieltsMatch = text.match(/雅思[：:\s]*([\d.]+)/);
  const toeflMatch = text.match(/托福[：:\s]*(\d+)/);

  // 6-8. 时间字段（正则兜底，各地公告格式差异大，结果可能为 null）
  const regMatch = text.match(
    /(?:网上)?报名[：:\s]*(\d{4}[-年]\d{1,2}[-月]\d{1,2}[日]?\s*(?:\d{1,2}:\d{2})?\s*[—~—至到]\s*\d{4}[-年]\d{1,2}[-月]\d{1,2}[日]?\s*(?:\d{1,2}:\d{2})?)/,
  );
  const writtenMatch = text.match(
    /(?:线下|笔试)[：:\s]*(\d{4}[-年]\d{1,2}[-月]\d{1,2}[日]?)/,
  );
  const interviewMatch = text.match(/面试[：:\s]*(\d{4}[-年]\d{1,2}[-月]\d{1,2}[日]?)/);

  return {
    title,
    sourceUrl: url,
    extractedAt: new Date().toISOString(),
    englishMatch,
    education,
    major: {
      required: majors.length > 0,
      majors,
      majorCodes,
    },
    qualifications: {
      requiresTEM8,
      ieltsScore: ieltsMatch ? ieltsMatch[1] : null,
      toeflScore: toeflMatch ? toeflMatch[1] : null,
    },
    schedule: {
      onlineRegistration: regMatch ? regMatch[1] : null,
      writtenExam: writtenMatch ? writtenMatch[1] : null,
      interview: interviewMatch ? interviewMatch[1] : null,
    },
  };
}
