const ACCOUNT_FIELDS = [
  "Large HTML page size",
  "Issues with mixed content",
  "Slow page (HTML) load speed",
  "Links lead to HTTP pages for HTTPS site",
  "Duplicate content in h1 and title",
  "Low text to HTML ratio",
  "Nofollow attributes in outgoing internal links",
  "Sitemap.xml not specified in robots.txt",
  "Uncompressed pages",
  "Uncompressed JavaScript and CSS files",
  "Uncached JavaScript and CSS files",
  "Too large JavaScript and CSS total size",
  "Too many JavaScript and CSS files",
  "Unminified JavaScript and CSS files",
  "Nofollow attributes in outgoing external links",
  "No HSTS support",
  "Blocked external resources in robots.txt",
  "Resources formatted as page links",
  "Links with no anchor text",
  "Links with non-descriptive anchor text",
  "External pages or resources with 403 HTTP status code"
];
const byId = id => document.getElementById(id);
const ticketField = byId("semrush-ticket");
const accountField = byId("semrush-account");
const domainField = byId("semrush-domain");
const statusField = byId("semrush-status");
const detailField = byId("semrush-detail");
const runButton = byId("semrush-run");
const findTicketButton = byId("semrush-find-ticket");
let requestedTicket = "";
let loadedTicket = "";

function setStatus(message, type = "") {
  statusField.textContent = message;
  statusField.className = `status ${type}`.trim();
}

function applySalesforceState(state) {
  if (!state || state.ticket?.toUpperCase() !== requestedTicket) return;
  if (state.status === "error") {
    setStatus(state.error || "Salesforce could not fetch this ticket.", "error");
    return;
  }
  if (state.status !== "done") return;
  loadedTicket = state.ticket.toUpperCase();
  accountField.value = state.accountName || "";
  domainField.value = state.website || "";
  detailField.textContent = `Loaded from ticket ${state.ticket}${state.subject ? ` · ${state.subject}` : ""}`;
  const ready = !!(accountField.value && domainField.value);
  runButton.disabled = !ready;
  setStatus(ready ? "Salesforce account and website fetched." : "Salesforce did not return both the account name and website. Check the ticket in Salesforce.", ready ? "success" : "error");
}

function findSalesforceTicket() {
  const ticket = ticketField.value.trim().toUpperCase();
  if (!ticket) {
    setStatus("Enter a Salesforce ticket number first.", "error");
    return;
  }
  requestedTicket = ticket;
  loadedTicket = "";
  accountField.value = "";
  domainField.value = "";
  detailField.textContent = "";
  runButton.disabled = true;
  setStatus(`Searching Salesforce for ${ticket}…`);
  chrome.runtime.sendMessage({ type: "SF_START", ticket }, response => {
    if (chrome.runtime.lastError || !response?.ok) {
      setStatus(chrome.runtime.lastError?.message || response?.error || "Could not start the Salesforce lookup.", "error");
      return;
    }
    setStatus(`Salesforce lookup started for ${ticket}. Waiting for its account and website…`);
  });
}
findTicketButton.addEventListener("click", findSalesforceTicket);
ticketField.addEventListener("keydown", event => { if (event.key === "Enter") findSalesforceTicket(); });
ticketField.addEventListener("input", () => {
  if (ticketField.value.trim().toUpperCase() === requestedTicket) return;
  requestedTicket = "";
  loadedTicket = "";
  accountField.value = "";
  domainField.value = "";
  detailField.textContent = "";
  runButton.disabled = true;
});
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "session" && changes.sfLookupState?.newValue) applySalesforceState(changes.sfLookupState.newValue);
});

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function normalized(value) {
  return String(value || "").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
function getDomain(value) {
  try { return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).hostname.replace(/^www\./i, "").toLowerCase(); }
  catch { return value.toLowerCase().replace(/^www\./i, ""); }
}
async function waitTab(tabId, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const tab = await chrome.tabs.get(tabId).catch(() => null);
    if (!tab) throw new Error("Semrush tab was closed.");
    if (tab.status === "complete") return tab;
    await sleep(300);
  }
  throw new Error("Semrush is taking too long to load.");
}
async function execute(tabId, func, args = []) {
  const [result] = await chrome.scripting.executeScript({ target: { tabId }, func, args });
  return result?.result;
}

