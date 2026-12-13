export const DATA_VERSION = "2026-12-13T22:00:00+08:00";

export const eligibilityProfile = {
  cohort: "2027届应届毕业生",
  outcome: "毕业后取得事业编制",
  subject: "英语",
  schoolLevels: ["小学", "初中", "高中", "职高"],
  watchStart: "2026-07-31",
  watchEnd: "2027-04-30",
  cities: ["珠海", "广州", "深圳", "惠州", "佛山", "东莞", "中山", "江门", "清远", "梅州"],
};

// 只有同时满足“明确包含2027届、初中/高中英语、事业编制、官方公告”才进入此数组。
export const publishedCampaigns = [];

export const officialPortals = [
  {
    id: "zhuhai",
    city: "珠海",
    name: "珠海市教育局公示公告",
    url: "https://zhjy.zhuhai.gov.cn/zwgk/gsgg/",
    priority: "重点",
    note: "市直属学校招聘通常在此发布；金湾、香洲等区级批次还需继续查看区政府或报名系统。需按“初中英语/高中英语/小学英语”筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "guangzhou",
    city: "广州",
    name: "广州市教育局通知公告",
    url: "https://jyj.gz.gov.cn/yw/tzgg/",
    priority: "重点",
    note: "市级优才计划、直属学校批次与各区统招并行发布，岗位附件需要逐一核对学段。需按“初中英语/高中英语”筛选英语教师岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "shenzhen",
    city: "深圳",
    name: "深圳市教育局公办学校招聘",
    url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/",
    priority: "重点",
    note: "市级统招与学校单独招聘均在此汇总；重点检查毕业届次、教师资格和工作经历。需按“初中英语/高中英语”筛选。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "foshan",
    city: "佛山",
    name: "佛山市教育局招聘信息",
    url: "https://edu.foshan.gov.cn/gg/zhaopinxinxi/index.html",
    priority: "周边",
    note: "查看市直属学校及南海、顺德等区级教师招聘，确认是否为事业编制。需按“初中英语/高中英语”筛选英语教师岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "dongguan",
    city: "东莞",
    name: "东莞市教育局人事信息",
    url: "https://edu.dg.gov.cn/flfw/jsgl/rsxx/",
    priority: "周边",
    note: "市直属与镇街学校常使用统一岗位表，需按“初中英语/高中英语”筛选英语教师岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "zhongshan",
    city: "中山",
    name: "中山市事业单位公开招聘",
    url: "https://hrss.zs.gov.cn/xxgk/rsxx/sydwgkzp/",
    priority: "周边",
    note: "教育系统招聘在人社栏目发布，学校考试细节有时由学校门户另行通知。需按英语学科筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "qingyuan",
    city: "清远",
    name: "清城区教育局信息公开",
    url: "https://www.qingcheng.gov.cn/qyqcjyj/gkmlpt/index?jump=true",
    priority: "周边",
    note: "清城区批量统招岗位多；阳山等县区也会单独发布，正文与后续考试通知需连续查看。需按英语学科筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "jiangmen",
    city: "江门",
    name: "鹤山市人社局考录招聘",
    url: "https://www.heshan.gov.cn/zwgk/xxgk/hssrlzyhshbzj/qt/klzp/",
    priority: "周边",
    note: "鹤山一中教育集团会组织进校园招聘；江门其他区市仍需分别检查当地政府入口。需按英语学科筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "huizhou",
    city: "惠州",
    name: "惠州市教育局通知公告",
    url: "https://jyj.huizhou.gov.cn/zwgk/tzgg/",
    priority: "周边",
    note: "市直招聘与惠城、博罗、大亚湾、仲恺等区县批次分开发布，岗位附件常能落到具体学校。需按英语学科筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "meizhou",
    city: "梅州",
    name: "丰顺县政府公示公告",
    url: "https://www.fengshun.gov.cn/zwgk/gsgg/",
    priority: "扩展",
    note: "急需紧缺学科引进可能包含生活和购房补贴，先核对高校名单、学历与专业目录。需按英语学科筛选岗位。",
    checkedAt: "2026-07-31",
    result: "未发现明确面向2027届的初高中英语编制公告",
  },
  {
    id: "offcn-gd",
    city: "广东",
    name: "中公教育·广东教师招聘",
    url: "https://www.offcn.com/jiaoshi/zhaopin/2234/gd/",
    priority: "第三方聚合",
    note: "第三方教师招聘信息聚合站点，非政府官方入口，信息需以官方公告为准。",
    checkedAt: "2026-07-31",
    result: "第三方聚合站点，需人工核验",
  },
  {
    id: "jrzhufu",
    city: "广东",
    name: "职者福·教师招聘",
    url: "http://www.jrzhufu.com/news/news_4.html",
    priority: "第三方聚合",
    note: "第三方教师招聘信息聚合站点，非政府官方入口，信息需以官方公告为准。",
    checkedAt: "2026-07-31",
    result: "第三方聚合站点，需人工核验",
  },
  {
    id: "guangdong-zhaojiao",
    city: "广东",
    name: "广东中教网",
    url: "https://guangdong.zhaojiao.net/",
    priority: "第三方聚合",
    note: "第三方教师招聘信息聚合站点，非政府官方入口，信息需以官方公告为准。",
    checkedAt: "2026-07-31",
    result: "第三方聚合站点，需人工核验",
  },
];

export const watchMonths = [
  {
    id: "2026-07",
    month: "2026·07",
    label: "确认范围并建立台账",
    status: "checked",
    statusLabel: "已核验",
    officialDate: "",
    action: "固定检索口径：广东、初中/高中、语文、事业编制、2027届可报。",
    signal: "截至7月31日，已核验入口尚无明确面向2027届的合格公告。",
    portalIds: ["zhuhai", "guangzhou", "shenzhen"],
  },
  {
    id: "2026-08",
    month: "2026·08",
    label: "整理资格与报名材料",
    status: "waiting",
    statusLabel: "个人安排",
    officialDate: "",
    action: "整理简历、成绩单、就业推荐表、身份证、普通话二甲和教师资格相关材料。",
    signal: "广州英语岗位常要求普通话二甲；具体证书截止日以新公告为准。",
    portalIds: ["guangzhou", "shenzhen", "zhuhai"],
  },
  {
    id: "2026-09",
    month: "2026·09",
    label: "启动秋招每周检查",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "每周一检查广州、深圳、珠海入口，先读招聘对象，再打开语文岗位附件。",
    signal: "广州2026届优才计划于上一年9月23日发布，初高中英语岗位共56个。",
    portalIds: ["guangzhou", "shenzhen", "zhuhai"],
  },
  {
    id: "2026-10",
    month: "2026·10",
    label: "预留跨城考试时间",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "为宣讲、资格审查、试讲和笔试预留周末及跨城交通时间。",
    signal: "广州优才上一轮在北京、武汉组织；佛山一中上一轮9月底发布、10月考试。",
    portalIds: ["guangzhou", "foshan", "shenzhen"],
  },
  {
    id: "2026-11",
    month: "2026·11",
    label: "集中训练试讲与笔试",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "每周完成英语学科笔试、无生试讲和结构化答辩各一次，并留存可复用教案。",
    signal: "广州优才采用说课/试教加笔试；东莞上一轮笔试主要考学科知识。",
    portalIds: ["guangzhou", "dongguan", "shenzhen"],
  },
  {
    id: "2026-12",
    month: "2026·12",
    label: "重点检查集中统招",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "提高到每周两次，重点核对深圳市级统招和珠海区级批次。",
    signal: "深圳2026届市级统招于上一年12月23日发布；珠海金湾于12月27日发布。",
    portalIds: ["shenzhen", "zhuhai", "guangzhou"],
  },
  {
    id: "2027-01",
    month: "2027·01",
    label: "跟进资格审查与考试",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "每日检查已报名系统和学校通知，保存准考证、路线、材料清单与补交截止日。",
    signal: "深圳、东莞、珠海金湾上一轮均在1月安排笔试或面试。",
    portalIds: ["shenzhen", "dongguan", "zhuhai"],
  },
  {
    id: "2027-02",
    month: "2027·02",
    label: "恢复春招检查",
    status: "waiting",
    statusLabel: "个人安排",
    officialDate: "",
    action: "春节后恢复每周检查，复盘落选原因并更新一版简历、试讲稿和证件扫描件。",
    signal: "具体学校、日期和名额等待官方发布，不提前推定。",
    portalIds: ["zhuhai", "guangzhou", "shenzhen"],
  },
  {
    id: "2027-03",
    month: "2027·03",
    label: "检查学校单独批次",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "除市级入口外，继续检查深圳学校单招和广州直属学校补充招聘。",
    signal: "深圳2026届在3月至6月仍有学校单独批次和市级招聘。",
    portalIds: ["shenzhen", "guangzhou", "zhuhai"],
  },
  {
    id: "2027-04",
    month: "2027·04",
    label: "完成本轮查漏",
    status: "signal",
    statusLabel: "往届依据",
    officialDate: "",
    action: "汇总所有已报、待考与未报岗位，补查周边城市并决定5月后的延续安排。",
    signal: "本页面本轮观察范围截至2027年4月30日，后续日期另行续表。",
    portalIds: ["huizhou", "foshan", "dongguan", "zhongshan", "jiangmen", "qingyuan", "meizhou"],
  },
];

