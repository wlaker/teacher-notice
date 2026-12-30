import {
  levelFilters,
  officialPortals,
  portalById,
  priorCycleTimeline,
  sourceMethod,
  timelineFilters,
} from "./data.js";

const $ = (selector) => document.querySelector(selector);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderList(items, emptyLabel = "未公开") {
  if (!items?.length) {
    return `<span class="detail-empty">${escapeHtml(emptyLabel)}</span>`;
  }
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function formatValue(value, emptyLabel = "暂无") {
  if (value == null || value === "" || value === "未公开" || value === "待核验") {
    return `<span class="detail-empty">${escapeHtml(emptyLabel)}</span>`;
  }
  return escapeHtml(value);
}

function summarizeOrganizations(organizations) {
  if (!organizations?.length) return "";
  const visible = organizations.slice(0, 3).map(escapeHtml).join("、");
  const remainder = organizations.length - 3;
  return remainder > 0
    ? `${visible.replace(/等$/, "")} 等${organizations.length}所/组单位`
    : visible;
}

// 解析日期用于排序，提取年月日，失败返回 Infinity 排后面
function parseSortDate(s) {
  if (!s) return Infinity;
  const m = String(s).match(/(\d{4})[^\d]{0,3}(\d{1,2})[^\d]{0,3}(\d{1,2})/);
  if (!m) return Infinity;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
}

// 笔试时间显示：删除括号中的内容，但“待定”类保留括号
function formatWrittenTime(s) {
  if (!s) return '';
  return String(s).replace(/（[^（）]*?）/g, (match) => {
    const inner = match.slice(1, -1);
    if (inner.includes('待定')) return match; // 保留包含待定的括号
    return '';
  }).trim();
}

// 解析报名截止时间，用于判断当前是否可报
function parseRegEnd(regTime) {
  if (!regTime) return null;
  const parts = String(regTime).split(/[–—-]/);
  const endPart = parts[parts.length - 1].trim();
  const m = endPart.match(/(\d{1,2})[.\/](\d{1,2})[^\d]{0,3}(\d{1,2})?/);
  if (!m) return null;
  const yearMatch = String(regTime).match(/(\d{4})/);
  const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();
  const month = Number(m[1]);
  const day = Number(m[2]);
  const hour = m[3] ? Number(m[3]) : 23;
  return new Date(year, month - 1, day, hour, 59, 59);
}

function isCampaignActive(entry) {
  if (entry.state !== "招聘中") return false;
  const end = parseRegEnd(entry.regTime);
  if (!end) return false;
  return end > new Date();
}

const activeFilters = {
  category: "all",
  level: "all",
  city: "all",
  query: "",
};

function matchesLevel(entry, level) {
  return level === "all" || entry.level === level || entry.level === "both";
}

function matchesCity(entry, city) {
  return city === "all" || entry.city === city;
}

function matchesQuery(entry, query) {
  if (!query) return true;
  const searchable = [
    entry.city,
    entry.area,
    entry.title,
    entry.categoryLabel,
    entry.levelLabel,
    entry.english?.englishMatch?.levels?.join(" ") || "",
    entry.english?.major?.majors?.join(" ") || "",
    entry.audience,
    ...entry.organizations,
  ]
    .join(" ")
    .toLocaleLowerCase("zh-CN");
  return searchable.includes(query);
}

function renderFilterButtons() {
  $("#timeline-filters").innerHTML = timelineFilters
    .map(
      (filter, index) => `
        <button type="button" class="chip" data-category-filter="${escapeHtml(filter.id)}" aria-pressed="${index === 0 ? "true" : "false"}">
          ${escapeHtml(filter.label)}
        </button>`,
    )
    .join("");

  $("#level-filters").innerHTML = levelFilters
    .map(
      (filter, index) => `
        <button type="button" class="chip" data-level-filter="${escapeHtml(filter.id)}" aria-pressed="${index === 0 ? "true" : "false"}">
          ${escapeHtml(filter.label)}
        </button>`,
    )
    .join("");
}

function renderTimeline() {
  const entries = priorCycleTimeline
    .filter(
      (entry) =>
        (activeFilters.category === "all" ||
          entry.category === activeFilters.category) &&
        matchesLevel(entry, activeFilters.level) &&
        matchesCity(entry, activeFilters.city) &&
        matchesQuery(entry, activeFilters.query),
    )
    .sort((a, b) => parseSortDate(a.writtenTime) - parseSortDate(b.writtenTime));

  // 固定把「深圳市龙岗区教育局定点（深圳中学坂田学校专场）」放在倒数第三行
  const pinnedLastThirdId = "sz-20261230-深圳市龙岗区教育局定点-深圳中学坂田学校专场";
  const pinnedIndex = entries.findIndex((entry) => entry.id === pinnedLastThirdId);
  if (pinnedIndex !== -1 && entries.length >= 3) {
    const [pinned] = entries.splice(pinnedIndex, 1);
    entries.splice(entries.length - 2, 0, pinned);
  }

  // 按月份分组
  const monthsMap = new Map();
  for (const entry of entries) {
    const parts = entry.date.split("·");
    if (parts.length >= 2) {
      const monthKey = parts.slice(0, 2).join("·");
      if (!monthsMap.has(monthKey)) monthsMap.set(monthKey, []);
      monthsMap.get(monthKey).push(entry);
    }
  }

  const sortedMonths = Array.from(monthsMap.keys()).sort().reverse();

  const tbody = $("#prior-timeline-body");

  if (entries.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="14" class="timeline-empty">
        <strong>没有匹配的节点</strong>
        <p>可缩短关键词，或改为"全部对象 / 全部学段"后再查。</p>
      </td></tr>`;
  } else {
    let html = "";
    for (const [mi, monthKey] of sortedMonths.entries()) {
      const monthEntries = monthsMap.get(monthKey);
      const monthGroupId = `month-group-${mi}`;
      html += `
        <tr class="month-header-row">
          <td colspan="14">
            <div class="month-header" data-month-group="${monthGroupId}" onclick="window.toggleMonth('${monthGroupId}')">
              <span class="month-arrow">▼</span>
              <span class="month-title">${escapeHtml(monthKey)}</span>
              <span class="month-count">${monthEntries.length} 个节点</span>
            </div>
          </td>
        </tr>
      `;
      for (const [ei, entry] of monthEntries.entries()) {
        const rowId = `row-${escapeHtml(entry.id)}`;
        const detailId = `detail-${escapeHtml(entry.id)}`;
        const linksHtml = entry.links
          ?.map((link) => {
            const url = escapeHtml(link.url);
            const label = escapeHtml(link.label);
            return `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
          })
          .join(" ") || "";
        html += `
          <tr class="recruit-row" id="${rowId}" data-detail="${detailId}" data-month-group="${monthGroupId}">
            <td class="cell-school" title="${escapeHtml(entry.organizations?.[0] || "")}">${escapeHtml(entry.organizations?.[0] || "")}</td>
            <td class="cell-count">${formatValue(entry.recruitCount)}</td>
            <td class="cell-engcount">${formatValue(entry.engCount)}</td>
            <td class="cell-reg" title="${escapeHtml(entry.regTime || "")}">${formatValue(entry.regTime)}</td>
            <td class="cell-written" title="${escapeHtml(entry.writtenTime || "")}">${formatWrittenTime(entry.writtenTime)}</td>
            <td class="cell-interviewtime" title="${escapeHtml(entry.interviewTime || "")}">${formatValue(entry.interviewTime)}</td>
            <td class="cell-confirm" title="${escapeHtml(entry.confirmTime || "")}">${formatValue(entry.confirmTime)}</td>
            <td class="cell-content" title="${escapeHtml(entry.writtenContent || "")}">${formatValue(entry.writtenContent)}</td>
            <td class="cell-interview" title="${escapeHtml(entry.interviewForm || "")}">${formatValue(entry.interviewForm)}</td>
            <td class="cell-tem8 ${entry.tem8 ? 'text-red' : ''}">${entry.tem8 ? "要求" : "未明确"}</td>
            <td class="cell-ielts ${entry.ielts ? 'text-red' : ''}">${formatValue(entry.ielts)}</td>
            <td class="cell-undergrad" title="${escapeHtml(entry.undergradEng || "")}">${formatValue(entry.undergradEng)}</td>
            <td class="cell-links">${linksHtml}</td>
            <td class="cell-applied">${entry.applied ? "是" : "否"}</td>
          </tr>
          <tr class="detail-row" id="${detailId}" data-month-group="${monthGroupId}">
            <td colspan="14">
              <div class="detail-panel">
                <div class="detail-grid">
                  <div><strong>招聘对象：</strong> ${formatValue(entry.audience)}</div>
                  <div><strong>学历要求：</strong> ${formatValue(entry.english?.education?.requirement)}</div>
                  <div><strong>专业要求：</strong> ${formatValue(entry.english?.major?.majors?.join("、"))}</div>
                  <div><strong>专业代号：</strong> ${formatValue(entry.english?.major?.majorCodes?.join("、"))}</div>
                  <div><strong>英语专八：</strong> <span class="${entry.tem8 ? 'text-red' : ''}">${entry.tem8 ? "要求" : "未明确要求"}</span></div>
                  <div><strong>雅思/托福：</strong> <span class="${entry.ielts ? 'text-red' : ''}">${[
                    entry.ielts ? `雅思 ${entry.ielts}` : "",
                    entry.english?.qualifications?.toeflScore ? `托福 ${entry.english.qualifications.toeflScore}` : "",
                  ].filter(Boolean).join(" · ") || "暂无"}</span></div>
                  <div><strong>网上报名：</strong> ${formatValue(entry.english?.schedule?.onlineRegistration)}</div>
                  <div><strong>线下考试：</strong> ${formatValue(entry.english?.schedule?.writtenExam)}</div>
                  <div><strong>面试时间：</strong> ${formatValue(entry.english?.schedule?.interview)}</div>
                  <div><strong>待遇：</strong> ${formatValue(entry.treatment)}</div>
                </div>
                <div class="detail-wide">
                  <strong>主要节点：</strong>
                  ${renderList(entry.schedule)}
                </div>
                <div class="detail-wide">
                  <strong>资格提示：</strong>
                  ${renderList(entry.requirements)}
                </div>
                <div class="detail-wide relevance-note">
                  <strong>27届判断：</strong>
                  <p>${escapeHtml(entry.relevance27)}</p>
                </div>
              </div>
            </td>
          </tr>
        `;
      }
    }
    tbody.innerHTML = html;
  }

  const activeCount = priorCycleTimeline.filter(isCampaignActive).length;
  $("#hero-stat-campaigns").textContent = String(activeCount);
  $("#timeline-result-count").textContent = `显示 ${entries.length} / ${priorCycleTimeline.length} 个节点`;
}

