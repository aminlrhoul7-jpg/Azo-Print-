<script>
(function () {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("kunde") || "demo").toLowerCase().trim();
  const tenantId = raw.replace(/[^a-z0-9-_]/g, "").slice(0, 40) || "demo";

  function tenantKey(name) {
    return `azo:${tenantId}:${name}`;
  }

  window.AZO_TENANT = {
    id: tenantId,
    key: tenantKey,
    url(page = "index.html") {
      return `${page}?kunde=${encodeURIComponent(tenantId)}`;
    },
    get(name, fallback = null) {
      const rawVal = localStorage.getItem(tenantKey(name));
      if (rawVal === null) return fallback;
      try { return JSON.parse(rawVal); } catch { return rawVal; }
    },
    set(name, value) {
      localStorage.setItem(tenantKey(name), JSON.stringify(value));
    },
    remove(name) {
      localStorage.removeItem(tenantKey(name));
    },
    csvName(prefix = "audit") {
      const d = new Date().toISOString().slice(0, 10);
      return `${prefix}_${tenantId}_${d}.csv`;
    }
  };
})();
</script>