export const priorCycleTimeline = [{
    id: "gz-youcai-spring-2025-04",
    sortDate: "2025-04-02",
    date: "2025·04·02",
    city: "广州",
    area: "北京考点",
    category: "fresh",
    categoryLabel: "2025届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "2025年上半年广州市教育系统校园招聘“优才计划”",
    organizations: [
      "广州市执信中学",
      "广州市第三中学",
      "广州市培正中学",
      "广州市育才中学",
      "广州市番禺区实验中学",
      "广东第二师范学院番禺附属中学",
      "广州市番禺区市桥桥兴中学",
      "广州市番禺区毓贤学校",
      "广州市执信中学南沙学校",
    ],
    audience: "2025年毕业生",
    scale: "全批53名编制内教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "网络报名：2025年4月8日09:00—4月14日16:00",
          "writtenExam": "笔试：4月16日",
          "interview": null
        },
    },
    treatment: "事业单位编内人员，享受招聘单位相应工资福利待遇",
    schedule: [
      "网络报名：2025年4月8日09:00—4月14日16:00",
      "现场资格审查：4月14日，北京",
      "基本能力测试、说课/试教：4月15—16日",
      "笔试：4月16日",
    ],
    requirements: [
      "英语岗位均要求研究生学历、硕士及以上学位",
      "专业以中国语言文学、新闻传播学及英语方向教育学为主",
      "转正前须取得相应教师资格证",
    ],
    relevance27: "27届不能报。该批说明广州除秋招外，次年4月仍可能出现补充校招窗口。",
    links: [
      {
        label: "广州市教育局公告",
        url: "https://jyj.gz.gov.cn/yw/tzgg/content/post_10196524.html",
      },
      {
        label: "官方附件包",
        url: "https://jyj.gz.gov.cn/attachment/7/7791/7791144/10196524.zip",
      },
    ],
  },
{
    id: "gz-youcai-2025-09",
    sortDate: "2025-09-23",
    date: "2025·09·23",
    city: "广州",
    area: "市级校园招聘",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "广州市教育系统校园招聘“优才计划”",
    organizations: [
      "广东广雅中学",
      "广州市执信中学",
      "广州市第二中学",
      "广州市第六中学",
      "广州市铁一中学",
      "广东华侨中学",
      "清华附中湾区学校",
      "广州市第一中学",
      "广东仲元中学",
      "广州市第七中学",
      "广州市第十六中学",
      "广州市第四中学",
      "广东番禺中学",
      "广州市禺山高级中学",
      "广州市番禺区象贤中学",
      "广州市执信中学增城实验学校",
    ],
    audience: "仅限2026年毕业生",
    scale: "全批385名编制内教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "北京报名：2025年10月11日09:00—10月16日17:00",
          "writtenExam": "笔试：北京10月19日；武汉11月2日",
          "interview": null
        },
    },
    treatment: "事业单位编制内人员，按招聘单位岗位及上级规定享受工资福利待遇",
    schedule: [
      "北京报名：2025年10月11日09:00—10月16日17:00",
      "武汉报名：2025年10月24日09:00—10月30日17:00",
      "说课/试教：北京10月17—18日；武汉10月31日—11月1日",
      "笔试：北京10月19日；武汉11月2日",
    ],
    requirements: [
      "英语岗位普遍要求研究生学历、硕士及以上学位",
      "专业以中国语言文学、新闻传播学或英语方向教育学为主",
      "招聘对象毕业时间明确限定为2026年",
    ],
    relevance27: "27届不能报。可把2026年9月下旬作为广州秋招重点检查窗口。",
    links: [
      {
        label: "广州市教育局公告",
        url: "https://jyj.gz.gov.cn/gk/zfxxgkml/bmwj/qtwj/content/post_10458211.html",
      },
      {
        label: "官方附件包",
        url: "https://jyj.gz.gov.cn/attachment/7/7890/7890491/10458211.zip",
      },
    ],
  },
{
    id: "foshan-no1-2025-09",
    sortDate: "2025-09-25",
    date: "2025·09·25",
    city: "佛山",
    area: "市直属学校",
    category: "mixed",
    categoryLabel: "毕业生 / 社会人员",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "佛山市第一中学2026年公开招聘教师",
    organizations: ["佛山市第一中学"],
    audience: "2025届、2026届毕业生及符合岗位条件的社会人员",
    scale: "全批13名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业编制，工资待遇按国家、省、市事业单位有关政策执行",
    schedule: [
      "报名：2025年9月30日09:00—10月14日17:00",
      "笔试：2025年10月25日",
      "试教、面试：2025年10月26日",
    ],
    requirements: ["岗位学历、专业及教师资格条件以官方岗位表为准"],
    relevance27: "27届不能按本公告报名，可参考市直属学校单独发布和两天集中考试的节奏。",
    links: [
      {
        label: "佛山市教育局公告",
        url: "https://edu.foshan.gov.cn/gkmlpt/content/6/6796/post_6796324.html",
      },
    ],
  },
{
    id: "nansha-tieying-2025-11",
    sortDate: "2025-11-12",
    date: "2025·11·12",
    city: "广州",
    area: "南沙区黄阁镇",
    category: "social",
    categoryLabel: "骨干教师社招",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "南沙区铁英学校事业编制骨干教师招聘",
    organizations: ["广州市南沙区铁英学校（广铁一中教育集团成员校）"],
    audience: "2025年1月1日及以前毕业，且具备规定荣誉或教学竞赛奖项的人员",
    scale: "全批5名事业编制骨干教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "本科及以上",
          "degree": "学士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2025年11月17日09:00—11月30日18:00",
          "writtenExam": "笔试确认：截至2025年12月1日18:00",
          "interview": "笔试、资格复审和无生试讲时间以报名系统通知为准"
        },
    },
    treatment: "纳入南沙区教育系统事业编制，工资福利按南沙区事业单位政策执行",
    schedule: [
      "报名：2025年11月17日09:00—11月30日18:00",
      "笔试确认：截至2025年12月1日18:00",
      "笔试、资格复审和无生试讲时间以报名系统通知为准",
    ],
    requirements: [
      "本科、学士及以上，并具备对应教师资格证",
      "英语岗位普通话二甲及以上",
      "须具备区级及以上骨干/优秀教师等荣誉，或达到规定级别的教学竞赛奖项",
    ],
    relevance27: "27届毕业时仍不满足骨干荣誉条件；可作为毕业后积累教龄和教学成果的社招路径。",
    links: [
      {
        label: "南沙区教育局公告",
        url: "https://www.gzns.gov.cn/zwgk/zdlyxxgk/jyxx/content/post_10537095.html",
      },
    ],
  },
{
    id: "shenzhen-experimental-2025-11",
    sortDate: "2025-11-13",
    date: "2025·11·13",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "深圳实验学校面向2026年应届毕业生公开招聘",
    organizations: ["深圳实验学校"],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "学校单独招聘批次，岗位表同时包含初中、高中及小学岗位",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名、考试时间以深圳实验学校公告和考生通知为准",
          "writtenExam": "报名、考试时间以深圳实验学校公告和考生通知为准",
          "interview": null
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "公告发布：2025年11月13日",
      "报名、考试时间以深圳实验学校公告和考生通知为准",
    ],
    requirements: [
      "初中英语要求研究生、硕士及以上",
      "研究生专业为教育学或文学",
      "具有初中及以上英语教师资格证",
    ],
    relevance27: "27届不能报。学校单独批次可能早于市级统招，应把直属学校官网加入秋招检查清单。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12487703.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1647/1647281/12487703.pdf",
      },
    ],
  },
{
    id: "nanshan-2025-11",
    sortDate: "2025-11-12",
    date: "2025·11·12",
    city: "深圳",
    area: "南山区",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "南山区公办中小学面向2026年应届毕业生招聘",
    organizations: [
      "深圳市南头中学",
      "深圳市南山外国语学校（集团）高新中学",
      "深圳市南山实验教育集团南海中学、明远学校、麒麟中学",
      "深圳市蛇口育才教育集团育才中学、育才二中、育才三中",
      "深圳市深中南山创新学校",
      "深圳市南山区第二外国语学校（集团）学府中学",
      "深圳市南山区前海创新教育集团妈湾学校等",
    ],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "77岗118名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": null,
          "degree": null
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2025年11月18日09:00—11月24日16:00",
          "writtenExam": "笔试：北京考点11月29日；武汉考点12月6日，具体时间见准考证",
          "interview": null
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "公告发布：2025年11月12日",
      "报名：2025年11月18日09:00—11月24日16:00",
      "笔试：北京考点11月29日；武汉考点12月6日，具体时间见准考证",
    ],
    requirements: [
      "普通高校2026年应届毕业生（非在职）",
      "学历、专业、教师资格以对应岗位表为准",
      "每人限报一个岗位",
    ],
    relevance27: "27届不能报。南山该批次英语需求较大，可重点观察2026年秋季是否按相近节奏启动下一届招聘。",
    links: [
      {
        label: "南山区政府公告",
        url: "https://www.szns.gov.cn/xxgk/qzfxxgkml/tzgg/content/post_12488789.html",
      },
      {
        label: "官方岗位表（PDF）",
        url: "https://www.szns.gov.cn/attachment/1/1647/1647693/12488789.pdf",
      },
      {
        label: "深圳考试院报名人数",
        url: "https://hrss.sz.gov.cn/szksy/ztzl/sydwks/jgsyzxxx/content/post_12538858.html",
      },
    ],
  },
{
    id: "pingshan-2025-11",
    sortDate: "2025-11-26",
    date: "2025·11·26",
    city: "深圳",
    area: "坪山区",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "坪山区公办中小学面向2026年应届毕业生招聘",
    organizations: ["坪山区属公办初中（岗位代码PS2025PS002）"],
    audience: "2026年应届毕业生",
    scale: "区级事业编制教师招聘批次",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2025年12月2日09:00—12月8日16:00",
          "writtenExam": "笔试、面试时间以坪山区后续通知为准",
          "interview": "笔试、面试时间以坪山区后续通知为准"
        },
    },
    treatment: "聘用人员纳入事业单位编制，享受政策规定的相关薪酬待遇",
    schedule: [
      "公告发布：2025年11月26日",
      "报名：2025年12月2日09:00—12月8日16:00",
      "笔试、面试时间以坪山区后续通知为准",
    ],
    requirements: [
      "研究生学历、硕士及以上学位",
      "专业以中国语言文学、英语方向教育学为主",
      "具有初中及以上英语教师资格证",
    ],
    relevance27: "27届不能报。坪山区会单独发布区级批次，11月下旬应与深圳市级入口并行检查。",
    links: [
      {
        label: "深圳政府在线公告",
        url: "https://www.sz.gov.cn/cn/xxgk/zfxxgj/rsxx/zkzp/content/post_12519811.html",
      },
      {
        label: "官方公告及岗位表",
        url: "https://www.sz.gov.cn/attachment/1/1653/1653876/12519811.pdf",
      },
    ],
  },
{
    id: "foshan-huaying-2025-12",
    sortDate: "2025-12-03",
    date: "2025·12·03",
    city: "佛山",
    area: "禅城区",
    category: "mixed",
    categoryLabel: "2026届 / 社会人员",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "佛山市华英学校公开招聘教师",
    organizations: ["佛山市华英学校"],
    audience: "2026年应届毕业生，或满足荣誉、竞赛等条件的社会人员",
    scale: "公益一类事业单位编制岗位",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "本科及以上",
          "degree": "学士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2025年12月6日08:00—12月12日17:00",
          "writtenExam": "笔试：12月19日10:30；试教15:00；面试16:30",
          "interview": "笔试：12月19日10:30；试教15:00；面试16:30"
        },
    },
    treatment: "事业单位编制，工资福利按国家、省、市有关政策执行",
    schedule: [
      "报名：2025年12月6日08:00—12月12日17:00",
      "资格审查：2025年12月19日08:00",
      "笔试：12月19日10:30；试教15:00；面试16:30",
    ],
    requirements: [
      "本科及以上，专业须与岗位表相符",
      "具备初中及以上英语教师资格；应届生可承诺于2026年8月31日前取得",
      "社会人员另须满足公告规定的荣誉或教学竞赛等条件",
    ],
    relevance27: "27届不能报。可参考佛山市直属学校在12月集中一天完成笔试、试教和面试的节奏。",
    links: [
      {
        label: "佛山市教育局公告",
        url: "https://edu.foshan.gov.cn/zwgk/rcjl/content/post_6908900.html",
      },
    ],
  },
{
    id: "heshan-no1-group-2025-12",
    sortDate: "2025-12-04",
    date: "2025·12·04",
    city: "江门",
    area: "鹤山市",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "鹤山市第一中学教育集团进校园招聘",
    organizations: [
      "鹤山市第一中学",
      "鹤山市第一中学附属中学",
      "鹤山实验中学",
      "鹤山市沙坪中学",
    ],
    audience: "普通高等院校2026年应届毕业生（非在职）",
    scale: "全批40名公益一类事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "公益一类事业单位编制，享受国家及广东省政策规定的薪酬待遇",
    schedule: [
      "网上报名：2025年12月9日09:00—12月15日16:00",
      "现场报名/资格审核：12月23日，东北师范大学自由校区",
      "笔试：12月24日；模拟课堂＋结构化面试：12月25—26日",
    ],
    requirements: [
      "2026年8月31日前取得相应学历、学位",
      "岗位专业和教师资格要求以官方岗位表为准",
      "笔试40%，面试60%",
    ],
    relevance27: "27届不能报。江门周边也有跨省校园招聘，应在12月预留跨城考试时间。",
    links: [
      {
        label: "鹤山市政府公告",
        url: "https://www.heshan.gov.cn/zwgk/xxgk/hssrlzyhshbzj/qt/klzp/content/post_3405443.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.heshan.gov.cn/attachment/0/360/360773/3405443.xls",
      },
    ],
  },
{
    id: "sz-citywide-2025-12",
    sortDate: "2025-12-23",
    date: "2025·12·23",
    city: "深圳",
    area: "全市公办中小学",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "公办中小学面向2026年应届毕业生统一招聘",
    organizations: [
      "深圳中学",
      "深圳高级中学（集团）",
      "深圳市第三高级中学",
      "深圳市第二高级中学",
      "深圳外国语学校",
      "深圳云端学校",
      "福田、罗湖、盐田、南山、光明等区属学校",
    ],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "全批888名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "本科及以上",
          "degree": "学士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2025年12月27日10:00—2026年1月5日18:00",
          "writtenExam": "笔试确认：2026年1月8日14:00—1月10日18:00",
          "interview": "面试时间由招聘单位或主管部门另行通知"
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "报名：2025年12月27日10:00—2026年1月5日18:00",
      "笔试确认：2026年1月8日14:00—1月10日18:00",
      "笔试：2026年1月17日，深圳",
      "面试时间由招聘单位或主管部门另行通知",
    ],
    requirements: [
      "普通高校非在职本科及以上学历，并具有相应学位",
      "英语教师资格证可按公告要求承诺最迟于2027年8月31日前取得",
      "每人限报一个岗位",
    ],
    relevance27: "27届不能报。这是最接近27届目标的深圳完整样本，应重点复用报名材料和考试流程。",
    links: [
      {
        label: "深圳市教育局公告",
        url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/content/post_12563587.html",
      },
      {
        label: "官方岗位表",
        url: "https://szeb.sz.gov.cn/attachment/1/1664/1664080/12563587.xlsx",
      },
    ],
  },
{
    id: "zhuhai-jinwan-2025-12",
    sortDate: "2025-12-27",
    date: "2025·12·27",
    city: "珠海",
    area: "金湾区",
    category: "mixed",
    categoryLabel: "2026届 / 社会人员",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "金湾区中小学校编制内教师招聘",
    organizations: ["金湾区教育局下属初中（具体学校未在岗位表公开）"],
    audience: "A类为2026届毕业生；B类为符合条件的社会人员",
    scale: "全批100名编制内教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年1月1日09:00—1月8日18:00",
          "writtenExam": "笔试：2026年1月11日",
          "interview": "面试：2026年1月18日，试讲＋答辩"
        },
    },
    treatment: "事业单位编制工作人员，享受政策规定的薪酬待遇",
    schedule: [
      "报名：2026年1月1日09:00—1月8日18:00",
      "笔试：2026年1月11日",
      "资格复审：2026年1月17日",
      "面试：2026年1月18日，试讲＋答辩",
    ],
    requirements: [
      "应届中学英语岗位要求研究生及以上、硕士及以上",
      "原则上提供初中及以上英语教师资格证；应届生可承诺在规定期限取得",
      "最低服务年限5年（含试用期）",
    ],
    relevance27: "27届不能报。该批同时展示应届与社招两条路径，是珠海重点参考节点。",
    links: [
      {
        label: "全国事业单位招聘网公告",
        url: "https://qgsydw.com/qgsydw/recruit/insrecruit/20251227/186111.html",
      },
      {
        label: "官方岗位表",
        url: "https://qgsydw.com/qgsydw/attachment/files/2025/12/27/4d5e9ad37834badb.xls",
      },
    ],
  },
{
    id: "dongguan-2026-01",
    sortDate: "2026-01-05",
    date: "2026·01·05",
    city: "东莞",
    area: "市级广州专场",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "公开招聘事业编制教师广州专场",
    organizations: [
      "东莞市第一中学",
      "东莞实验中学",
      "东莞外国语学校",
      "东莞松山湖未来学校",
      "东莞市第六、第九、第十一、第十二、第十三高级中学",
      "东莞湾区中学",
      "东莞市水乡未来学校",
      "东莞市可园中学等26所学校",
    ],
    audience: "2025年9月至2026年8月毕业的国内毕业生等",
    scale: "全批392名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "公办中小学公益一类事业编制，工资由市级财政统发",
    schedule: [
      "报名：2026年1月7日—1月14日14:00",
      "笔试：2026年1月16日，广州大学城",
      "资格复审：2026年1月18日",
      "面试：2026年1月19—21日",
    ],
    requirements: [
      "不同岗位分别要求本科或研究生学历",
      "笔试主要为学科知识；面试含结构化面试与片段教学",
      "每人限报一个岗位",
    ],
    relevance27: "27届不能报。岗位量大且学校覆盖广，建议把次年1月上旬作为东莞重点检查窗口。",
    links: [
      {
        label: "东莞市教育局公告",
        url: "https://edu.dg.gov.cn/jyzx/gsgg/content/post_4485636.html",
      },
      {
        label: "官方岗位表",
        url: "https://edu.dg.gov.cn/attachment/0/383/383799/4485636.xlsx",
      },
    ],
  },
{
    id: "panyu-2026-03",
    sortDate: "2026-03-06",
    date: "2026·03·06",
    city: "广州",
    area: "番禺区",
    category: "mixed",
    categoryLabel: "2026届 / 往届生",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "番禺区教育局公开招聘事业编制教师",
    organizations: [
      "番禺区属初中（市桥城区、西片、南村、石楼等教育指导中心分配）",
      "广州市番禺区番雅实验学校",
    ],
    audience: "2026年毕业生、非2026年毕业的往届生及符合条件的部属师大公费师范生",
    scale: "全批196名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": null,
          "degree": null
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年3月12日09:00—3月18日17:00",
          "writtenExam": "笔试确认：3月22日09:00—3月23日17:00",
          "interview": "笔试：初定3月28日；面试采用试教，时间另行通知"
        },
    },
    treatment: "番禺区事业单位编制人员，享受有关政策规定的薪酬待遇",
    schedule: [
      "报名：2026年3月12日09:00—3月18日17:00",
      "笔试确认：3月22日09:00—3月23日17:00",
      "笔试：初定3月28日；面试采用试教，时间另行通知",
    ],
    requirements: [
      "英语岗位普通话二甲及以上",
      "2026届暂未取得教师资格证者须提交合格证明，并在规定期限内取得",
      "往届生须有完整一学期及以上全日制学校教学经历；部分岗位另有职称条件",
    ],
    relevance27: "27届不能报。该批把应届、往届和公费师范生拆成不同岗位，核对职位表时不能只看公告标题。",
    links: [
      {
        label: "番禺区政府公告",
        url: "https://www.panyu.gov.cn/zwgk/rsgk/zkxx/content/post_10714527.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.panyu.gov.cn/attachment/7/7982/7982784/10714527.xls",
      },
    ],
  },
{
    id: "shenzhen-middle-school-2026-03",
    sortDate: "2026-03-09",
    date: "2026·03·09",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "深圳中学面向2026年应届毕业生招聘",
    organizations: ["深圳中学"],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "全批13名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业单位编制，工资福利按深圳市有关政策执行",
    schedule: [
      "报名：2026年3月13日09:00—3月20日16:00",
      "现场确认：3月23日，北京师范大学/北京大学考点",
      "考试与成绩发布集中在3月下旬，具体安排以学校通知为准",
    ],
    requirements: [
      "学历、专业、教师资格等条件以官方岗位表为准",
      "应届生材料通常包括推荐表、成绩单及岗位所需证明",
    ],
    relevance27: "27届不能报。深圳市直属名校可能在春季单独发批次，不应只等市级统招。",
    links: [
      {
        label: "深圳市人社局转发公告",
        url: "https://hrss.sz.gov.cn/gkmlpt/content/12/12676/post_12676487.html",
      },
      {
        label: "深圳中学公告",
        url: "https://www.shenzhong.net/textnewslist_25/17168.html",
      },
    ],
  },
{
    id: "longhua-2026-04",
    sortDate: "2026-04-01",
    date: "2026·04·01",
    city: "深圳",
    area: "龙华区",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "龙华区公办中小学4月公开招聘",
    organizations: [
      "深圳市格致中学",
      "龙华区民治中学教育集团",
      "华东师范大学附属深圳龙华学校教育集团",
      "龙华区实验学校教育集团",
      "龙华区第二实验学校教育集团",
      "龙华高级中学教育集团",
      "龙华区新华中学教育集团",
      "龙华区外国语学校教育集团",
      "深圳外国语学校龙华学校",
      "龙华区博雅实验学校、松和学校、和平中学",
      "深圳市致理中学、龙华科技实验高级中学",
    ],
    audience: "2025年9月1日至2026年8月31日期间毕业的普通高校毕业生（非在职）",
    scale: "全批188名在编教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "在编教师，工资福利按深圳市及龙华区相关政策执行",
    schedule: [
      "4月8日起报名；西安截至4月15日18:00，重庆截至4月21日18:00",
      "笔试：西安4月19日、重庆4月25日",
      "面试采用模拟讲课，时间地点随资格复审通知",
    ],
    requirements: [
      "普通高校本科及以上并取得相应学位",
      "教师资格证可承诺于2027年8月31日前取得",
      "每个考点限报一个岗位，可分别报考两个考点",
    ],
    relevance27: "27届不能报。龙华同一批次拆成两个考点，岗位学校和人数必须把两份附件合并核对。",
    links: [
      {
        label: "深圳政府在线公告",
        url: "https://www.sz.gov.cn/cn/xxgk/zfxxgj/rsxx/zkzp/content/post_12716086.html",
      },
      {
        label: "西安考点岗位表",
        url: "https://www.sz.gov.cn/attachment/1/1699/1699894/12716086.pdf",
      },
      {
        label: "重庆考点岗位表",
        url: "https://www.sz.gov.cn/attachment/1/1700/1700232/12716086.pdf",
      },
    ],
  },
{
    id: "hengqin-contract-2026-04",
    sortDate: "2026-04-10",
    date: "2026·04·10",
    city: "珠海",
    area: "横琴粤澳深度合作区",
    category: "mixed",
    categoryLabel: "非编制参考",
    level: "high",
    levelLabel: "高中",
    state: "已结束 · 非编制",
    title: "非编参考｜横琴实验中学高中教师招聘",
    organizations: ["横琴实验中学"],
    audience: "2026届硕士毕业生，或具有规定职称和高中教龄的社会人员",
    scale: "全批31名非编制教职工；本节点不计入编制岗位",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年4月11日09:00—4月17日18:00",
          "writtenExam": "应届岗位需笔试、线上面谈、资格复审和试讲＋答辩",
          "interview": "应届岗位需笔试、线上面谈、资格复审和试讲＋答辩"
        },
    },
    treatment: "明确为非编制合同岗；应届岗位税前综合年薪30—35万元，资深岗位40—60万元",
    schedule: [
      "报名：2026年4月11日09:00—4月17日18:00",
      "应届岗位需笔试、线上面谈、资格复审和试讲＋答辩",
      "资深岗位免笔试，后续时间以合作区通知为准",
    ],
    requirements: [
      "应届岗位要求研究生、硕士及以上",
      "资深岗位要求中学一级及以上职称、5年以上高中教龄及1年以上高三经历",
      "英语普通话二甲；教师资格与岗位学段、学科对应",
    ],
    relevance27: "若27届新公告沿用应届口径，可能毕业当年可报；但这是非编制合同岗，只作为待遇和横琴学校机会参考。",
    links: [
      {
        label: "横琴民生事务局公告",
        url: "https://www.hengqin.gov.cn/livelihood/tzgg/qb/content/post_3895750.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.hengqin.gov.cn/attachment/0/431/431961/3895750.pdf",
      },
    ],
  },
{
    id: "huangpu-social-2026-04",
    sortDate: "2026-04-07",
    date: "2026·04·07",
    city: "广州",
    area: "黄埔区",
    category: "social",
    categoryLabel: "非2026届 / 有经历",
    level: "both",
    levelLabel: "中学（学段未拆分）",
    state: "已结束",
    title: "黄埔区教育局春季公开招聘在编教职员",
    organizations: [
      "广州实验中学",
      "广州市黄埔区苏元学校",
      "广州市黄埔军校纪念中学",
      "湖南师范大学附属黄埔实验学校",
    ],
    audience: "本页严格中学英语岗位均面向非2026年毕业生，并要求在岗教学经历",
    scale: "全批179名在编教职员",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": null,
          "degree": null
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年4月11日09:00—4月17日17:00",
          "writtenExam": "考试确认：4月19日09:00—4月20日17:00",
          "interview": "笔试：4月25日；面试时间另行公布"
        },
    },
    treatment: "聘用后工资按广州市黄埔区事业单位工资分配制度执行",
    schedule: [
      "报名：2026年4月11日09:00—4月17日17:00",
      "考试确认：4月19日09:00—4月20日17:00",
      "笔试：4月25日；面试时间另行公布",
    ],
    requirements: [
      "严格中学英语岗位要求1—2年相应教学经历",
      "持对应学段及以上英语教师资格证，普通话二甲",
      "学历、职称和荣誉要求依学校岗位而异",
    ],
    relevance27: "27届在校生不能参加；毕业并积累相应教学经历后，可关注黄埔区同类春季社招。",
    links: [
      {
        label: "黄埔区教育局公告",
        url: "https://www.hp.gov.cn/gzhpjy/gkmlpt/content/10/10757/post_10757557.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.hp.gov.cn/gzhpjy/attachment/7/7998/7998974/10757557.xlsx",
      },
    ],
  },
{
    id: "qingcheng-2026-04",
    sortDate: "2026-04-13",
    date: "2026·04·13",
    city: "清远",
    area: "清城区",
    category: "mixed",
    categoryLabel: "2026届 / 往届生",
    level: "both",
    levelLabel: "初中 / 完全中学",
    state: "已结束",
    title: "清城区公开招聘中小学事业编制教师",
    organizations: ["清城区公办初中及完全中学（具体学校在后续选岗环节确定）"],
    audience: "2026年应届毕业生和符合岗位条件的非2026年往届生",
    scale: "全批300名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年4月17日09:00—4月23日17:00",
          "writtenExam": "笔试：5月10日09:30—11:00",
          "interview": "面试采用试讲，时间和地点另行通知；笔试、面试各占50%"
        },
    },
    treatment: "事业单位编制，享受国家及省政策规定的薪酬待遇",
    schedule: [
      "报名：2026年4月17日09:00—4月23日17:00",
      "笔试：5月10日09:30—11:00",
      "面试采用试讲，时间和地点另行通知；笔试、面试各占50%",
    ],
    requirements: [
      "岗位按2026届、往届生、是否要求教龄等拆分",
      "完全中学英语岗位要求研究生及以上和高中/中职教师资格",
      "录用后服从选岗分配及学段调整安排",
    ],
    relevance27: "27届不能报。该批中学英语岗位量大，是周边城市最值得复盘的区级统招样本之一。",
    links: [
      {
        label: "清城区政府公告",
        url: "https://www.qingcheng.gov.cn/xxgk/tzgg2/content/post_2137106.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.qingcheng.gov.cn/attachment/0/204/204827/2137106.xlsx",
      },
    ],
  },
{
    id: "luohu-2026-04",
    sortDate: "2026-04-23",
    date: "2026·04·23",
    city: "深圳",
    area: "罗湖区",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "both",
    levelLabel: "中学（学段未拆分）",
    state: "已结束",
    title: "罗湖区春季面向2026届毕业生招聘",
    organizations: ["深圳市罗湖区观山学校", "深圳市翠园东晓教育集团"],
    audience: "2026届普通高校毕业生（非在职）",
    scale: "全批21名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业编制，工资福利按深圳市及罗湖区相关政策执行",
    schedule: [
      "报名：2026年4月29日—5月8日18:00",
      "笔试确认：5月12日08:00—5月13日14:00",
      "笔试：暂定5月16日；面试时间另行通知",
    ],
    requirements: [
      "本科及以上，并具备相应学位",
      "教师资格证可承诺于2027年8月31日前取得",
      "笔试40%，面试60%",
    ],
    relevance27: "27届不能报。官方岗位名只写“中学”时，应继续核对学校学段，不把“中小学”岗位强行算入初高中。",
    links: [
      {
        label: "深圳政府在线公告",
        url: "https://www.sz.gov.cn/szzt2010/sarczdnl/sarc/zgz/content/post_12750762.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.sz.gov.cn/attachment/1/1707/1707124/12750762.xlsx",
      },
    ],
  },
{
    id: "guangzhou-no6-2026-05",
    sortDate: "2026-05-09",
    date: "2026·05·09",
    city: "广州",
    area: "市直属学校",
    category: "mixed",
    categoryLabel: "2026届 / 往届生",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "广州市第六中学第二次公开招聘教职员",
    organizations: ["广州市第六中学"],
    audience: "2026年毕业生及符合岗位条件的非2026年毕业往届生",
    scale: "全批33名事业编制内教职员，其中教师30名",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业单位编制人员，工资待遇按岗位执行广州市事业单位工资政策",
    schedule: [
      "报名：2026年5月13日09:00—5月19日17:00",
      "考试确认：5月20日09:00—5月22日17:00",
      "笔试：5月30日；面试为试教＋问答",
    ],
    requirements: [
      "研究生、硕士及以上",
      "普通话二甲",
      "2026年毕业生可在2026年12月31日前取得教师资格证",
    ],
    relevance27: "27届不能报。广州直属学校会在市级优才之外单独招聘，5月仍需检查学校批次。",
    links: [
      {
        label: "广州市教育局公告",
        url: "https://jyj.gz.gov.cn/yw/tzgg/content/post_10803684.html",
      },
      {
        label: "官方附件包",
        url: "https://jyj.gz.gov.cn/attachment/8/8020/8020147/10803684.zip",
      },
    ],
  },
{
    id: "huicheng-2026-05",
    sortDate: "2026-05-13",
    date: "2026·05·13",
    city: "惠州",
    area: "惠城区",
    category: "mixed",
    categoryLabel: "应往届 / 社会人员",
    level: "junior",
    levelLabel: "初中",
    state: "拟聘公示完成",
    title: "惠城区公开招聘公办义务教育学校编内教师",
    organizations: ["惠州市惠城区大岚中学", "惠州市第五中学附属学校"],
    audience: "符合师范或教育类专业、学历及教师资格要求的应往届毕业生",
    scale: "全批50名公办义务教育学校编内教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": null,
          "degree": null
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年5月18日09:00—5月22日17:00",
          "writtenExam": "笔试：5月30日",
          "interview": "资格复审：6月12日；面试：6月13日"
        },
    },
    treatment: "公益一类事业单位编制；具体金额未公开，最低服务5年",
    schedule: [
      "报名：2026年5月18日09:00—5月22日17:00",
      "笔试：5月30日",
      "资格复审：6月12日；面试：6月13日",
      "拟聘公示：7月17—23日",
    ],
    requirements: [
      "学历、学位和专业须符合岗位表",
      "具备初中及以上英语教师资格；应届生可按承诺期限取得",
      "被聘用人员须在学校服务不少于5年",
    ],
    relevance27: "27届不能报。该批面向应往届，毕业后若新公告延续口径，可能成为可直接报考的惠州路径。",
    links: [
      {
        label: "惠城区政府原公告",
        url: "https://www.hcq.gov.cn/zwgk/tzgg/content/post_5768926.html",
      },
      {
        label: "官方拟聘公示",
        url: "https://www.hcq.gov.cn/hzhcjyj/gkmlpt/content/5/5813/post_5813146.html",
      },
    ],
  },
{
    id: "qiyuan-2026-05",
    sortDate: "2026-05-18",
    date: "2026·05·18",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "深圳启元中学赴北京公开招聘教师",
    organizations: ["深圳启元中学（深圳市第二十九高级中学）"],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "全批28名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "网上报名：2026年5月20日09:00—5月26日18:00",
          "writtenExam": "现场报名、笔试：5月28日，北京",
          "interview": "资格复审、试讲及结构化面试：5月29日"
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "网上报名：2026年5月20日09:00—5月26日18:00",
      "现场报名、笔试：5月28日，北京",
      "资格复审、试讲及结构化面试：5月29日",
    ],
    requirements: [
      "研究生、硕士及以上",
      "专业为教育学或文学；英语教育方向须与岗位一致",
      "高中英语教师资格可承诺于2027年8月31日前取得",
    ],
    relevance27: "27届不能报。新建市直属高中会单独赴外招聘，5月中下旬仍可能出现应届补招。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12781935.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1713/1713655/12781935.xls",
      },
    ],
  },
{
    id: "shenzhen-senior-2026-05",
    sortDate: "2026-05-21",
    date: "2026·05·21",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "深圳市高级中学面向2026年应届毕业生招聘",
    organizations: ["深圳市高级中学"],
    audience: "2026年应届毕业生",
    scale: "全批21名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "报名：2026年5月22日09:00—5月28日17:00",
      "笔试：预计5月30日，深圳",
      "试讲：预计6月1日；结构化面试：预计6月2日",
    ],
    requirements: [
      "研究生、硕士及以上",
      "研究生专业为中国语言文学",
      "具有高中相应学科教师资格",
    ],
    relevance27: "27届不能报。市直属名校在5月仍会单独补招，应保留学校官网检查项。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12795246.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1714/1714686/12795246.xls",
      },
    ],
  },
{
    id: "shenzhen-senior-park-2026-05",
    sortDate: "2026-05-21",
    date: "2026·05·21",
    city: "深圳",
    area: "高中园",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "深圳市高级中学高中园面向2026年应届毕业生招聘",
    organizations: ["深圳市高级中学文博高中"],
    audience: "2026年应届毕业生",
    scale: "全批10名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "网上报名：2026年5月21日08:00—5月27日17:00",
      "现场报名：5月28日；笔试：预计5月29日",
      "专业面试、结构化面试：预计5月30—31日",
    ],
    requirements: [
      "研究生、硕士及以上",
      "专业为教育学或文学",
      "具有高中相应学科教师资格",
    ],
    relevance27: "27届不能报。高中园会按园区内具体学校列岗，检索时应继续展开岗位附件。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12795176.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1714/1714657/12795176.xls",
      },
    ],
  },
{
    id: "shenzhen-third-2026-05",
    sortDate: "2026-05-26",
    date: "2026·05·26",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "深圳市第三高级中学赴广州公开招聘教师",
    organizations: ["深圳市第三高级中学"],
    audience: "2026年应届毕业生",
    scale: "全批16名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语",
            "教育学"
          ],
          "majorCodes": [
            "050201",
            "040101"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "网上报名：2026年5月25日09:00—5月29日18:00",
          "writtenExam": "笔试：5月30日；试讲：预计5月31日",
          "interview": "笔试：5月30日；试讲：预计5月31日"
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "网上报名：2026年5月25日09:00—5月29日18:00",
      "现场报名：5月29日，广州华师大厦",
      "笔试：5月30日；试讲：预计5月31日",
    ],
    requirements: [
      "研究生、硕士及以上",
      "专业为中国语言文学、英语方向教育学等",
      "具有高中英语教师资格；应届生可按公告承诺期限取得",
    ],
    relevance27: "27届不能报。深圳学校也会在广州设点招聘，需要预留短途跨城考试时间。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12799841.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1715/1715457/12799841.xls",
      },
    ],
  },
{
    id: "huadu-2026-05",
    sortDate: "2026-05-28",
    date: "2026·05·28",
    city: "广州",
    area: "花都区",
    category: "mixed",
    categoryLabel: "2024—2026届 / 往届生",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "花都区区内公开招聘公办学校事业编制教师",
    organizations: [
      "广州市花都区新华中学",
      "广东实验中学花都学校",
      "广州市花都区空港学校",
      "广州市花都区铁英学校",
      "广州市花都区狮岭中学",
      "广州市花都区新雅街镜湖学校",
    ],
    audience: "2024—2026年毕业生及符合岗位条件的非2024—2026年毕业生",
    scale: "全批50名公益一类事业单位编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年6月3日09:00—6月9日18:00",
          "writtenExam": "笔试：6月13日",
          "interview": "资格复审：6月23—24日；面试：6月27—28日"
        },
    },
    treatment: "按花都区同类事业单位工资福利待遇执行，最低服务5年",
    schedule: [
      "报名：2026年6月3日09:00—6月9日18:00",
      "笔试：6月13日",
      "资格复审：6月23—24日；面试：6月27—28日",
    ],
    requirements: [
      "本科、学士及以上，研究生报考者同时具有本科学历学位",
      "对应教师资格证，英语普通话二甲",
      "部分岗位要求任教经历或县区级以上荣誉",
    ],
    relevance27: "27届不能报。若后续继续采用近三届毕业生口径，27届毕业当年可能进入类似花都区综合招聘。",
    links: [
      {
        label: "花都区教育局公告",
        url: "https://www.huadu.gov.cn/gzjg/qzfgzbm/qjyj/tzgg/content/post_10832448.html",
      },
      {
        label: "官方职位表",
        url: "https://www.huadu.gov.cn/attachment/8/8028/8028869/10832448.xlsx",
      },
    ],
  },
{
    id: "zhongshan-2026-05",
    sortDate: "2026-05-15",
    date: "2026·05·15",
    city: "中山",
    area: "教体系统第二期",
    category: "mixed",
    categoryLabel: "2026届 / 社会人员",
    level: "both",
    levelLabel: "完全中学 / 高中",
    state: "已结束",
    title: "教体系统第二期公开招聘事业单位人员",
    organizations: ["中山市第一中学", "中山市实验中学", "中山市永安中学"],
    audience: "2026年应届毕业生和符合岗位条件的社会人员",
    scale: "全批163名事业单位人员",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "各考点报名：2026年5月20日起，最晚至6月11日17:00",
          "writtenExam": "B类岗位：笔试＋模拟教学/答辩",
          "interview": "具体笔试、面试时间依考点和学校通知"
        },
    },
    treatment: "事业单位编制人员，享受国家及省政策规定的薪酬待遇",
    schedule: [
      "各考点报名：2026年5月20日起，最晚至6月11日17:00",
      "B类岗位：笔试＋模拟教学/答辩",
      "具体笔试、面试时间依考点和学校通知",
    ],
    requirements: [
      "上述英语岗位为应届毕业生岗位，要求研究生、硕士及以上",
      "事业单位聘用人员最低服务5年",
      "教师资格条件按对应学段执行",
    ],
    relevance27: "27届不能报。可参考中山多考点、分学校发布考试细节的组织方式。",
    links: [
      {
        label: "中山市人社局公告",
        url: "https://hrss.zs.gov.cn/xxgk/rsxx/sydwgkzp/content/post_2614174.html",
      },
    ],
  },
{
    id: "fengshun-2026-05",
    sortDate: "2026-05-19",
    date: "2026·05·19",
    city: "梅州",
    area: "丰顺县",
    category: "mixed",
    categoryLabel: "毕业生 / 其他人员",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "丰顺县教育系统引进急需紧缺学科教师",
    organizations: ["丰顺县教育系统初中、高中（具体学校以岗位分配为准）"],
    audience: "符合梅州市急需紧缺人才目录、高校名单及岗位条件的普通高校毕业生",
    scale: "全批20名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业编制；符合条件者可获5年生活补贴及购房补贴",
    schedule: [
      "报名：2026年5月22日08:30—5月28日18:00，电子邮箱提交",
      "资格复审时间另行通知，次日起组织初试和面试",
      "初试为结构化面谈；面试为备课30分钟＋试讲15分钟",
    ],
    requirements: [
      "须符合急需紧缺人才目录中的高校、学历和专业条件",
      "2026届可用教师资格考试合格证明等材料报名，并按期取得教师资格证",
      "最高学历和专业须与岗位要求相符",
    ],
    relevance27: "27届不能按本公告报名。若下一轮延续急需紧缺引进，先核对高校名单，再评估补贴与地区选择。",
    links: [
      {
        label: "丰顺县政府公告",
        url: "https://www.fengshun.gov.cn/zwgk/gsgg/content/post_2905636.html",
      },
    ],
  },
{
    id: "futian-2026-05",
    sortDate: "2026-05-29",
    date: "2026·05·29",
    city: "深圳",
    area: "福田区",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "junior",
    levelLabel: "初中",
    state: "已结束",
    title: "福田区公办学校上半年公开招聘",
    organizations: ["深圳市福田区属公办学校（岗位表未逐项指定入职学校）"],
    audience: "2026届高校毕业生和符合公告条件的基层服务项目人员",
    scale: "全批49名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "事业单位编制，工资福利按深圳市及福田区有关政策执行",
    schedule: [
      "报名：2026年6月4日09:00—6月11日16:00",
      "笔试确认：6月11日18:00—6月12日18:00",
      "笔试：暂定6月15日，深圳；面试时间另行通知",
    ],
    requirements: [
      "普通高校本科及以上并具有相应学位",
      "教师资格证可承诺于2027年8月31日前取得",
      "岗位专业按官方岗位表和专业目录核对",
    ],
    relevance27: "27届不能报。福田春招发布时间较晚，可将5月下旬保留为深圳区级补充批次观察窗口。",
    links: [
      {
        label: "深圳政府在线公告",
        url: "https://www.sz.gov.cn/school/tzgg/content/post_12883115.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.szft.gov.cn/ftqjyj/attachment/1/1718/1718299/12813589.pdf",
      },
    ],
  },
{
    id: "boluo-2026-06",
    sortDate: "2026-06-08",
    date: "2026·06·08",
    city: "惠州",
    area: "博罗县",
    category: "mixed",
    categoryLabel: "毕业生 / 社会人员",
    level: "both",
    levelLabel: "中学（学段未拆分）",
    state: "已结束",
    title: "博罗县公开招聘事业编制教师",
    organizations: ["广州大学附属中学博罗实验学校"],
    audience: "符合学历、专业、教师资格及部分岗位职称条件的人员",
    scale: "全批41名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名及笔试节点以原公告和报名系统为准",
          "writtenExam": "报名及笔试节点以原公告和报名系统为准",
          "interview": "面试：2026年7月4日，广州大学附属中学大学城校区"
        },
    },
    treatment: "事业单位编制；具体金额未在公告公开",
    schedule: [
      "公告发布：2026年6月8日",
      "面试：2026年7月4日，广州大学附属中学大学城校区",
      "报名及笔试节点以原公告和报名系统为准",
    ],
    requirements: [
      "3名岗位要求研究生、硕士及以上，并同时核对本科专业",
      "1名岗位要求本科及以上、高中英语一级教师以上职称",
      "高级中学英语教师资格、普通话二甲",
    ],
    relevance27: "27届不能报。毕业后若新公告沿用普通岗位口径，可关注博罗县新建学校的中学教师批次。",
    links: [
      {
        label: "全国事业单位招聘网公告",
        url: "https://qgsydw.com/qgsydw/recruit/insrecruit/20260608/206661.html",
      },
      {
        label: "官方岗位表",
        url: "https://qgsydw.com/qgsydw/attachment/files/2026/6/8/f16f981d0a5d4610.xls",
      },
    ],
  },
{
    id: "hengqin-transfer-2026-06",
    sortDate: "2026-06-08",
    date: "2026·06·08",
    city: "珠海",
    area: "横琴粤澳深度合作区",
    category: "social",
    categoryLabel: "在编教师选调",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "已结束",
    title: "横琴公开选调中学优秀教师",
    organizations: ["横琴子期中学", "横琴实验中学（高中）"],
    audience: "仅限珠海市公办中学公益一类事业单位在编在岗教师",
    scale: "全批8名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "纳入公益一类事业单位编制，享受政策规定的薪酬待遇",
    schedule: [
      "报名：2026年6月9日09:00—6月12日17:00",
      "专业测评：现场讲课70分＋现场答辩30分",
      "具体测评时间和地点由合作区官网后续发布",
    ],
    requirements: [
      "须为珠海市公办中学在编在岗教师",
      "本科、学士及以上，具备中级及以上职称和对应教师资格",
      "岗位表另列荣誉、管理经历等优先条件",
    ],
    relevance27: "27届毕业时不能参加。先通过校招或统招入编，积累职称和教龄后才可能走此类横琴选调路径。",
    links: [
      {
        label: "横琴民生事务局公告",
        url: "https://www.hengqin.gov.cn/livelihood/tzgg/qb/content/post_3912954.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.hengqin.gov.cn/attachment/0/435/435702/3912954.pdf",
      },
    ],
  },
{
    id: "sustech-affiliated-2026-06",
    sortDate: "2026-06-12",
    date: "2026·06·12",
    city: "深圳",
    area: "市直属学校",
    category: "fresh",
    categoryLabel: "2026届校招",
    level: "high",
    levelLabel: "高中",
    state: "已结束",
    title: "南方科技大学附属中学公开招聘教师",
    organizations: ["南方科技大学附属中学"],
    audience: "2025年9月1日至2026年8月31日期间毕业的2026届毕业生",
    scale: "全批7名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年6月17日—6月24日",
          "writtenExam": "笔试：预计6月30日，深圳",
          "interview": "面试：预计7月8日，试讲＋结构化面试"
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "报名：2026年6月17日—6月24日",
      "笔试：预计6月30日，深圳",
      "面试：预计7月8日，试讲＋结构化面试",
    ],
    requirements: [
      "研究生、硕士及以上",
      "研究生专业为中国语言文学",
      "高中英语教师资格可承诺于2027年8月31日前取得",
    ],
    relevance27: "27届不能报。6月仍可能有市直属学校应届补招，春招检查不应在4月后立即停止。",
    links: [
      {
        label: "深圳市人社局公告",
        url: "https://hrss.sz.gov.cn/gzryzk/content/post_12838010.html",
      },
      {
        label: "官方岗位表",
        url: "https://hrss.sz.gov.cn/attachment/1/1721/1721864/12838010.xls",
      },
    ],
  },
{
    id: "shenzhen-general-2026-06",
    sortDate: "2026-06-09",
    date: "2026·06·09",
    city: "深圳",
    area: "全市公办中小学",
    category: "social",
    categoryLabel: "有经历要求",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "笔试成绩已发布",
    title: "公办中小学2026年6月公开招聘教师",
    organizations: [
      "罗湖教科院附属学校",
      "盐田区属公办学校",
      "宝安区红星实验学校、西湾中学、海韵学校等",
      "深圳外国语学校宝安学校、光明学校",
      "深圳中学大鹏学校等",
    ],
    audience: "公告写应届与社会人员均可，但本页涉及的英语岗位均要求教学经历",
    scale: "全批248名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": null,
          "degree": null
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年6月15日09:00—6月22日16:00",
          "writtenExam": "笔试：2026年7月4日，深圳",
          "interview": "资格复审：计划2026年8月下旬；面试另行通知"
        },
    },
    treatment: "事业单位编制人员，享受政策规定的相关薪酬待遇",
    schedule: [
      "报名：2026年6月15日09:00—6月22日16:00",
      "笔试：2026年7月4日，深圳",
      "笔试成绩：2026年7月31日",
      "资格复审：计划2026年8月下旬；面试另行通知",
    ],
    requirements: [
      "本页核对的英语岗位均要求2年及以上相应学段教学经历或正在任教",
      "工作经历需提供单位证明、社保记录等材料",
      "教师资格证须与岗位学段和学科匹配",
    ],
    relevance27: "27届在校生不能直接参加。毕业并积累规定教龄后，可把此类市级社招作为第二路径。",
    links: [
      {
        label: "深圳市教育局公告",
        url: "https://szeb.sz.gov.cn/home/xxgk/zthd/jszp/gbxx/content/post_12833188.html",
      },
      {
        label: "官方岗位表",
        url: "https://szeb.sz.gov.cn/attachment/1/1721/1721294/12833188.xls",
      },
    ],
  },
{
    id: "yangshan-2026-06",
    sortDate: "2026-06-12",
    date: "2026·06·12",
    city: "清远",
    area: "阳山县",
    category: "mixed",
    categoryLabel: "毕业生 / 社会人员",
    level: "high",
    levelLabel: "高中",
    state: "待面试",
    title: "第二次公开招聘事业编制高中教师",
    organizations: ["阳山县教育系统高中学校（具体学校未在公告正文列明）"],
    audience: "符合岗位条件的应往届毕业生和社会人员",
    scale: "全批57名事业编制高中教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年6月18日—6月25日",
          "writtenExam": null,
          "interview": "面试：2026年8月6日，无学生试讲"
        },
    },
    treatment: "事业编制；数额未在公告公开",
    schedule: [
      "报名：2026年6月18日—6月25日",
      "资格审核：2026年7月23—24日",
      "面试：2026年8月6日，无学生试讲",
    ],
    requirements: ["英语岗位要求研究生学历、硕士及以上学位", "须具备高级中学英语教师资格证"],
    relevance27: "27届尚未取得岗位要求学历，不能参加本批；可参考毕业后的应往届综合招聘。",
    links: [
      {
        label: "阳山县政府公告",
        url: "http://www.yangshan.gov.cn/xxgk/zfxxgkml/zfbmxxgkml/qt/ryzl/content/post_2156622.html",
      },
      {
        label: "面试通知",
        url: "http://www.yangshan.gov.cn/qyysrsj/gkmlpt/content/2/2171/post_2171054.html",
      },
    ],
  },
{
    id: "zhuhai-social-2026-07",
    sortDate: "2026-07-09",
    date: "2026·07·09",
    city: "珠海",
    area: "市直属学校",
    category: "social",
    categoryLabel: "职称 / 经历路径",
    level: "high",
    levelLabel: "高中",
    state: "面试阶段",
    title: "暑期面向社会招聘所属学校事业编制教师",
    organizations: ["珠海市第一中学平沙校区", "珠海市鸿鹤中学", "珠海市麒麟中学"],
    audience: "符合学历、职称和教学经历条件的社会人员",
    scale: "全批78名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年7月15日09:30—7月21日18:00",
          "writtenExam": null,
          "interview": "高中英语面试：2026年8月1日下午"
        },
    },
    treatment: "事业编制；数额未在公告公开",
    schedule: [
      "报名：2026年7月15日09:30—7月21日18:00",
      "高中英语面试：2026年8月1日下午",
      "后续体检、考察和公示按官方通知推进",
    ],
    requirements: [
      "研究生学历、硕士及以上学位",
      "中学一级及以上职称、高中英语教师资格证",
      "职位表另有年龄及相关经历限制",
    ],
    relevance27: "27届在校生不能参加。毕业并取得相应职称、教龄后，可作为珠海市直属社招路径。",
    links: [
      {
        label: "珠海市人社局公告",
        url: "https://zhrsj.zhuhai.gov.cn/zw/tzgg/gzzk/content/post_3923114.html",
      },
      {
        label: "官方岗位表",
        url: "https://zhrsj.zhuhai.gov.cn/attachment/0/438/438238/3923114.xlsx",
      },
    ],
  },
{
    id: "dayawan-second-2026-07",
    sortDate: "2026-07-13",
    date: "2026·07·13",
    city: "惠州",
    area: "大亚湾开发区",
    category: "social",
    categoryLabel: "职称 / 经历路径",
    level: "both",
    levelLabel: "初中 / 高中",
    state: "报名已截止",
    title: "大亚湾开发区第二批公开招聘公办学校教师",
    organizations: ["大亚湾开发区公办高中、初中（具体学校由区教育部门统筹）"],
    audience: "具有相应职称、任教经历或名优教师条件的社会人员",
    scale: "全批143名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语","高中英语"],
      },
      education: {
        requirement: null,
        degree: null,
      },
      major: {
        required: false,
        majors: [],
        majorCodes: [],
      },
      qualifications: {
        requiresTEM8: false,
        ieltsScore: null,
        toeflScore: null,
      },
      schedule: {
        onlineRegistration: null,
        writtenExam: null,
        interview: null,
      },
    },
    treatment: "公益一类事业单位编制，执行国家和省、市、区规定的薪酬待遇",
    schedule: [
      "报名：2026年7月15日—7月21日",
      "笔试、资格复审及面试安排以原公告和后续区级通知为准",
    ],
    requirements: [
      "A类名优教师岗位要求中级及以上职称、教学经历和规定荣誉",
      "B类岗位同样要求对应中级职称及教师资格",
      "录用后服从区教育部门和学校分配",
    ],
    relevance27: "27届毕业时通常不具备职称和教龄，不能直接参加；可作为毕业后中长期社招路径。",
    links: [
      {
        label: "全国事业单位招聘网公告",
        url: "https://qgsydw.com/qgsydw/recruit/insrecruit/20260715/211036.html",
      },
      {
        label: "官方岗位表",
        url: "https://qgsydw.com/qgsydw/attachment/files/2026/7/15/ac803e3debdf5c08.xlsx",
      },
    ],
  },
{
    id: "baiyun-social-2026-07",
    sortDate: "2026-07-16",
    date: "2026·07·16",
    city: "广州",
    area: "白云区",
    category: "social",
    categoryLabel: "非2026届 / 有经历",
    level: "high",
    levelLabel: "高中",
    state: "笔试待进行",
    title: "下半年公开招聘中小学事业编制教师",
    organizations: ["广州市白云培英实验学校", "广州市第六十六中学"],
    audience: "本页高中英语岗位面向非2026年毕业生，并要求正在任教",
    scale: "全批84名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["高中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年7月22日09:00—7月28日17:00",
          "writtenExam": "笔试：2026年8月1日，广州",
          "interview": "面试另行通知"
        },
    },
    treatment: "事业编制，工资福利按白云区事业单位有关政策执行",
    schedule: [
      "报名：2026年7月22日09:00—7月28日17:00",
      "报名确认：7月28日18:00—7月29日18:00",
      "笔试：2026年8月1日，广州",
      "面试另行通知",
    ],
    requirements: [
      "研究生、硕士及以上；符合职称条件者可放宽至本科",
      "须正在从事高中英语教学并提供工作、社保或合同证明",
      "高中英语教师资格证、普通话二甲",
    ],
    relevance27: "27届在校生不能参加。毕业后如符合在岗教学与职称条件，可关注同类区级社招。",
    links: [
      {
        label: "白云区教育局公告",
        url: "https://www.by.gov.cn/gzbyjy/gkmlpt/content/10/10905/post_10905065.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.by.gov.cn/gzbyjy/attachment/8/8049/8049572/10905065.xlsx",
      },
    ],
  },
{
    id: "liwan-2026-07",
    sortDate: "2026-07-21",
    date: "2026·07·21",
    city: "广州",
    area: "荔湾区",
    category: "mixed",
    categoryLabel: "2026届 / 社会人员",
    level: "junior",
    levelLabel: "初中",
    state: "报名截止",
    title: "公开招聘事业编制教师",
    organizations: ["广东实验中学荔湾学校", "广州市荔湾区西关广雅实验学校"],
    audience: "初中英语分设2026届毕业生岗位与非2026届岗位",
    scale: "全批177名事业编制教师",
    english: {
      englishMatch: {
        hasPosition: true,
        levels: ["初中英语"],
      },
      education: {
          "requirement": "研究生及以上",
          "degree": "硕士及以上"
        },
      major: {
          "required": true,
          "majors": [
            "英语"
          ],
          "majorCodes": [
            "050201"
          ]
        },
      qualifications: {
          "requiresTEM8": false,
          "ieltsScore": null,
          "toeflScore": null
        },
      schedule: {
          "onlineRegistration": "报名：2026年7月27日09:00—7月31日17:00",
          "writtenExam": "考试确认：2026年8月1日09:00—8月2日17:00",
          "interview": "笔试、面试时间和地点另行通知"
        },
    },
    treatment: "事业单位工作人员，享受政策规定的工资福利待遇",
    schedule: [
      "报名：2026年7月27日09:00—7月31日17:00",
      "考试确认：2026年8月1日09:00—8月2日17:00",
      "笔试、面试时间和地点另行通知",
    ],
    requirements: [
      "2026届岗位要求研究生、硕士及以上",
      "非2026届岗位另有职称、荣誉或教学经历要求",
      "初中英语教师资格证、普通话二甲",
    ],
    relevance27: "27届不能报。本批适合比较同一公告内“应届岗位”和“社招岗位”的资格差异。",
    links: [
      {
        label: "荔湾区教育局公告",
        url: "https://www.lw.gov.cn/zwgkkgzjg/zfxt/qjyj/xxgkml/content/post_10911023.html",
      },
      {
        label: "官方岗位表",
        url: "https://www.lw.gov.cn/attachment/8/8051/8051434/10911023.xlsx",
      },
    ],
  }].sort((a, b) => a.sortDate.localeCompare(b.sortDate));