// 左侧时间轴：仅标注年月 + 该月招聘数量，宽度窄
function renderRightTimeline() {
  const container = document.getElementById("right-timeline-container");
  if (!container) return;

  const monthsMap = new Map();
  for (const entry of priorCycleTimeline) {
    const parts = entry.date.split("·");
    if (parts.length >= 2) {
      const monthKey = parts.slice(0, 2).join("·");
      if (!monthsMap.has(monthKey)) monthsMap.set(monthKey, []);
      monthsMap.get(monthKey).push(entry);
    }
  }

  const sortedMonths = Array.from(monthsMap.keys()).sort().reverse();

  container.innerHTML = sortedMonths
    .map((monthKey) => {
      const entries = monthsMap.get(monthKey);
      const cities = [...new Set(entries.map((e) => e.city))].join("、");
      const safeMonthKey = monthKey.replace(/'/g, "\\'");
      return `
        <div class="sidebar-item" onclick="window.scrollToMonth('${safeMonthKey}')">
          <div class="sidebar-month">${escapeHtml(monthKey)}</div>
          <div class="sidebar-count">${entries.length} 个岗位 · ${escapeHtml(cities)}</div>
        </div>
      `;
    })
    .join("");
}

// 挂载到 window 供 onclick 调用
window.toggleMonth = function (monthGroupId) {
  const rows = document.querySelectorAll(`tr[data-month-group="${monthGroupId}"]`);
  if (!rows.length) return;
  const hidden = rows[0].style.display === "none";
  rows.forEach((r) => { r.style.display = hidden ? "" : "none"; });
  const header = document.querySelector(`.month-header[data-month-group="${monthGroupId}"]`);
  const arrow = header?.querySelector(".month-arrow");
  if (arrow) arrow.textContent = hidden ? "▼" : "▶";
};

window.toggleDetail = function (detailId) {
  const row = document.getElementById(detailId);
  if (!row) return;
  const hidden = row.style.display === "none";
  row.style.display = hidden ? "" : "none";
};

window.scrollToMonth = function (monthKey) {
  const headers = document.querySelectorAll(".month-header");
  for (const header of headers) {
    if (header.textContent.includes(monthKey)) {
      header.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
  }
};

function renderPortals() {
  $("#portal-grid").innerHTML = officialPortals
    .map(
      (portal, index) => `
        <article class="portal-card">
          <div class="portal-header">
            <span class="portal-city">${escapeHtml(portal.city)}</span>
            <i class="portal-priority priority-${escapeHtml(portal.priority)}">${escapeHtml(portal.priority)}</i>
          </div>
          <h3>${escapeHtml(portal.name)}</h3>
          <p>${escapeHtml(portal.note)}</p>
          <a href="${escapeHtml(portal.url)}" target="_blank" rel="noopener">打开官网 ↗</a>
        </article>`,
    )
    .join("");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setTimelineFilter(filter) {
  const controls = $("#timeline-filters");
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === filter));
  }
  activeFilters.category = filter;
  renderTimeline();
}

