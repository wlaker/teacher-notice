/**
 * 英语教师岗位识别与附件下载解析脚本
 * 
 * 功能：
 * 1. 扫描 data.js 中的 38 个历史条目，识别是否包含英语教师岗位
 * 2. 从条目的 requirements/schedule/title 中提取英语岗位关键信息
 * 3. 下载官方附件（保留原文件名，异常处理）
 * 4. 解析下载的 Excel 附件（.xls/.xlsx），提取英语岗位详细信息
 * 5. 输出可直接写入 data.js 的 JSON 数据
 * 
 * 使用方法：
 *   node scripts/monitor/enrich-english-positions.js
 */

import fs from "fs/promises";
import path from "path";
import axios from "axios";
import XLSX from "xlsx";

const DATA_JS_PATH = path.resolve("data.js");
const DOWNLOADS_DIR = path.resolve("downloads");
const OUTPUT_PATH = path.resolve("scripts/monitor/enriched-english-positions.json");

// ==================== 下载模块 ====================

const http = axios.create({
  timeout: 30000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
  },
});

/**
 * 从 URL 下载文件，保留原文件名
 * @param {string} url 下载地址
 * @param {string} saveDir 保存目录
 * @returns {Promise<{success: boolean, filePath?: string, fileName?: string, error?: string}>}
 */
