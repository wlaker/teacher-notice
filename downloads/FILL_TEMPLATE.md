# 英语岗位数据填充模板

## 使用流程

1. 将下载的官方岗位表（.xls/.xlsx）放入 `downloads/<城市>/<YYYY-MM>/` 目录
2. 运行解析脚本：`node scripts/monitor/parse-attachments.js`
3. 将解析输出的 JSON 数据填入下面的模板中
4. 将填好的条目写入 `data.js` 的 `priorCycleTimeline` 数组
5. 运行 `npm test` 验证，再 `npm run build` 构建

## 单条条目模板（复制多份使用）

```js
{
  id: "gz-youcai-2025-09-english",           // 唯一标识，建议：城市-批次-时间-english
  sortDate: "2025-09-23",                     // 公告发布日期，用于排序
  date: "2025·09·23",                         // 显示日期
  city: "广州",                               // 城市
  area: "市级校园招聘",                        // 区县/批次
  category: "fresh",                          // fresh(校招) | mixed(应届+社) | social(社招)
  categoryLabel: "2026届校招",                // 显示标签
  level: "both",                              // junior(初中) | high(高中) | both(初中+高中)
  levelLabel: "初中 / 高中",                   // 显示学段
  state: "已结束",                            // 已结束 | 进行中 | 待人工审核
  title: "2025年下半年广州市教育系统校园招聘“优才计划”",
  organizations: ["广州市执信中学", "广州市第三中学"], // 学校列表
  audience: "仅限2026年毕业生",                // 招聘对象
  scale: "全批385名编制内教师",                // 总规模
  
  // ========== 英语岗位8个关键字段（从附件解析得到） ==========
  english: {
    englishMatch: {
      hasPosition: true,
      levels: ["初中英语", "高中英语"],        // 匹配到的英语学段
    },
    education: {
      requirement: "研究生及以上",             // 本科及以上 / 研究生及以上
      degree: "硕士及以上",
    },
    major: {
      required: true,
      majors: ["英语", "教育学"],              // 专业要求
      majorCodes: ["050201", "040101"],        // 专业代号
    },
    qualifications: {
      requiresTEM8: false,                     // 是否要求英语专业八级
      ieltsScore: null,                        // 雅思分数，如 7.0
      toeflScore: null,                        // 托福分数，如 100
    },
    schedule: {
      onlineRegistration: "2025-10-11 09:00—10-16 17:00",  // 网上报名时间
      writtenExam: "2025-10-19",               // 线下考试时间
      interview: "2025-10-17—18",              // 面试时间
    },
  },
  // ==========================================

  treatment: "事业单位编制内人员，享受招聘单位相应工资福利待遇",
  relevance27: "27届不能报。可参考该批次的招聘节奏和专业要求。",
  links: [
    {
      label: "广州市教育局公告",
      url: "https://jyj.gz.gov.cn/……",        // 官方公告URL
    },
    {
      label: "官方岗位表",
      url: "https://jyj.gz.gov.cn/……xls",     // 官方附件URL
    },
  ],
},
```

## 关键字段填写说明

| 字段 | 填写规则 | 示例 |
|------|---------|------|
| `englishMatch.levels` | 从附件学段列判断：小学→`小学英语`，初中→`初中英语`，高中→`高中英语`，职高→`职高英语` | `["初中英语", "高中英语"]` |
| `education.requirement` | 从附件学历列：本科→`本科及以上`，研究生→`研究生及以上` | `研究生及以上` |
| `major.majors` | 从附件专业列提取 | `["英语", "英语方向教育学"]` |
| `major.majorCodes` | 对应专业代号：英语→`050201`，教育学→`040101` | `["050201", "040101"]` |
| `qualifications.requiresTEM8` | 附件中是否出现"专业八级""TEM-8" | `true` / `false` |
| `qualifications.ieltsScore` | 附件中的雅思分数要求 | `7.0` 或 `null` |
| `qualifications.toeflScore` | 附件中的托福分数要求 | `100` 或 `null` |
| `schedule.onlineRegistration` | 附件中的网上报名时间 | `2025-10-11 09:00—10-16 17:00` |
| `schedule.writtenExam` | 附件中的笔试/考试时间 | `2025-10-19` |
| `schedule.interview` | 附件中的面试/试讲时间 | `2025-10-17—18` |

## 只保留事业编制岗位

在填入 `data.js` 前，请确认：
- [ ] 公告明确写明"事业编制""编制内""公开招聘"
- [ ] 学科明确为"英语"（非语文、数学等）
- [ ] 已排除小学、职校、编外、合同工、劳务派遣岗位（除非你的观察范围包含这些）

## 验证

填写完成后运行：

```bash
npm test      # 验证数据结构
npm run build # 构建静态站点
npm run serve # 本地预览 http://127.0.0.1:4173
```

## 示例：已填入的一条（广州2025-09优才计划）

```js
{
  id: "gz-youcai-2025-09-english",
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
  organizations: ["广东广雅中学", "广州市执信中学", "……"],
  audience: "仅限2026年毕业生",
  scale: "全批385名编制内教师",
  english: {
    englishMatch: { hasPosition: true, levels: ["初中英语", "高中英语"] },
    education: { requirement: "研究生及以上", degree: "硕士及以上" },
    major: { required: true, majors: ["英语", "教育学"], majorCodes: ["050201", "040101"] },
    qualifications: { requiresTEM8: false, ieltsScore: null, toeflScore: null },
    schedule: { onlineRegistration: "2025-10-11 09:00—10-16 17:00", writtenExam: "2025-10-19", interview: "2025-10-17—18" },
  },
  treatment: "事业单位编制内人员……",
  relevance27: "27届不能报。可把2026年9月下旬作为广州秋招重点检查窗口。",
  links: [
    { label: "广州市教育局公告", url: "https://jyj.gz.gov.cn/……" },
    { label: "官方岗位表", url: "https://jyj.gz.gov.cn/……xls" },
  ],
},
```
