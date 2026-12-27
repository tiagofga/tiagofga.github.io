import test from "node:test";
import assert from "node:assert/strict";
import { analyticsConfig } from "../src/lib/analytics-config.js";
import { initializeAnalytics } from "../src/lib/analytics-client.js";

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

function fixture({ hostname = host, prior = null, cwaId = cwa, gaId = ga4, blockedStorage = false } = {}) {
  const nodes = {};
  const scripts = [];
  const storage = new Map();
  const key = ["portal-analytics-v1", host, cwaId || "-", gaId || "-"].join(":");
  if (prior) storage.set(key, prior);
  let reloads = 0;
  const node = () => ({
    hidden: true, events: {}, setAttribute(name, value) { this[name] = value; },
    addEventListener(name, callback) { this.events[name] = callback; },
    focus() {}, click() { this.events.click(); },
  });
  const root = { dataset: { host, cwa: cwaId, ga4: gaId }, querySelector(selector) { return nodes[selector] ||= node(); } };
  const win = {
    location: { hostname, reload() { reloads++; } },
    events: {},
    get localStorage() {
      if (blockedStorage) throw new Error("blocked");
      return { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) };
    },
    addEventListener(name, callback) { this.events[name] = callback; },
  };
  const append = script => scripts.push(script);
  const doc = { head: { append }, body: { append }, createElement: node };
  initializeAnalytics(root, win, doc);
  return { root, win, doc, nodes, scripts, storage, key, reloads: () => reloads };
}
test("no third-party tags before consent or on another hostname", () => {
  const f = fixture();
  assert.equal(f.scripts.length, 0);
  assert.equal(f.nodes["[data-consent-panel]"].hidden, false);
  const wrong = fixture({ hostname: "production.example.com", prior: "granted" });
  assert.equal(wrong.scripts.length, 0);
  assert.equal(Object.keys(wrong.nodes).length, 0);
});
test("acceptance loads each configured tag once and disables GA advertising", () => {
  const f = fixture();
  f.nodes["[data-accept]"].click();
  f.nodes["[data-accept]"].click();
  initializeAnalytics(f.root, f.win, f.doc);
  assert.equal(f.scripts.length, 2);
  assert.equal(f.storage.get(f.key), "granted");
  assert.equal(f.scripts[0].src, "https://static.cloudflareinsights.com/beacon.min.js");
  assert.deepEqual(JSON.parse(f.scripts[0]["data-cf-beacon"]), { token: cwa, spa: false });
  assert.equal(f.scripts[1].src, "https://www.googletagmanager.com/gtag/js?id=" + ga4);
  assert.equal(f.win.dataLayer[0][2].analytics_storage, "denied");
  assert.equal(f.win.dataLayer[1][2].analytics_storage, "granted");
  assert.equal(f.win.dataLayer[3][2].allow_google_signals, false);
  assert.equal(f.win.dataLayer[3][2].allow_ad_personalization_signals, false);
});
test("rejection never loads tags; acceptance after rejection works", () => {
  const f = fixture();
  f.nodes["[data-reject]"].click();
  assert.equal(f.scripts.length, 0);
  assert.equal(f.storage.get(f.key), "denied");
  assert.equal(f.reloads(), 0);
  f.nodes["[data-manage-consent]"].click();
  f.nodes["[data-accept]"].click();
  assert.equal(f.scripts.length, 2);
  assert.equal(f.win["ga-disable-" + ga4], undefined);
});
test("saved consent, independent providers, and withdrawal", () => {
  const f = fixture({ prior: "granted", cwaId: "" });
  assert.equal(f.scripts.length, 1);
  f.nodes["[data-reject]"].click();
  assert.equal(f.win["ga-disable-" + ga4], true);
  assert.equal(f.storage.get(f.key), "denied");
  assert.equal(f.reloads(), 1);
  assert.equal(fixture({ prior: "denied" }).scripts.length, 0);
  assert.equal(fixture({ prior: "granted", gaId: "" }).scripts.length, 1);
});
test("storage unavailable does not break navigation or bypass consent", () => {
  const f = fixture({ blockedStorage: true });
  assert.equal(f.scripts.length, 0);
  f.nodes["[data-accept]"].click();
  assert.equal(f.scripts.length, 2);
  f.nodes["[data-reject]"].click();
  assert.equal(f.reloads(), 1);
});
test("withdrawal in another tab reloads a tracked page", () => {
  const f = fixture({ prior: "granted" });
  f.storage.set(f.key, "denied");
  f.win.events.storage({ key: f.key });
  assert.equal(f.reloads(), 1);
});
