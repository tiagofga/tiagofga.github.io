import test from "node:test";
import assert from "node:assert/strict";
import { analyticsConfig } from "../src/lib/analytics-config.js";
import { initializeAnalytics, GA4_MAX_DELAY_MS } from "../src/lib/analytics-client.js";

const host = "test.example.com";
const cwa = "0123456789abcdef0123456789abcdef";
const ga4 = "G-TEST12345";
const valid = { hostname: host, production: true, enableCwa: "true", cwaToken: cwa, enableGa4: "true", ga4Id: ga4 };

test("configuration fails closed by default, in development and on invalid IDs", () => {
  assert.equal(analyticsConfig({}), null);
  assert.equal(analyticsConfig({ ...valid, production: false }), null);
  assert.equal(analyticsConfig({ ...valid, hostname: "https://test.example.com" }), null);
  assert.equal(analyticsConfig({ ...valid, enableCwa: "false", enableGa4: "false" }), null);
  assert.equal(analyticsConfig({ ...valid, cwaToken: "invalid", ga4Id: "UA-123" }), null);
  assert.deepEqual(analyticsConfig(valid), { host, cwa, ga4 });
  assert.deepEqual(analyticsConfig({ ...valid, enableGa4: "false" }), { host, cwa, ga4: "" });
  assert.deepEqual(analyticsConfig({ ...valid, enableCwa: "false" }), { host, cwa: "", ga4 });
});

import { consentKey, createConsent, parseConsent, CONSENT_DAYS, DAY_MS, GA_COOKIE_DAYS } from "../src/lib/privacy-settings.js";

function fixture({ hostname = host, prior = null, cwaId = cwa, gaId = ga4, blockedStorage = false, legacy = false, animation = false, idle = true, initialVisibility = "visible" } = {}) {
  const nodes = {}, scripts = [], storage = new Map(), timers = new Map(), frames = new Map(), idles = new Map();
  let clock = 1000000000000, reloads = 0, nextTimer = 0;
  const key = consentKey(host, cwaId, gaId);
  if (prior) storage.set(key, typeof prior === "string" ? prior : JSON.stringify(createConsent(prior, clock)));
  if (legacy) storage.set(["portal-analytics-v1", host, cwaId || "-", gaId || "-"].join(":"), "granted");
  const node = () => ({
    hidden: true, checked: false, events: {}, setAttribute(name, value) { this[name] = value; },
    addEventListener(name, callback) { this.events[name] = callback; }, focus() {}, click() { this.events.click(); },
  });
  const root = { contains(target) { return Object.values(nodes).includes(target); }, dataset: { host, cwa: cwaId, ga4: gaId }, querySelector(selector) {
    if ((selector === "[data-cwa-choice]" && !cwaId) || (selector === "[data-ga4-choice]" && !gaId)) return null;
    return nodes[selector] ||= node();
  } };
  const win = {
    location: { hostname, reload() { reloads++; } }, events: {},
    get localStorage() {
      if (blockedStorage) throw new Error("blocked");
      return { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) };
    },
    addEventListener(name, callback) { this.events[name] = callback; },
    setTimeout(callback, delay) { const id = ++nextTimer; timers.set(id, { callback, delay }); return id; },
    clearTimeout(id) { timers.delete(id); },
  };
  if (animation) {
    win.requestAnimationFrame = callback => { const id = ++nextTimer; frames.set(id, callback); return id; };
    win.cancelAnimationFrame = id => frames.delete(id);
    if (idle) {
      win.requestIdleCallback = callback => { const id = ++nextTimer; idles.set(id, callback); return id; };
      win.cancelIdleCallback = id => idles.delete(id);
    }
  }
  const append = script => scripts.push(script);
  const doc = { head: { append }, body: { append }, createElement: node, events: {}, visibilityState: initialVisibility,
    addEventListener(name, callback) { this.events[name] = callback; } };
  initializeAnalytics(root, win, doc, () => clock);
  const flush = map => { const entries = [...map]; for (const [id, cb] of entries) { map.delete(id); cb(); } };
  const deadline = () => {
    for (const [id, t] of [...timers]) if (t.delay === GA4_MAX_DELAY_MS) {
      timers.delete(id); t.callback();
    }
  };
  return { root, win, doc, nodes, scripts, storage, key, timers, frames, idles, deadline,
    frame: () => flush(frames), idle: () => flush(idles),
    advance: ms => { clock += ms; },
    now: () => clock, reloads: () => reloads, choice: () => parseConsent(storage.get(key), clock) };
}
const srcs = f => f.scripts.map(s => s.src);
const cwaUrl = "https://static.cloudflareinsights.com/beacon.min.js";
const gaUrl = "https://www.googletagmanager.com/gtag/js?id=" + ga4;

