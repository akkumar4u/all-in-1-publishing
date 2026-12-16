import { checkPage } from "./il_core.js";

function parseContent(html) {
  return new DOMParser().parseFromString(`<div id="content-link-root">${html || ""}</div>`, "text/html").querySelector("#content-link-root");
}
function linkHref(raw, base) {
  const value = String(raw || "").trim();
  if (!value || /^(mailto:|tel:|#|javascript:|data:)/i.test(value)) return "";
  try { return new URL(value, base).href; } catch { return ""; }
}
function hrefKey(href) {
  try { const u = new URL(href); return (u.origin + u.pathname + u.search).replace(/\/$/, "").toLowerCase(); } catch { return String(href).toLowerCase(); }
}
export function unlinkConfirmed404(html, checks, baseUrl) {
  const broken = new Set(checks.filter(x => x.status === 404).map(x => hrefKey(x.href)));
  if (!broken.size) return String(html || "");
  const root = parseContent(html);
  root.querySelectorAll("a[href]").forEach(anchor => {
    const href = linkHref(anchor.getAttribute("href"), baseUrl);
    if (!href || !broken.has(hrefKey(href))) return;
    const parent = anchor.parentNode;
    while (anchor.firstChild) parent.insertBefore(anchor.firstChild, anchor);
    anchor.remove();
  });
  return root.innerHTML;
}
export async function verifyContentLinks(html, siteUrl) {
  const root = parseContent(html);
  let base;
  try { base = new URL(siteUrl); base.pathname = "/"; base.search = ""; base.hash = ""; }
  catch { throw new Error("Enter the website or WordPress Admin URL before checking content links."); }
  const unique = new Map();
  root.querySelectorAll("a[href]").forEach(anchor => {
    const href = linkHref(anchor.getAttribute("href"), base.href);
    if (href && !unique.has(hrefKey(href))) unique.set(hrefKey(href), { href, label: (anchor.textContent || "").replace(/\s+/g, " ").trim() || href });
  });
  const targets = [...unique.values()];
  const results = new Array(targets.length);
  let cursor = 0;
  const worker = async () => {
    while (cursor < targets.length) {
      const index = cursor++;
      const target = targets[index];
      try {
        const result = await checkPage(target.href, target.label);
        results[index] = { ...target, status: Number(result.status || 0), exists: !!result.exists, finalUrl: result.finalUrl || "", reason: result.reason || "" };
      } catch (error) {
        results[index] = { ...target, status: 0, exists: false, finalUrl: "", reason: error.message || "Could not verify" };
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(4, targets.length) }, worker));
  return results;
}
function bindReview({ inputId, adminId, statusId, resultsId, eventName }) {
  const input = document.getElementById(inputId), admin = document.getElementById(adminId), status = document.getElementById(statusId), list = document.getElementById(resultsId);
  if (!input || !admin || !status || !list) return;
  let timer = 0, run = 0, suppress = false;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(check, 700); };
  async function check() {
    const current = ++run, html = input.value || "";
    if (!/<a\b[^>]*href\s*=/i.test(html)) { status.textContent = "No content links to check."; status.className = "content-link-status"; list.replaceChildren(); return; }
    const base = (admin.value || "").trim();
    if (!base) { status.textContent = "Add the website or WordPress Admin URL to check content links."; status.className = "content-link-status warn"; list.replaceChildren(); return; }
    status.textContent = "Checking links already in the content…"; status.className = "content-link-status"; list.replaceChildren();
    try {
      const results = await verifyContentLinks(html, base);
      if (current !== run) return;
      const broken = results.filter(x => x.status === 404);
      const uncertain = results.filter(x => !x.exists && x.status !== 404);
      const cleaned = unlinkConfirmed404(html, broken, base);
      if (cleaned !== html) {
        suppress = true;
        input.value = cleaned;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      list.replaceChildren(...broken.map(item => {
        const li = document.createElement("li"); li.className = "content-link-404";
        li.textContent = `${item.label} — HTTP 404 · broken link removed; visible text kept · ${item.href}`;
        return li;
      }));
      if (broken.length) {
        status.textContent = `${broken.length} confirmed 404 link${broken.length === 1 ? "" : "s"} removed from content; link text kept.${uncertain.length ? ` ${uncertain.length} other link${uncertain.length === 1 ? "" : "s"} could not be confirmed.` : ""}`;
        status.className = "content-link-status error";
      } else if (uncertain.length) {
        status.textContent = `No confirmed 404 links.${uncertain.length} link${uncertain.length === 1 ? "" : "s"} could not be confirmed and were left unchanged.`;
        status.className = "content-link-status warn";
      } else {
        status.textContent = `Checked ${results.length} content link${results.length === 1 ? "" : "s"}; none returned 404.`;
        status.className = "content-link-status success";
      }
    } catch (error) {
      if (current !== run) return;
      status.textContent = error.message || "Could not check content links."; status.className = "content-link-status warn";
    }
  }
  input.addEventListener("input", () => { if (suppress) { suppress = false; return; } schedule(); });
  document.addEventListener(eventName, schedule);
  admin.addEventListener("input", schedule);
}
bindReview({ inputId: "comparison-cta-body", adminId: "publishing-admin-url", statusId: "content-link-status", resultsId: "content-link-results", eventName: "di:imported" });
bindReview({ inputId: "blog-content-html", adminId: "blog-admin-url", statusId: "blog-content-link-status", resultsId: "blog-content-link-results", eventName: "di:blog-imported" });