async function downloadFile(url, saveDir) {
  try {
    const response = await http.get(url, {
      responseType: "arraybuffer",
      maxRedirects: 5,
    });

    // 尝试从 Content-Disposition 获取原文件名
    let fileName = null;
    const contentDisposition = response.headers["content-disposition"];
    if (contentDisposition) {
      const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
      if (match) {
        fileName = match[1].replace(/['"]/g, "");
      }
    }

    // 如果没获取到，从 URL 路径提取
    if (!fileName) {
      const urlPath = new URL(url).pathname;
      fileName = path.basename(urlPath) || "attachment";
    }

    // 确保文件名安全
    fileName = fileName.replace(/[<>:"\/|?*]/g, "_");

    // 确保目录存在
    await fs.mkdir(saveDir, { recursive: true });

    const filePath = path.join(saveDir, fileName);
    await fs.writeFile(filePath, Buffer.from(response.data));

    return {
      success: true,
      filePath,
      fileName,
      size: response.data.byteLength,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
      url,
    };
  }
}

/**
 * 批量下载附件
 * @param {Array<{url: string, label: string}>} links 链接列表
 * @param {string} city 城市名，用于分目录
 * @param {string} date 日期，用于分目录
 * @returns {Array<{label: string, url: string, downloadResult: Object}>}
 */
async function downloadAttachments(links, city, date) {
  const results = [];
  const saveDir = path.join(DOWNLOADS_DIR, city, date);

  for (const link of links) {
    console.log(`  ⬇️  下载：${link.label} -> ${link.url}`);
    const result = await downloadFile(link.url, saveDir);
    results.push({
      label: link.label,
      url: link.url,
      downloadResult: result,
    });
    if (result.success) {
      console.log(`     ✅ 保存为：${result.fileName} (${(result.size / 1024).toFixed(1)} KB)`);
    } else {
      console.log(`     ❌ 下载失败：${result.error}`);
    }
    // 礼貌性延迟，避免对服务器造成压力
    await new Promise((r) => setTimeout(r, 1000));
  }

  return results;
}

// ==================== 解析模块 ====================

/**
 * 常见的列名映射（不同地区岗位表列名可能不同）
 */
const COLUMN_ALIASES = {
  school: ["学校", "招聘单位", "用人单位", "单位", "学校名称", "所属学校"],
  level: ["学段", "学科", "岗位类别", "岗位名称", "学科名称", "任教学段"],
  subject: ["学科", "学科名称", "招聘学科", "岗位学科", "学科方向"],
  count: ["人数", "招聘人数", "名额", "计划人数", "招聘名额"],
  education: ["学历", "学历要求", "最低学历", "学历条件"],
  major: ["专业", "专业要求", "专业条件", "专业名称"],
  majorCode: ["专业代码", "专业代号", "专业代码/名称", "专业代码 "],
  tem8: ["英语专业八级", "TEM-8", "TEM8", "八级"],
  ielts: ["雅思", "IELTS"],
  toefl: ["托福", "TOEFL"],
  regTime: ["网上报名时间", "报名时间", "报名开始时间", "报名截止时间"],
  examTime: ["笔试时间", "考试时间", "线下考试时间", "考试安排"],
  interviewTime: ["面试时间", "试讲时间", "面试安排"],
};

/**
 * 根据别名查找列索引
 */
function findColumnIndex(headers, aliases) {
  const headerMap = {};
  headers.forEach((h, i) => {
    const key = String(h || "").trim();
    headerMap[key] = i;
  });
  for (const alias of aliases) {
    if (headerMap[alias] !== undefined) {
      return headerMap[alias];
    }
  }
  return -1;
}

/**
 * 判断单元格内容是否包含英语
 */
function isEnglishSubject(cellValue) {
  if (cellValue == null) return false;
  const str = String(cellValue);
  return /英语/.test(str);
}

/**
 * 解析单个 Excel 文件，提取英语岗位
 */
async function parseExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath);
  const results = [];

  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    if (data.length < 2) continue;

    const headers = data[0].map((h) => String(h || "").trim());

    // 查找关键列
    const colSchool = findColumnIndex(headers, COLUMN_ALIASES.school);
    const colSubject = findColumnIndex(headers, COLUMN_ALIASES.subject);
    const colLevel = findColumnIndex(headers, COLUMN_ALIASES.level);
    const colCount = findColumnIndex(headers, COLUMN_ALIASES.count);
    const colEducation = findColumnIndex(headers, COLUMN_ALIASES.education);
    const colMajor = findColumnIndex(headers, COLUMN_ALIASES.major);
    const colMajorCode = findColumnIndex(headers, COLUMN_ALIASES.majorCode);
    const colReg = findColumnIndex(headers, COLUMN_ALIASES.regTime);
    const colExam = findColumnIndex(headers, COLUMN_ALIASES.examTime);
    const colInterview = findColumnIndex(headers, COLUMN_ALIASES.interviewTime);

    // 逐行解析
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const subjectCell = colSubject >= 0 ? row[colSubject] : "";
      const levelCell = colLevel >= 0 ? row[colLevel] : "";

      // 只保留英语学科
      if (!isEnglishSubject(subjectCell)) continue;

      const school = colSchool >= 0 ? String(row[colSchool] || "").trim() : "";
      const count = colCount >= 0 ? row[colCount] : "";
      const education = colEducation >= 0 ? String(row[colEducation] || "").trim() : "";
      const major = colMajor >= 0 ? String(row[colMajor] || "").trim() : "";
      const majorCode = colMajorCode >= 0 ? String(row[colMajorCode] || "").trim() : "";
      const regTime = colReg >= 0 ? String(row[colReg] || "").trim() : "";
      const examTime = colExam >= 0 ? String(row[colExam] || "").trim() : "";
      const interviewTime = colInterview >= 0 ? String(row[colInterview] || "").trim() : "";

      // 判断学段
      const levels = [];
      const levelStr = String(levelCell || "");
      if (/小学/.test(levelStr)) levels.push("小学英语");
      if (/初中/.test(levelStr)) levels.push("初中英语");
      if (/高中/.test(levelStr)) levels.push("高中英语");
      if (/职高|中职/.test(levelStr)) levels.push("职高英语");
      if (levels.length === 0 && /英语/.test(String(subjectCell))) {
        levels.push("英语");
      }

      // 推断专业代号
      let inferredMajorCode = "";
      if (/英语/.test(major)) inferredMajorCode = "050201";
      if (/教育学/.test(major)) inferredMajorCode = "040101";

      // 检测专业八级
      const rowText = row.join("");
      const requiresTEM8 = /专业八级|TEM-8|TEM8/.test(rowText);

      // 检测雅思/托福
      const ieltsMatch = rowText.match(/雅思[：:\s]*([\d.]+)/);
      const toeflMatch = rowText.match(/托福[：:\s]*(\d+)/);

      results.push({
        sourceFile: path.basename(filePath),
        sheet: sheetName,
        school,
        subject: String(subjectCell || "").trim(),
        levels,
        count: String(count || "").trim(),
        education,
        major,
        majorCode: majorCode || inferredMajorCode,
        requiresTEM8,
        ieltsScore: ieltsMatch ? ieltsMatch[1] : null,
        toeflScore: toeflMatch ? toeflMatch[1] : null,
        regTime,
        examTime,
        interviewTime,
      });
    }
  }

  return results;
}