async function findProjectInSemrush(tabId, account, domain) {
  const result = await execute(tabId, async (accountName, siteDomain) => {
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const norm = value => String(value || "").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
    const searchSelector = 'input[data-rodeo-check-id="sa-campaigns-list-search-input"], input[data-test-id="search"][placeholder*="Project name or domain" i]';
    let search = null;
    const searchDeadline = Date.now() + 20000;
    while (!search && Date.now() < searchDeadline) {
      search = document.querySelector(searchSelector);
      if (!search) await pause(250);
    }
    if (!search) return { ok: false, error: `Semrush opened “${document.title || "Site Audit"}” but its project search field did not render. Current page: ${location.href}` };
    const setSearch = value => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      setter ? setter.call(search, value) : search.value = value;
      search.dispatchEvent(new Event("input", { bubbles: true }));
      search.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const findCandidates = () => [...document.querySelectorAll('[data-test-id="campaign-name"]')]
      .filter(node => node.getClientRects().length)
      .map(node => ({ node, text: node.textContent.trim(), link: node.closest('a[href*="/siteaudit/campaign/"]') || node.closest("a") }));
    const searches = [...new Set([accountName, siteDomain].map(value => String(value || "").trim()).filter(Boolean))];
    for (const query of searches) {
      setSearch(query);
      let matches = [];
      for (let i = 0; i < 30; i++) {
        await pause(300);
        const candidates = findCandidates();
        const needle = norm(query);
        matches = candidates.filter(item => norm(item.text).includes(needle) || needle.split(" ").filter(Boolean).every(token => norm(item.text).includes(token)));
        if (matches.length) break;
        if (i > 5 && candidates.length === 0 && /no projects|no results|nothing found/i.test(document.body.innerText)) break;
      }
      if (!matches.length) {
        const shown = findCandidates();
        // Semrush filters the table as the search is typed. If it returns one
        // row, use that row; never guess when several unmatched projects remain.
        if (shown.length === 1) matches = shown;
      }
      if (matches.length === 1 && matches[0].link?.href) {
        return { ok: true, href: matches[0].link.href, name: matches[0].text, searched: query };
      }
      if (matches.length > 1) return { ok: false, error: `More than one Semrush project matched “${query}”. Refine the project name in Semrush and try again.` };
    }
    const createButton = document.querySelector('#create-project-button, [data-test-id="add-new-project"]');
    if (createButton) {
      createButton.click();
      await pause(500);
    }
    return { ok: false, notFound: true, createAvailable: !!createButton, error: "No existing Site Audit project matched this Salesforce account or domain. Create the project in Semrush first; this tool stopped before changing or rerunning any audit." };
  }, [account, getDomain(domain)]);
  return result;
}

