// Replaces the static "latest on GitHub" list with live data.
// If GitHub can't be reached, the list already in index.html stays.
(async () => {
  const list = document.getElementById("live-repos");
  const skip = new Set(["surya182003", "surya182003.github.io"]);
  try {
    const res = await fetch("https://api.github.com/users/surya182003/repos?sort=pushed&per_page=12");
    if (!res.ok) return;
    const repos = (await res.json())
      .filter((r) => !r.fork && !r.archived && !skip.has(r.name.toLowerCase()))
      .slice(0, 4);
    if (!repos.length) return;
    const fmt = new Intl.DateTimeFormat("en-IE", { day: "numeric", month: "short", year: "numeric" });
    list.replaceChildren(...repos.map((r) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      const s = document.createElement("span");
      a.href = r.html_url;
      a.textContent = r.name;
      s.textContent = [r.language, "updated " + fmt.format(new Date(r.pushed_at))].filter(Boolean).join(", ");
      li.append(a, s);
      return li;
    }));
  } catch { /* offline or rate-limited: keep the static list */ }
})();
