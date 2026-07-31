export const DATA_VERSION = "2026-07-31T10:45:00+08:00";

export const eligibilityProfile = {
  cohort: "2027届应届毕业生",
  outcome: "毕业后取得事业编制",
  watchStart: "2026-07-31",
  watchEnd: "2027-04-30",
  cities: ["珠海", "广州", "深圳", "佛山", "东莞", "中山"],
};

export const publishedCampaigns = [];

export const officialPortals = [
  {
    id: "zhuhai",
    city: "珠海",
    name: "珠海市教育局公示公告",
    url: "https://zhjy.zhuhai.gov.cn/zwgk/gsgg/",
    priority: "重点",
    note: "优先关注市直属学校及各区教育系统面向应届毕业生的编制教师公告。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
  {
    id: "guangzhou",
    city: "广州",
    name: "广州市教育局通知公告",
    url: "https://jyj.gz.gov.cn/yw/tzgg/",
    priority: "重点",
    note: "关注市级“优才计划”及越秀、海珠、天河、黄埔、番禺等区教育局批次。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
  {
    id: "shenzhen",
    city: "深圳",
    name: "深圳市教育局公办学校招聘",
    url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/",
    priority: "重点",
    note: "深圳常见市级统招与学校分批赴外招聘并行，需同时查看岗位附件。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
  {
    id: "foshan",
    city: "佛山",
    name: "佛山市教育局招聘信息",
    url: "https://edu.foshan.gov.cn/gg/zhaopinxinxi/index.html",
    priority: "周边",
    note: "重点查看南海、顺德等区教育系统面向毕业生的事业编制教师招聘。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
  {
    id: "dongguan",
    city: "东莞",
    name: "东莞市教育局人事信息",
    url: "https://edu.dg.gov.cn/flfw/jsgl/rsxx/",
    priority: "周边",
    note: "关注市教育局与镇街公办学校教师招聘公告及岗位表。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
  {
    id: "zhongshan",
    city: "中山",
    name: "中山市事业单位公开招聘",
    url: "https://hrss.zs.gov.cn/xxgk/rsxx/sydwgkzp/",
    priority: "周边",
    note: "教育系统招聘通常在人社事业单位招聘栏目发布，须核对招聘对象。",
    checkedAt: "2026-07-31",
    result: "暂未发现明确面向2027届的公告",
  },
];

export const historicalSignals = [
  {
    city: "广州",
    period: "上一届：9月下旬发公告，10—11月招聘",
    title: "2025年下半年广州教育系统校园招聘“优才计划”",
    evidence:
      "官方于2025-09-23发布，明确面向2026年毕业生，在北京、武汉招聘385名编制内教师。",
    relevance: "可作为2027届秋招观察窗口的依据，不是2027届公告。",
    url: "https://jyj.gz.gov.cn/yw/tzgg/content/post_10458212.html",
  },
  {
    city: "深圳",
    period: "上一届：12月市级统招",
    title: "深圳市公办中小学2025年12月面向2026届招聘",
    evidence:
      "官方于2025-12-23发布，明确面向2026年应届毕业生，计划招聘888名教师。",
    relevance: "可作为2027届冬季市级统招观察窗口的依据，不是2027届公告。",
    url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/content/post_12563587.html",
  },
  {
    city: "深圳",
    period: "上一届：10月起分批，次年3—5月仍有学校批次",
    title: "深圳市教育局公办学校招聘列表",
    evidence:
      "官方列表可见多所学校在2025年10—12月及2026年3—5月分批面向2026届招聘。",
    relevance: "说明跟踪到次年4月有现实必要，但具体学校和日期必须等待新公告。",
    url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/",
  },
];

export const watchMonths = [
  {
    id: "2026-07",
    month: "2026·07",
    label: "口径确认",
    status: "checked",
    statusLabel: "已核验",
    officialDate: "",
    action: "确认只收录明确允许2027届报考、毕业后入编的公告。",
    signal: "六城官方入口暂未出现符合条件的公告。",
    portalIds: ["zhuhai", "guangzhou", "shenzhen"],
  },
  {
    id: "2026-08",
    month: "2026·08",
    label: "材料准备月",
    status: "waiting",
    statusLabel: "等待发布",
    officialDate: "",
    action: "整理简历、成绩单、就业推荐表、普通话证书和教师资格材料。",
    signal: "公告、学校、考试时间、待遇均待官方发布。",
    portalIds: ["zhuhai", "guangzhou", "shenzhen"],
  },
  {
    id: "2026-09",
    month: "2026·09",
    label: "秋招首轮观察",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "每周检查广州、深圳、珠海官方招聘栏目，重点阅读招聘对象。",
    signal: "广州上一届“优才计划”于9月23日发布；今年日期尚未公布。",
    portalIds: ["guangzhou", "shenzhen", "zhuhai"],
  },
  {
    id: "2026-10",
    month: "2026·10",
    label: "秋招主窗口",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "建立岗位收藏清单；出现公告后立即核对语文岗位与报名截止。",
    signal: "广州上一届在10—11月组织招聘；深圳学校批次也常从秋季出现。",
    portalIds: ["guangzhou", "shenzhen", "foshan"],
  },
  {
    id: "2026-11",
    month: "2026·11",
    label: "秋招高频期",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "关注赴外考点、线上报名、资格初审和准考证节点。",
    signal: "具体城市、学校、语文名额和待遇仍须等2027届岗位附件。",
    portalIds: ["shenzhen", "guangzhou", "dongguan"],
  },
  {
    id: "2026-12",
    month: "2026·12",
    label: "市级统招观察",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "重点检查深圳市级统招及珠三角其他城市集中招聘。",
    signal: "深圳上一届市级统招于12月23日发布；今年日期尚未公布。",
    portalIds: ["shenzhen", "zhuhai", "zhongshan"],
  },
  {
    id: "2027-01",
    month: "2027·01",
    label: "寒假复盘",
    status: "waiting",
    statusLabel: "等待发布",
    officialDate: "",
    action: "复盘已报岗位，补齐试讲、结构化面试和学科笔试资料。",
    signal: "未公布的考试和补招节点保持空白。",
    portalIds: ["zhuhai", "guangzhou", "shenzhen"],
  },
  {
    id: "2027-02",
    month: "2027·02",
    label: "春招预备",
    status: "waiting",
    statusLabel: "等待发布",
    officialDate: "",
    action: "恢复每周检查，准备跨城参加资格审查、笔试或试讲。",
    signal: "学校、考试时间与地点待官方公告。",
    portalIds: ["foshan", "dongguan", "zhongshan"],
  },
  {
    id: "2027-03",
    month: "2027·03",
    label: "春招补充窗口",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "重点检查深圳学校分批招聘和珠三角各区补充招聘。",
    signal: "深圳上一届3—5月仍有学校面向应届生招聘；今年批次未公布。",
    portalIds: ["shenzhen", "zhuhai", "guangzhou"],
  },
  {
    id: "2027-04",
    month: "2027·04",
    label: "观察期收尾",
    status: "signal",
    statusLabel: "往届窗口",
    officialDate: "",
    action: "查漏未报城市与学校，核对是否还有春季补充招聘。",
    signal: "本页面观察范围截止到2027年4月30日。",
    portalIds: ["shenzhen", "foshan", "dongguan", "zhongshan"],
  },
];

export const sourceMethod = {
  verifiedAt: DATA_VERSION,
  statement:
    "主清单只接受政府、人社、教育主管部门或公办学校官网中明确写明2027届可报、且属于事业编制的公告。",
  currentResult:
    "截至2026年7月31日，六个重点城市官方入口中尚未发现符合上述口径的公开公告。",
  caveat:
    "月度窗口来自上一届官方公告的发布时间，只用于安排检查频率，不代表2027届公告已经发布，也不推定今年日期、名额或待遇。",
};

export function portalById(id) {
  return officialPortals.find((portal) => portal.id === id);
}

export function planningEvents() {
  return watchMonths.slice(1).map((month) => {
    const [year, numericMonth] = month.id.split("-").map(Number);
    return {
      id: `check-${month.id}`,
      title: `27届教师编制｜${month.label}`,
      start: new Date(year, numericMonth - 1, 1, 9, 0, 0),
      end: new Date(year, numericMonth - 1, 1, 9, 30, 0),
      description: `${month.action}\n${month.signal}`,
      url: portalById(month.portalIds[0])?.url || officialPortals[0].url,
    };
  });
}