test("consent version, expiry, malformed and future records fail closed", () => {
  const now = 1000000000000;
  const valid = createConsent({ cwa: true, ga4: false }, now);
  assert.equal(valid.expiresAt - now, CONSENT_DAYS * DAY_MS);
  assert.deepEqual(parseConsent(JSON.stringify(valid), now + 1), valid);
  assert.equal(parseConsent(JSON.stringify(valid), valid.expiresAt), null);
  for (const bad of ["granted", "{", JSON.stringify({ ...valid, version: 1 }), JSON.stringify({ ...valid, cwa: "yes" }), JSON.stringify({ ...valid, savedAt: now + 1 }), JSON.stringify({ ...valid, expiresAt: now + 1 })]) assert.equal(parseConsent(bad, now), null);
});

test("no tags before consent; legacy v1 grant not inherited; wrong host", () => {
  const f = fixture({ legacy: true });
  assert.equal(f.scripts.length, 0);
  assert.equal(f.nodes["[data-consent-panel]"].hidden, false);
  const wrong = fixture({ hostname: "production.example.com", prior: { cwa: true, ga4: true } });
  assert.equal(wrong.scripts.length, 0);
  assert.equal(Object.keys(wrong.nodes).length, 0);
});
test("all four granular choices load exactly authorized providers", () => {
  for (const cwaChoice of [false, true]) for (const gaChoice of [false, true]) {
    const f = fixture();
    f.nodes["[data-cwa-choice]"].checked = cwaChoice;
    f.nodes["[data-ga4-choice]"].checked = gaChoice;
    f.nodes["[data-save]"].click();
    f.deadline();
    assert.deepEqual(srcs(f), [...(cwaChoice ? [cwaUrl] : []), ...(gaChoice ? [gaUrl] : [])]);
    assert.equal(f.choice().cwa, cwaChoice);
    assert.equal(f.choice().ga4, gaChoice);
  }
});
test("accept all loads tags once, configures cookie duration and disables advertising", () => {
  const f = fixture();
  f.nodes["[data-accept]"].click();
  f.nodes["[data-accept]"].click();
  initializeAnalytics(f.root, f.win, f.doc);
  f.deadline();
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
  assert.deepEqual(JSON.parse(f.scripts[0]["data-cf-beacon"]), { token: cwa, spa: false });
  assert.equal(f.win.dataLayer[0][2].analytics_storage, "denied");
  assert.equal(f.win.dataLayer[1][2].analytics_storage, "granted");
  const cfg = f.win.dataLayer[3][2];
  assert.equal(cfg.allow_google_signals, false);
  assert.equal(cfg.allow_ad_personalization_signals, false);
  assert.equal(cfg.cookie_expires, GA_COOKIE_DAYS * 86400);
  assert.equal(cfg.cookie_update, false);
  assert.equal(cfg.cookie_domain, "none");
});
test("reject all persists refusal; later acceptance works without reload", () => {
  const f = fixture();
  f.nodes["[data-reject]"].click();
  assert.equal(f.scripts.length, 0);
  assert.equal(f.choice().cwa, false);
  assert.equal(f.choice().ga4, false);
  f.nodes["[data-manage-consent]"].click();
  f.nodes["[data-accept]"].click();
  f.deadline();
  assert.equal(f.scripts.length, 2);
  assert.equal(f.reloads(), 0);
});
test("saved granular choices restore UI; selective withdrawal reloads preserving other provider", () => {
  const f = fixture({ prior: { cwa: true, ga4: true } });
  f.deadline();
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
  f.nodes["[data-manage-consent]"].click();
  assert.equal(f.nodes["[data-cwa-choice]"].checked, true);
  assert.equal(f.nodes["[data-ga4-choice]"].checked, true);
  f.nodes["[data-ga4-choice]"].checked = false;
  f.nodes["[data-save]"].click();
  assert.equal(f.win["ga-disable-" + ga4], true);
  assert.equal(f.choice().ga4, false);
  assert.equal(f.choice().cwa, true);
  assert.equal(f.reloads(), 1);
  assert.deepEqual(srcs(fixture({ prior: { cwa: true, ga4: false } })), [cwaUrl]);
});
test("CWA revocation leaves GA consent; single configured provider remains independent", () => {
  const f = fixture({ prior: { cwa: true, ga4: true } });
  f.nodes["[data-manage-consent]"].click();
  f.nodes["[data-cwa-choice]"].checked = false;
  f.nodes["[data-save]"].click();
  assert.equal(f.choice().ga4, true);
  assert.equal(f.choice().cwa, false);
  assert.equal(f.reloads(), 1);
  const gaOnly = fixture({ prior: { cwa: true, ga4: true }, cwaId: "" });
  gaOnly.deadline();
  assert.deepEqual(srcs(gaOnly), [gaUrl]);
  assert.deepEqual(srcs(fixture({ prior: { cwa: true, ga4: true }, gaId: "" })), [cwaUrl]);
});
test("expired stored consent never loads; active expiry stops tracking", () => {
  const expired = JSON.stringify(createConsent({ cwa: true, ga4: true }, 0));
  assert.equal(fixture({ prior: expired }).scripts.length, 0);
  const f = fixture({ prior: { cwa: true, ga4: true } });
  f.deadline();
  f.advance(CONSENT_DAYS * DAY_MS);
  f.doc.events.visibilitychange();
  assert.equal(f.reloads(), 1);
  assert.equal(f.win["ga-disable-" + ga4], true);
});
test("storage unavailable does not bypass consent", () => {
  const f = fixture({ blockedStorage: true });
  assert.equal(f.scripts.length, 0);
  f.nodes["[data-accept]"].click();
  f.deadline();
  assert.equal(f.scripts.length, 2);
  f.nodes["[data-reject]"].click();
  assert.equal(f.reloads(), 1);
});
test("cross-tab revocation and bfcache restore enforce latest choice", () => {
  const f = fixture({ prior: { cwa: true, ga4: true } });
  f.storage.set(f.key, JSON.stringify(createConsent({ cwa: false, ga4: true }, f.now())));
  f.win.events.storage({ key: f.key });
  assert.equal(f.reloads(), 1);
  const b = fixture({ prior: { cwa: true, ga4: true } });
  b.storage.delete(b.key);
  b.win.events.pageshow({ persisted: true });
  assert.equal(b.reloads(), 1);
});

