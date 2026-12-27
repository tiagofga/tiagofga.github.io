// Basic opt-in: no third-party requests until consent, and no tracking on other hosts.
export function initializeAnalytics(root, win = window, doc = document) {
  const { host, cwa, ga4 } = root.dataset;
  if (win.location.hostname !== host || (!cwa && !ga4) || root.dataset.initialized) return;
  root.dataset.initialized = "true";

  const panel = root.querySelector("[data-consent-panel]");
  const manage = root.querySelector("[data-manage-consent]");
  const accept = root.querySelector("[data-accept]");
  const reject = root.querySelector("[data-reject]");
  const key = ["portal-analytics-v1", host, cwa || "-", ga4 || "-"].join(":");
  let loaded = false;
  function readChoice() {
    try { return win.localStorage.getItem(key); } catch { return null; }
  }
  let choice = readChoice();

  function persistChoice(value) {
    choice = value;
    try { win.localStorage.setItem(key, value); } catch { /* session only */ }
  }

  function loadTags() {
    if (loaded || choice !== "granted") return;
    loaded = true;
    if (cwa) {
      const script = doc.createElement("script");
      script.type = "module";
      script.src = "https://static.cloudflareinsights.com/beacon.min.js";
      script.setAttribute("data-cf-beacon", JSON.stringify({ token: cwa, spa: false }));
      doc.body.append(script);
    }
    if (ga4) {
      win.dataLayer = win.dataLayer || [];
      function gtag() { win.dataLayer.push(arguments); }
      win.gtag = gtag;
      gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      gtag("consent", "update", { analytics_storage: "granted" });
      gtag("js", new Date());
      gtag("config", ga4, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = doc.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4);
      doc.head.append(script);
    }
  }

  function stopTracking() {
    if (loaded && ga4) win["ga-disable-" + ga4] = true;
    // A loaded beacon cannot reliably be unloaded. A fresh page excludes both tags.
    if (loaded) win.location.reload();
  }

  function closePanel() {
    panel.hidden = true;
    manage.setAttribute("aria-expanded", "false");
  }
  function openPanel() {
    panel.hidden = false;
    manage.setAttribute("aria-expanded", "true");
  }

  manage.hidden = false;
  if (choice === "granted") loadTags();
  else if (choice !== "denied") openPanel();

  manage.addEventListener("click", () => {
    if (panel.hidden) { openPanel(); accept.focus(); }
    else { closePanel(); }
  });
  accept.addEventListener("click", () => {
    persistChoice("granted");
    loadTags();
    closePanel();
    manage.focus({ preventScroll: true });
  });
  reject.addEventListener("click", () => {
    persistChoice("denied");
    closePanel();
    manage.focus({ preventScroll: true });
    stopTracking();
  });
  win.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      choice = readChoice();
      if (loaded && choice !== "granted") stopTracking();
    }
  });
  win.addEventListener("pageshow", (event) => {
    if (event.persisted && loaded && readChoice() !== "granted") stopTracking();
  });
}
