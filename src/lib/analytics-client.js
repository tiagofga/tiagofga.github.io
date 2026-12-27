import { consentKey, createConsent, parseConsent, DAY_MS, GA_COOKIE_DAYS } from "./privacy-settings.js";

// Basic opt-in: no third-party requests without an explicit, current provider choice.
export function initializeAnalytics(root, win = window, doc = document, now = Date.now) {
  const { host, cwa, ga4 } = root.dataset;
  if (win.location.hostname !== host || (!cwa && !ga4) || root.dataset.initialized) return;
  root.dataset.initialized = "true";

  const panel = root.querySelector("[data-consent-panel]");
  const manage = root.querySelector("[data-manage-consent]");
  const accept = root.querySelector("[data-accept]");
  const reject = root.querySelector("[data-reject]");
  const save = root.querySelector("[data-save]");
  const cwaInput = root.querySelector("[data-cwa-choice]");
  const ga4Input = root.querySelector("[data-ga4-choice]");
  const key = consentKey(host, cwa, ga4);
  const loaded = { cwa: false, ga4: false };
  let timer;
  let memoryOnly = false;
  let reloading = false;

  function readChoice() {
    try {
      const raw = win.localStorage.getItem(key);
      return parseConsent(raw, now());
    } catch { return null; }
  }

  let choice = readChoice();

  function persistChoice(preferences) {
    choice = createConsent({ cwa: Boolean(cwa) && preferences.cwa, ga4: Boolean(ga4) && preferences.ga4 }, now());
    try {
      win.localStorage.setItem(key, JSON.stringify(choice));
      memoryOnly = false;
    } catch {
      memoryOnly = true;
      // Best effort: do not leave an old, broader persistent grant behind.
      try { win.localStorage.removeItem(key); } catch { /* storage unavailable */ }
    }
  }

  function loadTags() {
    if (!choice || choice.expiresAt <= now() || reloading) return;
    if (cwa && choice.cwa && !loaded.cwa) {
      loaded.cwa = true;
      const script = doc.createElement("script");
      script.type = "module";
      script.src = "https://static.cloudflareinsights.com/beacon.min.js";
      script.setAttribute("data-cf-beacon", JSON.stringify({ token: cwa, spa: false }));
      doc.body.append(script);
    }
    if (ga4 && choice.ga4 && !loaded.ga4) {
      loaded.ga4 = true;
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
        cookie_expires: GA_COOKIE_DAYS * DAY_MS / 1000,
        cookie_update: false,
        cookie_domain: "none",
        cookie_path: "/",
      });
      const script = doc.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4);
      doc.head.append(script);
    }
  }

  function syncTags() {
    if (reloading) return;
    const current = choice && choice.expiresAt > now() ? choice : null;
    // A loaded beacon cannot reliably be unloaded. Persist narrower choices first.
    if ((loaded.cwa && !current?.cwa) || (loaded.ga4 && !current?.ga4)) {
      if (loaded.ga4 && !current?.ga4) win["ga-disable-" + ga4] = true;
      reloading = true;
      win.location.reload();
      return;
    }
    loadTags();
  }

  function syncInputs() {
    if (cwaInput) cwaInput.checked = choice?.cwa === true;
    if (ga4Input) ga4Input.checked = choice?.ga4 === true;
  }
  function closePanel() {
    panel.hidden = true;
    manage.setAttribute("aria-expanded", "false");
  }
  function openPanel() {
    syncInputs();
    panel.hidden = false;
    manage.setAttribute("aria-expanded", "true");
  }

  function scheduleExpiry() {
    if (timer !== undefined) win.clearTimeout(timer);
    if (!choice || reloading) return;
    timer = win.setTimeout(checkExpiry, Math.max(0, Math.min(DAY_MS, choice.expiresAt - now())));
  }
  function checkExpiry() {
    if (choice && choice.expiresAt <= now()) {
      choice = null;
      syncTags();
      if (!reloading) openPanel();
    }
    scheduleExpiry();
  }
  function refreshFromStorage() {
    if (!memoryOnly) choice = readChoice();
    syncTags();
    if (!reloading) {
      if (!choice) openPanel();
      else if (!panel.hidden) syncInputs();
    }
    scheduleExpiry();
  }
  function apply(preferences) {
    persistChoice(preferences);
    closePanel();
    manage.focus({ preventScroll: true });
    syncTags();
    scheduleExpiry();
  }

  manage.hidden = false;
  if (choice) syncTags();
  else openPanel();
  scheduleExpiry();

  manage.addEventListener("click", () => {
    if (panel.hidden) {
      openPanel();
      (cwaInput || ga4Input || accept).focus();
    } else closePanel();
  });
  accept.addEventListener("click", () => apply({ cwa: true, ga4: true }));
  reject.addEventListener("click", () => apply({ cwa: false, ga4: false }));
  save.addEventListener("click", () => apply({ cwa: cwaInput?.checked === true, ga4: ga4Input?.checked === true }));
  win.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      memoryOnly = false;
      refreshFromStorage();
    }
  });
  win.addEventListener("pageshow", (event) => {
    if (event.persisted) refreshFromStorage();
  });
  doc.addEventListener("visibilitychange", () => {
    if (doc.visibilityState === "visible") checkExpiry();
  });
}