/**
 * 递归扫描目录中的所有 Excel 文件
 */
async function scanExcelFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const subFiles = await scanExcelFiles(fullPath);
      files.push(...subFiles);
    } else if (entry.isFile() && /\.(xls|xlsx)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

// ==================== 文本提取模块 ====================

/**
 * 从条目的 text 字段中提取英语岗位关键信息
 */
function extractFromText(entry) {
  const textSources = [
    entry.title || "",
    ...(entry.requirements || []),
    ...(entry.schedule || []),
    entry.treatment || "",
    entry.relevance27 || "",
  ];
  const fullText = textSources.join(" ");

  // 1. 判断是否有英语岗位
  const hasEnglish = /英语/.test(fullText);
  if (!hasEnglish) {
    return { hasPosition: false };
  }

  // 2. 学段匹配
  const levels = [];
  if (/小学英语/.test(fullText)) levels.push("小学英语");
  if (/初中英语/.test(fullText)) levels.push("初中英语");
  if (/高中英语/.test(fullText)) levels.push("高中英语");
  if (/职高英语|中职英语/.test(fullText)) levels.push("职高英语");
  if (levels.length === 0 && /英语/.test(fullText)) {
    levels.push("英语");
  }

  // 3. 学历要求
  let education = { requirement: null, degree: null };
  if (/研究生/.test(fullText)) {
    education.requirement = "研究生及以上";
    education.degree = "硕士及以上";
  } else if (/本科/.test(fullText)) {
    education.requirement = "本科及以上";
    education.degree = "学士及以上";
  }

  // 4. 专业要求
  const majors = [];
  const majorCodes = [];
  if (/英语/.test(fullText)) {
    majors.push("英语");
    majorCodes.push("050201");
  }
  if (/教育学/.test(fullText)) {
    majors.push("教育学");
    majorCodes.push("040101");
  }

  // 5. 英语专业八级
  const requiresTEM8 = /专业八级|TEM-8|TEM8/.test(fullText);

  // 6. 雅思 / 托福
  const ieltsMatch = fullText.match(/雅思[：:\s]*([\d.]+)/);
  const toeflMatch = fullText.match(/托福[：:\s]*(\d+)/);

  // 7. 时间字段（从 schedule 数组中提取）
  let onlineRegistration = null;
  let writtenExam = null;
  let interview = null;

  for (const item of entry.schedule || []) {
    if (/报名/.test(item) && !onlineRegistration) {
      onlineRegistration = item;
    }
    if (/笔试|考试/.test(item) && !writtenExam) {
      writtenExam = item;
    }
    if (/面试|试讲/.test(item) && !interview) {
      interview = item;
    }
  }

  return {
    hasPosition: true,
    levels,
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
      onlineRegistration,
      writtenExam,
      interview,
    },
  };
}

// ==================== 主流程 ====================

/**
 * 主函数
 */