async function configureAndRerun(tabId, account) {
  return execute(tabId, async (accountName, targetNames) => {
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const waitFor = async (selector, timeout = 15000) => {
      const start = Date.now();
      while (Date.now() - start < timeout) {
        const node = document.querySelector(selector);
        if (node) return node;
        await pause(250);
      }
      return null;
    };
    const openChecks = await waitFor('[data-test-id="exclude-checks-count"], button[aria-label*="excluded" i]');
    if (!openChecks) return { ok: false, error: "The audit opened, but its excluded-checks control was not found." };
    openChecks.click();
    const deadline = Date.now() + 15000;
    while (Date.now() < deadline && !document.querySelector('[data-test-id="issue-checkbox"]')) await pause(250);
    const inputs = [...document.querySelectorAll('[data-test-id="issue-checkbox"]')];
    if (!inputs.length) return { ok: false, error: "Semrush opened the checks panel, but no checkboxes were available." };
    const norm = value => String(value || "").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
    const found = new Map();
    for (const target of targetNames) {
      const wanted = norm(target);
      const label = inputs.map(input => ({ input, label: input.closest("label") }))
        .find(item => item.label && norm(item.label.textContent) === wanted);
      if (label) found.set(target, label.input);
    }
    const missing = targetNames.filter(name => !found.has(name));
    if (missing.length) return { ok: false, error: `Semrush did not show all 21 requested checks (${found.size}/21 matched). Nothing was rerun. Missing: ${missing.join("; ")}` };
    const changed = [];
    for (const [name, input] of found) {
      if (!input.checked) {
        input.click();
        await pause(100);
        if (!input.checked) return { ok: false, error: `Could not apply the exclusion for “${name}”. Nothing was rerun.` };
        changed.push(name);
      }
    }
    // Commit the settings if the current Semrush dialog has an explicit action.
    const dialog = openChecks.closest('[role="dialog"]') || document.querySelector('[role="dialog"]');
    const action = dialog && [...dialog.querySelectorAll("button")].find(button => /^(save|apply|done|save changes|apply changes)$/i.test(button.innerText.trim()) && !button.disabled);
    if (action) {
      action.click();
      await pause(500);
    } else {
      const close = dialog?.querySelector('button[aria-label*="close" i], button[title*="close" i], [data-test-id*="close" i]');
      if (close) close.click();
      else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await pause(300);
    }
    const rerun = await waitFor('#siteaudit-rerun-campaign-button, [data-test-id="rerun-campaign-button"]');
    if (!rerun) return { ok: false, error: "All 21 exclusions are selected, but the Rerun campaign control was not found. No campaign was rerun." };
    rerun.click();
    await pause(500);
    // The supplied control is a dropdown trigger. Select its visible menu item
    // when Semrush presents one, otherwise its trigger is the actual action.
    const menuAction = [...document.querySelectorAll('[role="menu"] button, [role="menuitem"], [role="dialog"] button')]
      .find(button => button.getClientRects().length && /^rerun campaign$/i.test(button.innerText.trim()) && button !== rerun && !button.disabled);
    if (menuAction) {
      menuAction.click();
      await pause(800);
      const confirm = [...document.querySelectorAll('[role="dialog"] button, [role="alertdialog"] button')]
        .find(button => button.getClientRects().length && /^rerun campaign$/i.test(button.innerText.trim()) && !button.disabled);
      if (confirm) confirm.click();
    } else if (rerun.getAttribute("aria-expanded") === "true") {
      return { ok: false, error: "Semrush opened the Rerun campaign menu, but its action was not found. No rerun was confirmed." };
    }
    return { ok: true, changed, account: accountName, message: "Semrush accepted the rerun action. The campaign is now queued or running." };
  }, [account, ACCOUNT_FIELDS]);
}

function waitForTabComplete(tabId, timeout = 30000) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (error, tab) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      chrome.tabs.onUpdated.removeListener(listener);
      error ? reject(error) : resolve(tab);
    };
    const timer = setTimeout(() => finish(new Error("Semrush is taking too long to load.")), timeout);
    const listener = (id, change, tab) => {
      if (id === tabId && change.status === "complete") finish(null, tab);
    };
    chrome.tabs.onUpdated.addListener(listener);
    chrome.tabs.get(tabId).then(tab => tab.status === "complete" && finish(null, tab)).catch(error => finish(error));
  });
}

runButton.addEventListener("click", async () => {
  const account = accountField.value.trim();
  const domain = domainField.value.trim();
  if (!account || !domain || !requestedTicket || loadedTicket !== requestedTicket) {
    setStatus("Fetch this ticket from Salesforce before starting its Site Audit.", "error");
    return;
  }
  runButton.disabled = true;
  detailField.textContent = "";
  try {
    setStatus("Opening Semrush Site Audit…");
    const url = "https://www.semrush.com/siteaudit/?fid=13502396";
    const existing = (await chrome.tabs.query({ url: "https://www.semrush.com/siteaudit/*" }))
      .find(tab => tab.id != null);
    const tab = existing
      ? await chrome.tabs.update(existing.id, { url, active: true })
      : await chrome.tabs.create({ url, active: true });
    await waitForTabComplete(tab.id);
    setStatus("Searching by Salesforce account name and domain…");
    const project = await findProjectInSemrush(tab.id, account, domain);
    if (!project?.ok) {
      setStatus(project?.error || "Could not find the Semrush project.", "error");
      return;
    }
    setStatus(`Opening audit for ${project.name}…`);
    await chrome.tabs.update(tab.id, { url: project.href, active: true });
    await waitForTabComplete(tab.id);
    setStatus("Applying the 21 requested exclusions…");
    const result = await configureAndRerun(tab.id, account);
    if (!result?.ok) {
      setStatus(result?.error || "Semrush could not complete the audit setup.", "error");
      return;
    }
    setStatus("Rerun requested. Semrush has accepted the campaign action.", "success");
    detailField.textContent = `${result.changed.length ? `Selected ${result.changed.length} missing exclusions. ` : "All 21 exclusions were already selected. "}${project.name} · ${domain}`;
  } catch (error) {
    setStatus(error?.message || "Semrush audit failed.", "error");
  } finally {
    runButton.disabled = false;
  }
});
