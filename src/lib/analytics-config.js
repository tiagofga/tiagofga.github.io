// Only public client identifiers; no server credentials belong here.
export function analyticsConfig({ hostname, enableCwa, cwaToken, enableGa4, ga4Id, production }) {
  const host = hostname?.trim().toLowerCase() ?? "";
  if (!production || !/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(host)) return null;
  const token = cwaToken?.trim() ?? "";
  const id = ga4Id?.trim() ?? "";
  const cwa = enableCwa === "true" && /^[a-f0-9]{32}$/i.test(token) ? token : "";
  const ga4 = enableGa4 === "true" && /^G-[A-Z0-9]+$/.test(id) ? id : "";
  return cwa || ga4 ? { host, cwa, ga4 } : null;
}