test("CWA loads immediately; GA4 waits for two frames and idle, then cancels deadline", () => {
  const f = fixture({ prior: { cwa: true, ga4: true }, animation: true });
  assert.deepEqual(srcs(f), [cwaUrl]);
  assert.equal(f.win.dataLayer, undefined);
  f.frame();
  assert.deepEqual(srcs(f), [cwaUrl]);
  f.frame();
  assert.equal(f.idles.size, 1);
  f.idle();
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
  f.deadline();
  assert.equal(f.scripts.length, 2);
});
test("independent deadline loads GA4 even when frames and idle do not fire", () => {
  const f = fixture({ prior: { cwa: true, ga4: true }, animation: true });
  const staleFrame = [...f.frames.values()][0];
  f.deadline();
  staleFrame();
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
  assert.equal(f.frames.size, 0);
  assert.equal(f.idles.size, 0);
});
test("browser without idle callback starts GA4 after second frame", () => {
  const f = fixture({ prior: { cwa: false, ga4: true }, animation: true, idle: false });
  f.frame(); f.frame();
  assert.deepEqual(srcs(f), [gaUrl]);
});
test("pending GA4 revocation cancels all callbacks without reloading CWA", () => {
  const f = fixture({ prior: { cwa: true, ga4: true }, animation: true });
  f.frame(); f.frame();
  const staleIdle = [...f.idles.values()][0];
  const staleTimer = [...f.timers.values()].find(t => t.delay === GA4_MAX_DELAY_MS).callback;
  f.nodes["[data-manage-consent]"].click();
  f.nodes["[data-ga4-choice]"].checked = false;
  f.nodes["[data-save]"].click();
  staleIdle(); staleTimer();
  assert.deepEqual(srcs(f), [cwaUrl]);
  assert.equal(f.win.dataLayer, undefined);
  assert.equal(f.reloads(), 0);
  assert.equal(f.idles.size, 0);
  assert.equal(f.frames.size, 0);
});
test("expiry or changed storage before pending callback cannot load GA4", () => {
  const f = fixture({ prior: { cwa: false, ga4: true }, animation: true });
  f.advance(CONSENT_DAYS * DAY_MS);
  f.deadline();
  assert.deepEqual(srcs(f), []);
  assert.equal(f.nodes["[data-consent-panel]"].hidden, false);
  const b = fixture({ prior: { cwa: false, ga4: true }, animation: true });
  b.storage.set(b.key, JSON.stringify(createConsent({cwa: false, ga4: false}, b.now())));
  b.deadline();
  assert.deepEqual(srcs(b), []);
});
test("cross-tab revocation cancels pending GA4; regrant starts a new schedule", () => {
  const f = fixture({ prior: { cwa: false, ga4: true }, animation: true });
  const staleFrame = [...f.frames.values()][0];
  f.storage.set(f.key, JSON.stringify(createConsent({cwa: false, ga4: false}, f.now())));
  f.win.events.storage({ key: f.key });
  f.storage.set(f.key, JSON.stringify(createConsent({cwa: false, ga4: true}, f.now())));
  f.win.events.storage({ key: f.key });
  staleFrame();
  assert.equal(f.scripts.length, 0);
  f.deadline();
  assert.deepEqual(srcs(f), [gaUrl]);
});
test("early trusted interaction starts GA4, but consent controls and untrusted input do not", () => {
  const f = fixture({ prior: { cwa: true, ga4: true }, animation: true });
  f.doc.events.pointerdown({ isTrusted: false, target: {} });
  f.doc.events.keydown({ isTrusted: true, target: f.nodes["[data-reject]"] });
  assert.deepEqual(srcs(f), [cwaUrl]);
  f.doc.events.pointerdown({ isTrusted: true, target: {} });
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
  f.deadline();
  assert.equal(f.scripts.length, 2);
});
test("short passive navigation cancels GA4; bfcache restore revalidates and reschedules", () => {
  const f = fixture({ prior: { cwa: true, ga4: true }, animation: true });
  const staleTimer = [...f.timers.values()].find(t => t.delay === GA4_MAX_DELAY_MS).callback;
  f.win.events.pagehide({ persisted: true });
  staleTimer();
  assert.deepEqual(srcs(f), [cwaUrl]);
  f.win.events.pageshow({ persisted: true });
  f.deadline();
  assert.deepEqual(srcs(f), [cwaUrl, gaUrl]);
});
test("hidden document cancels pending GA4 and resumes only on visibility", () => {
  const f = fixture({ prior: { cwa: false, ga4: true }, animation: true, initialVisibility: "hidden" });
  f.deadline();
  assert.deepEqual(srcs(f), []);
  f.doc.visibilityState = "visible"; f.doc.events.visibilitychange();
  const stale = [...f.frames.values()][0];
  f.doc.visibilityState = "hidden"; f.doc.events.visibilitychange();
  stale(); f.deadline();
  assert.deepEqual(srcs(f), []);
  f.doc.visibilityState = "visible"; f.doc.events.visibilitychange(); f.deadline();
  assert.deepEqual(srcs(f), [gaUrl]);
});
