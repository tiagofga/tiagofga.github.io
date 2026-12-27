// Shared by consent logic and both privacy pages. Bump on material policy changes.
export const CONSENT_VERSION = 2;
export const CONSENT_DAYS = 180;
export const GA_COOKIE_DAYS = 180;
export const DAY_MS = 24 * 60 * 60 * 1000;
export const POLICY_DATE = "2026-12-26";

export function consentKey(host, cwa, ga4) {
  return ["portal-analytics-v" + CONSENT_VERSION, host, cwa || "-", ga4 || "-"].join(":");
}

export function createConsent(choices, now = Date.now()) {
  return { version: CONSENT_VERSION, savedAt: now, expiresAt: now + CONSENT_DAYS * DAY_MS,
    cwa: choices.cwa === true, ga4: choices.ga4 === true };
}

export function parseConsent(raw, now = Date.now()) {
  try {
    const value = JSON.parse(raw);
    if (!value || value.version !== CONSENT_VERSION ||
      typeof value.cwa !== "boolean" || typeof value.ga4 !== "boolean" ||
      !Number.isSafeInteger(value.savedAt) || value.savedAt > now ||
      value.expiresAt !== value.savedAt + CONSENT_DAYS * DAY_MS ||
      value.expiresAt <= now) return null;
    return value;
  } catch { return null; }
}
