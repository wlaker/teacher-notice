/**
 * 英语教师岗位附件解析脚本
 * 
 * 用途：从 downloads/<城市>/<YYYY-MM>/ 下的 .xls / .xlsx 岗位表中，
 * 提取学科为"英语"的岗位行，输出可直接写入 data.js 的 JSON 格式。
 * 
 * 使用方法：
 *   1. 将下载的官方岗位表放入 downloads/<城市>/<YYYY-MM>/ 目录
 *   2. 运行：node scripts/monitor/parse-attachments.js
 *   3. 查看输出结果，将英语岗位数据填入 data.js 的 priorCycleTimeline
 */

import XLSX from "xlsx";
import fs from "fs/promises";
import path from "path";

const DOWNLOADS_DIR = path.resolve("downloads");

// 常见的列名映射（不同地区岗位表列名可能不同，需根据实际调整）
const COLUMN_ALIASES = {
  school: ["学校", "招聘单位", "用人单位", "单位", "学校名称"],
  level: ["学段", "学科", "岗位类别", "岗位名称", "学科名称"],
  subject: ["学科", "学科名称", "招聘学科", "岗位学科"],
  count: ["人数", "招聘人数", "名额", "计划人数"],
  education: ["学历", "学历要求", "最低学历"],
  major: ["专业", "专业要求", "专业条件"],
  majorCode: ["专业代码", "专业代号", "专业代码/名称"],
  tem8: ["英语专业八级", "TEM-8", "TEM8", "八级"],
  ielts: ["雅思", "IELTS"],
  toefl: ["托福", "TOEFL"],
  regTime: ["网上报名时间", "报名时间", "报名开始时间", "报名截止时间"],
  examTime: ["笔试时间", "考试时间", "线下考试时间"],
  interviewTime: ["面试时间", "试讲时间"],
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
 * 解析单个 Excel 文件
 */
async function parseExcelFile(filePath) {
  const workbook = XLSX.readFile(filePath);
  const results = [];

  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    if (data.length < 2) continue; // 至少有表头和一行数据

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
        levels.push("英语"); // 未明确学段，保留为通用英语
      }

      // 判断专业代号（如果表中未给出，尝试从专业名称推断）
      let inferredMajorCode = "";
      if (/英语/.test(major)) inferredMajorCode = "050201";
      if (/教育学/.test(major)) inferredMajorCode = "040101";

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
        requiresTEM8: /专业八级|TEM-8|TEM8/.test(String(row.join(""))),
        regTime,
        examTime,
        interviewTime,
      });
    }
  }

  return results;
}

/**
 * 递归扫描 downloads 目录中的所有 Excel 文件
 */
async function scanDownloads(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const excelFiles = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const subFiles = await scanDownloads(fullPath);
      excelFiles.push(...subFiles);
    } else if (entry.isFile() && /\.(xls|xlsx)$/i.test(entry.name)) {
      excelFiles.push(fullPath);
    }
  }

  return excelFiles;
}

/**
 * 主流程
 */
async function main() {
  console.log("🔍 扫描 downloads 目录中的 Excel 附件...");
  const files = await scanDownloads(DOWNLOADS_DIR);
  console.log(`📁 找到 ${files.length} 个 Excel 文件`);

  const allEnglishPositions = [];

  for (const file of files) {
    console.log(`\n📄 解析：${file}`);
    try {
      const positions = await parseExcelFile(file);
      console.log(`   提取到英语岗位 ${positions.length} 条`);
      allEnglishPositions.push(...positions);
    } catch (err) {
      console.error(`   解析失败：${err.message}`);
    }
  }

  console.log(`\n========== 共提取英语岗位 ${allEnglishPositions.length} 条 ==========\n`);

  // 输出 JSON（可直接复制到 data.js）
  console.log("📋 可写入 data.js 的 JSON 数据：");
  console.log(JSON.stringify(allEnglishPositions, null, 2));

  // 同时保存到文件
  const outputPath = path.resolve("scripts/monitor/parsed-english-positions.json");
  await fs.writeFile(outputPath, JSON.stringify(allEnglishPositions, null, 2), "utf8");
  console.log(`\n💾 已保存到：${outputPath}`);
}

main().catch((err) => {
  console.error("脚本执行失败：", err);
  process.exit(1);
});
