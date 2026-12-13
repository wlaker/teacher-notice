import axios from "axios";

/**
 * 抓取模块：访问配置的招聘信息入口，抓取公告列表页 HTML。
 * 用于自动更新机制定时触发后的第一步：从官网/聚合站点获取原始页面。
 */

// 需要监控的招聘信息入口（官方 + 第三方聚合）
export const PORTALS = [
  { id: "zhuhai", name: "珠海市教育局", url: "https://zhjy.zhuhai.gov.cn/zwgk/gsgg/" },
  { id: "guangzhou", name: "广州市教育局", url: "https://jyj.gz.gov.cn/yw/tzgg/" },
  { id: "shenzhen", name: "深圳市教育局", url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/" },
  { id: "foshan", name: "佛山市教育局", url: "https://edu.foshan.gov.cn/gg/zhaopinxinxi/index.html" },
  { id: "dongguan", name: "东莞市教育局", url: "https://edu.dg.gov.cn/flfw/jsgl/rsxx/" },
  { id: "zhongshan", name: "中山市人社局", url: "https://hrss.zs.gov.cn/xxgk/rsxx/sydwgkzp/" },
  { id: "qingyuan", name: "清城区教育局", url: "https://www.qingcheng.gov.cn/qyqcjyj/gkmlpt/index?jump=true" },
  { id: "jiangmen", name: "鹤山市人社局", url: "https://www.heshan.gov.cn/zwgk/xxgk/hssrlzyhshbzj/qt/klzp/" },
  { id: "huizhou", name: "惠州市教育局", url: "https://jyj.huizhou.gov.cn/zwgk/tzgg/" },
  { id: "meizhou", name: "丰顺县政府", url: "https://www.fengshun.gov.cn/zwgk/gsgg/" },
  { id: "offcn-gd", name: "中公教育·广东教师招聘", url: "https://www.offcn.com/jiaoshi/zhaopin/2234/gd/" },
  { id: "jrzhufu", name: "职者福·教师招聘", url: "http://www.jrzhufu.com/news/news_4.html" },
  { id: "guangdong-zhaojiao", name: "广东中教网", url: "https://guangdong.zhaojiao.net/" },
];

const http = axios.create({
  timeout: 20000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (compatible; GuangdongTeacherMonitor/1.0; +https://github.com/Brandon030722/guangdong-teacher-exam-planner)",
    Accept: "text/html,application/xhtml+xml",
  },
});

/**
 * 抓取单个入口的列表页，返回该入口下的公告条目（标题 + 详情页URL）。
 * 注意：各站点 DOM 结构不同，此处只做通用的 <a> 标签提取与关键词预过滤。
 * 如需更精准的抓取，需针对重点入口（广州、深圳、珠海等）编写专用选择器。
 */
export async function fetchPortal(portal) {
  try {
    const { data: html } = await http.get(portal.url);
    const items = extractLinksFromHtml(html, portal.url);

    // 预过滤：只保留标题包含“英语”或“教师”的条目，减少后续详情页抓取压力
    const filtered = items.filter(
      (item) => /英语|教师/.test(item.title) && /招聘|编制|教师/.test(item.title),
    );

    return {
      portalId: portal.id,
      portalName: portal.name,
      items: filtered,
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.error(`[fetch] ${portal.id} (${portal.name}) 失败:`, err.message);
    return {
      portalId: portal.id,
      portalName: portal.name,
      items: [],
      error: err.message,
      fetchedAt: new Date().toISOString(),
    };
  }
}

/**
 * 从 HTML 中提取所有 <a> 标签的标题和绝对 URL。
 */
function extractLinksFromHtml(html, baseUrl) {
  const items = [];
  const anchorRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRegex.exec(html)) !== null) {
    const href = match[1];
    let title = match[2]
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!title || !href) continue;
    try {
      const absUrl = new URL(href, baseUrl).href;
      items.push({ title, url: absUrl });
    } catch {
      // 忽略无法解析的 URL
    }
  }
  return items;
}

/**
 * 抓取所有入口，串行执行并加入礼貌性延迟，避免对目标网站造成压力。
 */
export async function fetchAllPortals() {
  const results = [];
  for (const portal of PORTALS) {
    results.push(await fetchPortal(portal));
    await new Promise((resolve) => setTimeout(resolve, 2000)); // 2秒间隔
  }
  return results;
}
