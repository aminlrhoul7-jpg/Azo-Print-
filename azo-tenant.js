(function () {
  const id = (new URLSearchParams(location.search).get("kunde") || "demo")
    .toLowerCase().replace(/[^a-z0-9-_]/g, "").slice(0, 40) || "demo";
  const key = (n) => `azo:${id}:${n}`;
  window.AZO_TENANT = {
    id, key,
    url: (p = "index.html") => `${p}?kunde=${encodeURIComponent(id)}`,
    get: (n, fb = null) => { const v = localStorage.getItem(key(n)); return v === null ? fb : JSON.parse(v); },
    set: (n, v) => localStorage.setItem(key(n), JSON.stringify(v)),
    csvName: (p = "audit") => `${p}_${id}_${new Date().toISOString().slice(0, 10)}.csv`
  };
})();