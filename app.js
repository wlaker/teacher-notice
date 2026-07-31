import {
  historicalSignals,
  officialPortals,
  portalById,
  sourceMethod,
  watchMonths,
} from "./data.js";

const $ = (selector) => document.querySelector(selector);

function escapeHtml(value) {
  return String(value)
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
        )} ↗</a>`,
    )
    .join("");
}

function renderMonths() {
  $("#month-track").innerHTML = watchMonths
    .map(
      (month, index) => `
        <article class="month-card month-${month.status}">
          <div class="month-index">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <i aria-hidden="true"></i>
          </div>
          <div class="month-head">
            <span>${escapeHtml(month.month)}</span>
            <strong>${escapeHtml(month.label)}</strong>
          </div>
          <span class="month-status status-${month.status}">${escapeHtml(month.statusLabel)}</span>
          <dl>
            <div>
              <dt>官方日期</dt>
              <dd class="${month.officialDate ? "" : "is-blank"}">${
                month.officialDate ? escapeHtml(month.officialDate) : "待发布"
              }</dd>
            </div>
            <div>
              <dt>这个月做什么</dt>
              <dd>${escapeHtml(month.action)}</dd>
            </div>
            <div>
              <dt>依据 / 状态</dt>
              <dd>${escapeHtml(month.signal)}</dd>
            </div>
          </dl>
          <div class="month-links">
            <span>对应网站</span>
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
          <div class="portal-copy">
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

function renderSignals() {
  $("#signal-ledger").innerHTML = historicalSignals
    .map(
      (signal, index) => `
        <article>
          <div class="signal-number">${String(index + 1).padStart(2, "0")}</div>
          <div class="signal-period">
            <span>${escapeHtml(signal.city)}</span>
            <strong>${escapeHtml(signal.period)}</strong>
          </div>
          <div class="signal-body">
            <h3>${escapeHtml(signal.title)}</h3>
            <p>${escapeHtml(signal.evidence)}</p>
            <small>${escapeHtml(signal.relevance)}</small>
          </div>
          <a href="${escapeHtml(signal.url)}" target="_blank" rel="noopener">官方样本 ↗</a>
        </article>
      `,
    )
    .join("");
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
  showToast("已生成月度检查计划；这些不是官方考试日期");
}

renderMonths();
renderPortals();
renderSignals();
renderMethod();
$("#download-plan").addEventListener("click", announcePlanDownload);
