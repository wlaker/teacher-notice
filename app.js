import {
  levelFilters,
  officialPortals,
  portalById,
  priorCycleTimeline,
  sourceMethod,
  timelineFilters,
  watchMonths,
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

function portalLinks(ids) {
  return ids
    .map(portalById)
    .filter(Boolean)
    .map(
      (portal) =>
        `<a href="${escapeHtml(portal.url)}" target="_blank" rel="noopener">${escapeHtml(
          portal.city,
        )}官网 ↗</a>`,
    )
    .join("");
}

function renderMonths() {
  $("#month-track").innerHTML = watchMonths
    .map(
      (month, index) => `
        <article class="month-card month-${escapeHtml(month.status)}">
          <div class="month-index">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <i aria-hidden="true"></i>
          </div>
          <div class="month-title">
            <span>${escapeHtml(month.month)}</span>
            <h3>${escapeHtml(month.label)}</h3>
            <small class="month-status status-${escapeHtml(month.status)}">${escapeHtml(
              month.statusLabel,
            )}</small>
          </div>
          <dl>
            <div>
              <dt>官方日期</dt>
              <dd class="${month.officialDate ? "" : "is-blank"}">${
                month.officialDate ? escapeHtml(month.officialDate) : "待发布"
              }</dd>
            </div>
            <div>
              <dt>个人安排</dt>
              <dd>${escapeHtml(month.action)}</dd>
            </div>
            <div>
              <dt>安排依据</dt>
              <dd>${escapeHtml(month.signal)}</dd>
            </div>
          </dl>
          <div class="month-links">
            <span>查询入口</span>
            ${portalLinks(month.portalIds)}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPortals() {
  $("#portal-grid").innerHTML = officialPortals
    .map(
      (portal, index) => `
        <article class="portal-card">
          <div class="portal-code">${String(index + 1).padStart(2, "0")}</div>
          <div class="portal-content">
            <div class="portal-meta">
              <span>${escapeHtml(portal.city)}</span>
              <i>${escapeHtml(portal.priority)}</i>
            </div>
            <h3>${escapeHtml(portal.name)}</h3>
            <p>${escapeHtml(portal.note)}</p>
            <small>${escapeHtml(portal.result)} · 核验于 ${escapeHtml(portal.checkedAt)}</small>
          </div>
          <a href="${escapeHtml(portal.url)}" target="_blank" rel="noopener">
            打开官网
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      `,
    )
    .join("");
}

function renderFilterButtons() {
  $("#timeline-filters").innerHTML = timelineFilters
    .map(
      (filter, index) => `
        <button
          type="button"
          data-category-filter="${escapeHtml(filter.id)}"
          aria-pressed="${index === 0 ? "true" : "false"}"
        >
          ${escapeHtml(filter.label)}
        </button>
      `,
    )
    .join("");

  $("#level-filters").innerHTML = levelFilters
    .map(
      (filter, index) => `
        <button
          type="button"
          data-level-filter="${escapeHtml(filter.id)}"
          aria-pressed="${index === 0 ? "true" : "false"}"
        >
          ${escapeHtml(filter.label)}
        </button>
      `,
    )
    .join("");
}

function renderList(items, emptyLabel = "未公开") {
  if (!items?.length) {
    return `<span class="detail-empty">${escapeHtml(emptyLabel)}</span>`;
  }
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

const activeTimelineFilters = {
  category: "all",
  level: "all",
  query: "",
};

function matchesLevel(entry, level) {
  return level === "all" || entry.level === level || entry.level === "both";
}

function summarizeOrganizations(organizations) {
  const visible = organizations.slice(0, 3).map(escapeHtml).join("、");
  const remainder = organizations.length - 3;
  return remainder > 0
    ? `${visible.replace(/等$/, "")} 等${organizations.length}所/组单位`
    : visible;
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

function renderTimeline() {
  const entries = priorCycleTimeline.filter(
    (entry) =>
      (activeTimelineFilters.category === "all" ||
        entry.category === activeTimelineFilters.category) &&
      matchesLevel(entry, activeTimelineFilters.level) &&
      matchesQuery(entry, activeTimelineFilters.query),
  );

  $("#prior-timeline").innerHTML = entries.length
    ? entries
        .map(
          (entry, index) => `
        <li class="timeline-item timeline-${escapeHtml(entry.category)} ${
          entry.state.includes("非编制") ? "timeline-non-establishment" : ""
        }">
          <div class="timeline-date">
            <span>${escapeHtml(entry.date)}</span>
            <small>${String(index + 1).padStart(2, "0")}</small>
          </div>
          <div class="timeline-marker" aria-hidden="true"><i></i></div>
          <details class="timeline-card">
            <summary>
              <div class="timeline-card-meta">
                <span>${escapeHtml(entry.city)} · ${escapeHtml(entry.area)}</span>
                <i>${escapeHtml(entry.categoryLabel)}</i>
                <i class="level-chip">${escapeHtml(entry.levelLabel)}</i>
                <i class="state-chip">${escapeHtml(entry.state)}</i>
              </div>
              <h3>${escapeHtml(entry.title)}</h3>
              <p>${summarizeOrganizations(entry.organizations)}</p>
              <span class="detail-action">查看详细信息</span>
            </summary>
            <div class="timeline-detail">
              <dl>
                <div class="detail-wide">
                  <dt>学校 / 招聘单位</dt>
                  <dd>${renderList(entry.organizations)}</dd>
                </div>
                <div>
                  <dt>招聘对象</dt>
                  <dd>${escapeHtml(entry.audience)}</dd>
                </div>
                <div>
                  <dt>招聘规模</dt>
                  <dd class="${entry.scale ? "" : "is-empty"}">${escapeHtml(
                    entry.scale || "未在当前页面整理",
                  )}</dd>
                </div>
                <div>
                  <dt>英语岗位匹配</dt>
                  <dd>
                    ${escapeHtml(
                      entry.english?.englishMatch?.hasPosition
                        ? entry.english.englishMatch.levels?.join("、") ||
                          "未公开"
                        : "待从官方附件核验英语岗位",
                    )}
                  </dd>
                </div>
                <div>
                  <dt>学历要求</dt>
                  <dd>${escapeHtml(
                    entry.english?.education?.requirement || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>专业要求</dt>
                  <dd>${escapeHtml(
                    entry.english?.major?.majors?.join("、") || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>专业代号</dt>
                  <dd>${escapeHtml(
                    entry.english?.major?.majorCodes?.join("、") || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>英语专业八级</dt>
                  <dd>${escapeHtml(
                    entry.english?.qualifications?.requiresTEM8
                      ? "要求"
                      : "未明确要求",
                  )}</dd>
                </div>
                <div>
                  <dt>雅思 / 托福</dt>
                  <dd>${escapeHtml(
                    [
                      entry.english?.qualifications?.ieltsScore
                        ? `雅思 ${entry.english.qualifications.ieltsScore}`
                        : "",
                      entry.english?.qualifications?.toeflScore
                        ? `托福 ${entry.english.qualifications.toeflScore}`
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" · ") || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>网上报名时间</dt>
                  <dd>${escapeHtml(
                    entry.english?.schedule?.onlineRegistration || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>线下考试时间</dt>
                  <dd>${escapeHtml(
                    entry.english?.schedule?.writtenExam || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>面试时间</dt>
                  <dd>${escapeHtml(
                    entry.english?.schedule?.interview || "未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>待遇</dt>
                  <dd class="${entry.treatment ? "" : "is-empty"}">${escapeHtml(
                    entry.treatment || "官方未公开",
                  )}</dd>
                </div>
                <div>
                  <dt>主要节点</dt>
                  <dd>${renderList(entry.schedule)}</dd>
                </div>
                <div>
                  <dt>资格提示</dt>
                  <dd>${renderList(entry.requirements)}</dd>
                </div>
              </dl>
              <div class="relevance-note">
                <strong>27届判断</strong>
                <p>${escapeHtml(entry.relevance27)}</p>
              </div>
              <div class="timeline-links">
                ${entry.links
                  .map(
                    (link) =>
                      `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener">${escapeHtml(
                        link.label,
                      )} ↗</a>`,
                  )
                  .join("")}
              </div>
            </div>
          </details>
        </li>
      `,
        )
        .join("")
    : `<li class="timeline-empty">
        <strong>没有匹配的节点</strong>
        <p>可缩短关键词，或改为“全部对象 / 全部学段”后再查。</p>
      </li>`;

  $("#timeline-result-count").textContent = `显示 ${entries.length} / ${priorCycleTimeline.length} 个节点`;
}

function renderMethod() {
  $("#method-statement").textContent = sourceMethod.statement;
  $("#method-current").textContent = sourceMethod.currentResult;
  $("#method-caveat").textContent = sourceMethod.caveat;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function announcePlanDownload() {
  showToast("已下载个人官网检查日历；其中不包含推测的考试日期");
}

function setTimelineFilter(filter) {
  const controls = $("#timeline-filters");
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.categoryFilter === filter),
    );
  }
  activeTimelineFilters.category = filter;
  renderTimeline();
}

function setLevelFilter(filter) {
  const controls = $("#level-filters");
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.levelFilter === filter));
  }
  activeTimelineFilters.level = filter;
  renderTimeline();
}

function setupTimelineFilters() {
  $("#timeline-search").addEventListener("input", (event) => {
    activeTimelineFilters.query = event.target.value
      .trim()
      .toLocaleLowerCase("zh-CN");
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

renderMonths();
renderPortals();
renderFilterButtons();
renderTimeline();
renderMethod();
$("#timeline-count").textContent = String(priorCycleTimeline.length);
$("#portal-count").textContent = String(officialPortals.length);
$("#download-plan").addEventListener("click", announcePlanDownload);
setupTimelineFilters();
setupBottomNavigation();