export const timelineFilters = [
  { id: "all", label: "全部对象" },
  { id: "fresh", label: "应届生专场" },
  { id: "mixed", label: "应届与社会" },
  { id: "social", label: "社会招聘" },
];

export const levelFilters = [
  { id: "all", label: "全部学段" },
  { id: "junior", label: "初中" },
  { id: "high", label: "高中" },
];

export const sourceMethod = {
  verifiedAt: DATA_VERSION,
  statement:
    "当前27届合格清单只接收官方公告中明确写明2027届可报、初中或高中英语岗位且录用后进入事业编制的信息；小学、职校、编外及无法拆分学段的岗位不计入该清单。",
  currentResult:
    "截至2026年7月31日，已核验的珠海、广州、深圳及周边城市入口中，尚未发现符合全部条件的2027届公告。",
  caveat:
    "时间线保留2026届校招、应往届综合招聘、社会招聘和在编选调样本，并单列一个非编待遇参考。它们可能已经结束，也不能自动外推到27届；学校、日期或待遇未公开时保持空白并提供原网页。",
};

export function portalById(id) {
  return officialPortals.find((portal) => portal.id === id);
}

export function planningEvents() {
  return watchMonths.slice(1).map((month) => {
    const [year, numericMonth] = month.id.split("-").map(Number);
    return {
      id: `check-${month.id}`,
      title: `27届教师编制官网检查｜${month.label}`,
      start: new Date(year, numericMonth - 1, 1, 9, 0, 0),
      end: new Date(year, numericMonth - 1, 1, 9, 30, 0),
      description: `${month.action}\n${month.signal}`,
      url: portalById(month.portalIds[0])?.url || officialPortals[0].url,
    };
  });
}