function setLevelFilter(filter) {
  const controls = $("#level-filters");
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.levelFilter === filter));
  }
  activeFilters.level = filter;
  renderTimeline();
}

function setCityFilter(city) {
  const controls = $("#city-filters");
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.cityFilter === city));
  }
  activeFilters.city = city;
  renderTimeline();
}

function renderCityFilters() {
  const container = $("#city-filters");
  if (!container) return;

  // 从数据中获取已有城市
  const dataCities = [...new Set(priorCycleTimeline.map((e) => e.city).filter(Boolean))].sort();
  // 指定要显示的城市顺序
  const fixedCities = ["深圳", "广州", "珠海", "中山", "惠州"];
  // 合并：首先显示指定城市，然后追加数据中有的其他城市
  const allCities = [...fixedCities];
  for (const c of dataCities) {
    if (!allCities.includes(c)) allCities.push(c);
  }

  container.innerHTML = [
    `<button type="button" class="chip" data-city-filter="all" aria-pressed="true">全部</button>`,
    ...allCities.map(
      (city) => `
        <button type="button" class="chip" data-city-filter="${escapeHtml(city)}" aria-pressed="false">${escapeHtml(city)}</button>
    `,
    ),
  ].join("");
}

function setupTimelineFilters() {
  $("#timeline-search").addEventListener("input", (event) => {
    activeFilters.query = event.target.value.trim().toLocaleLowerCase("zh-CN");
    renderTimeline();
  });

  $("#timeline-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category-filter]");
    if (!button) return;
    setTimelineFilter(button.dataset.categoryFilter);
  });

  $("#level-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level-filter]");
    if (!button) return;
    setLevelFilter(button.dataset.levelFilter);
  });

  $("#city-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-city-filter]");
    if (!button) return;
    setCityFilter(button.dataset.cityFilter);
  });
}

function setupBottomNavigation() {
  const sections = document.querySelectorAll("[data-nav-section]");
  const links = document.querySelectorAll("[data-nav-link]");

  const setActive = (id) => {
    for (const link of links) {
      const active = link.dataset.navLink === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.08, 0.3] },
  );

  for (const section of sections) observer.observe(section);
}

// 初始化
renderFilterButtons();
renderCityFilters();
renderTimeline();
renderRightTimeline();
renderPortals();
$("#hero-stat-timeline").textContent = String(priorCycleTimeline.length);
$("#hero-stat-portals").textContent = String(officialPortals.length);

// stat 卡片点击跳转
document.querySelectorAll(".stat-clickable").forEach((card) => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => {
    const target = card.dataset.target;
    if (target) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

$("#download-plan").addEventListener("click", () => {
  showToast("已下载个人官网检查日历；其中不包含推测的考试日期");
});
setupTimelineFilters();
setupBottomNavigation();