async function main() {
  console.log("🔍 开始识别英语教师岗位...\n");

  // 1. 加载 data.js 中的时间线数据
  const { priorCycleTimeline } = await import("../../data.js");
  console.log(`📊 共加载 ${priorCycleTimeline.length} 个历史条目\n`);

  // 2. 对每个条目进行文本识别
  const enriched = [];

  for (const entry of priorCycleTimeline) {
    const textResult = extractFromText(entry);

    if (!textResult.hasPosition) {
      console.log(`⏭️  ${entry.id}: 无英语岗位，跳过`);
      enriched.push({
        id: entry.id,
        city: entry.city,
        title: entry.title,
        hasPosition: false,
        source: "text-only",
      });
      continue;
    }

    console.log(
      `✅ ${entry.id}: 发现英语岗位 (${textResult.levels.join("、")})`
    );

    // 3. 尝试下载附件并解析
    let excelResults = [];
    const downloadLinks = entry.links || [];
    const excelLinks = downloadLinks.filter(
      (l) => /\.(xls|xlsx)$/i.test(l.url) || /附件|岗位表/.test(l.label)
    );

    if (excelLinks.length > 0) {
      console.log(`  📎 发现 ${excelLinks.length} 个附件链接，尝试下载...`);
      const downloadResults = await downloadAttachments(
        excelLinks,
        entry.city,
        entry.date.replace(/[·]/g, "-")
      );

      // 解析下载成功的 Excel 文件
      for (const dr of downloadResults) {
        if (dr.downloadResult.success && dr.downloadResult.filePath) {
          try {
            const parsed = await parseExcelFile(dr.downloadResult.filePath);
            excelResults.push(...parsed);
            console.log(`     📋 从 ${dr.downloadResult.fileName} 解析到 ${parsed.length} 个英语岗位`);
          } catch (err) {
            console.log(`     ❌ 解析失败：${err.message}`);
          }
        }
      }
    } else {
      console.log(`  📎 无 Excel 附件链接，仅基于文本提取`);
    }

    // 4. 合并文本提取和 Excel 解析的结果
    // Excel 解析结果优先级更高
    const finalMajor = excelResults.length > 0
      ? {
          required: true,
          majors: [...new Set(excelResults.map((r) => r.major).filter(Boolean))],
          majorCodes: [
            ...new Set(excelResults.map((r) => r.majorCode).filter(Boolean)),
          ],
        }
      : textResult.major;

    const finalEducation = excelResults.length > 0
      ? {
          requirement:
            excelResults[0].education || textResult.education.requirement,
          degree:
            excelResults[0].education?.includes("研究生")
              ? "硕士及以上"
              : excelResults[0].education?.includes("本科")
                ? "学士及以上"
                : textResult.education.degree,
        }
      : textResult.education;

    const finalQualifications = {
      requiresTEM8:
        excelResults.some((r) => r.requiresTEM8) ||
        textResult.qualifications.requiresTEM8,
      ieltsScore:
        excelResults.find((r) => r.ieltsScore)?.ieltsScore ||
        textResult.qualifications.ieltsScore,
      toeflScore:
        excelResults.find((r) => r.toeflScore)?.toeflScore ||
        textResult.qualifications.toeflScore,
    };

    const finalSchedule = {
      onlineRegistration:
        excelResults.find((r) => r.regTime)?.regTime ||
        textResult.schedule.onlineRegistration,
      writtenExam:
        excelResults.find((r) => r.examTime)?.examTime ||
        textResult.schedule.writtenExam,
      interview:
        excelResults.find((r) => r.interviewTime)?.interviewTime ||
        textResult.schedule.interview,
    };

    enriched.push({
      id: entry.id,
      city: entry.city,
      area: entry.area,
      title: entry.title,
      hasPosition: true,
      levels: textResult.levels,
      education: finalEducation,
      major: finalMajor,
      qualifications: finalQualifications,
      schedule: finalSchedule,
      excelPositions: excelResults, // 详细的 Excel 解析结果
      source: excelResults.length > 0 ? "excel+text" : "text-only",
    });
  }

  // 5. 统计
  const withEnglish = enriched.filter((e) => e.hasPosition);
  console.log(
    `\n========== 识别完成：${withEnglish.length}/${enriched.length} 个条目包含英语岗位 ==========\n`
  );

  // 6. 输出 JSON
  const outputJson = JSON.stringify(enriched, null, 2);
  await fs.writeFile(OUTPUT_PATH, outputJson, "utf8");
  console.log(`💾 详细结果已保存到：${OUTPUT_PATH}`);

  // 7. 生成可写入 data.js 的代码片段
  console.log("\n========== 可写入 data.js 的更新代码 ==========\n");
  for (const item of withEnglish) {
    console.log(`// ${item.id} - ${item.city} ${item.title}`);
    console.log(`english: {`);
    console.log(`  englishMatch: {`);
    console.log(`    hasPosition: true,`);
    console.log(`    levels: ${JSON.stringify(item.levels)},`);
    console.log(`  },`);
    console.log(`  education: ${JSON.stringify(item.education)},`);
    console.log(`  major: ${JSON.stringify(item.major)},`);
    console.log(`  qualifications: ${JSON.stringify(item.qualifications)},`);
    console.log(`  schedule: ${JSON.stringify(item.schedule)},`);
    console.log(`},`);
    console.log("");
  }

  return enriched;
}

main().catch((err) => {
  console.error("脚本执行失败：", err);
  process.exit(1);
});
