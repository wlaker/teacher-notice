/**
 * 将英语岗位识别结果写入 data.js
 * 
 * 用法：
 *   node scripts/monitor/write-english-to-data.js
 * 
 * 此脚本会：
 * 1. 读取 enriched-english-positions.json
 * 2. 读取 data.js
 * 3. 对每个有英语岗位的条目，更新其 english 字段
 * 4. 写回 data.js
 */

import fs from "fs/promises";
import path from "path";

const DATA_JS_PATH = path.resolve("data.js");
const ENRICHED_PATH = path.resolve("scripts/monitor/enriched-english-positions.json");

/**
 * 将 JS 对象序列化为 data.js 风格的字符串
 */
function jsify(value, indent = 6) {
  const pad = " ".repeat(indent);
  if (value === null) return "null";
  if (typeof value === "boolean") return String(value);
  if (typeof value === "number") return String(value);
  if (typeof value === "string") {
    // 转义
    const escaped = value
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\n/g, "\\n")
      .replace(/\r/g, "\\r");
    return `"${escaped}"`;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value
      .map((v) => {
        const s = jsify(v, indent + 2);
        // 简单值（字符串、数字、布尔、null）放一行
        if (!s.startsWith("{") && !s.startsWith("[")) {
          return `${pad}${s}`;
        }
        return `${pad}${s}`;
      })
      .join(",\n");
    return `[\n${items}\n${" ".repeat(indent - 2)}]`;
  }
  if (typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 0) return "{}";
    const items = keys
      .map((k) => {
        const vStr = jsify(value[k], indent + 2);
        return `${pad}"${k}": ${vStr}`;
      })
      .join(",\n");
    return `{\n${items}\n${" ".repeat(indent - 2)}}`;
  }
  return String(value);
}

/**
 * 主函数
 */
async function main() {
  // 1. 读取识别结果
  const enrichedJson = await fs.readFile(ENRICHED_PATH, "utf8");
  const enriched = JSON.parse(enrichedJson);

  // 2. 读取 data.js
  let content = await fs.readFile(DATA_JS_PATH, "utf8");

  let updatedCount = 0;

  for (const item of enriched) {
    if (!item.hasPosition) continue;

    // 构建新的 english 字段字符串
    const englishBlock = `english: {
      englishMatch: {
        hasPosition: true,
        levels: ${JSON.stringify(item.levels)},
      },
      education: ${jsify(item.education, 10)},
      major: ${jsify(item.major, 10)},
      qualifications: ${jsify(item.qualifications, 10)},
      schedule: ${jsify(item.schedule, 10)},
    },`;

    // 构建匹配模式：找到该 id 对应的条目，替换其 english 字段
    // 使用 id 定位条目，然后替换从 "english: {" 开始到对应的 "}," 为止
    const idRegex = new RegExp(
      `id: "${item.id}"[\\s\\S]*?english: \\{[\\s\\S]*?\\n    \\},`,
      "g"
    );

    const match = content.match(idRegex);
    if (!match) {
      console.warn(`⚠️  未找到条目 ${item.id} 的 english 字段，跳过`);
      continue;
    }

    // 替换
    content = content.replace(idRegex, (m) => {
      // 保留 id 之前的部分，只替换 english 块
      const beforeEnglish = m.slice(0, m.indexOf("english: {"));
      return beforeEnglish + englishBlock;
    });

    updatedCount++;
    console.log(`✅ 已更新：${item.id}`);
  }

  // 3. 写回 data.js
  await fs.writeFile(DATA_JS_PATH, content, "utf8");

  console.log(`\n🎉 共更新 ${updatedCount} 个条目的 english 字段`);
}

main().catch((err) => {
  console.error("脚本执行失败：", err);
  process.exit(1);
});
