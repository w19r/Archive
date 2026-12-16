// الوضع الليلي: يتبع إعداد الجهاز تلقائياً حتى يختار الزائر وضعاً بنفسه
(() => {
  const STORAGE_KEY = "archive_theme";
  const META_COLORS = { light: "#FAF6F0", dark: "#16120E" };
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }

  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, animate = false) {
    const root = document.documentElement;
    if (animate) {
      root.classList.add("theme-transition");
      clearTimeout(applyTheme._t);
      applyTheme._t = setTimeout(() => root.classList.remove("theme-transition"), 400);
    }
    root.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", META_COLORS[theme]));
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const label = theme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي";
      btn.setAttribute("aria-label", label);
      btn.title = label;
    }
  }

  function mountToggle() {
    if (document.getElementById("theme-toggle")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "theme-toggle";
    btn.className = "theme-toggle";
    btn.innerHTML = `
      <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
      <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><line x1="12" y1="1.5" x2="12" y2="3.5"></line><line x1="12" y1="20.5" x2="12" y2="22.5"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1.5" y1="12" x2="3.5" y2="12"></line><line x1="20.5" y1="12" x2="22.5" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
    `;
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem(STORAGE_KEY, next); } catch {}
      applyTheme(next, true);
    });
    document.body.appendChild(btn);
    applyTheme(currentTheme());
  }

  media.addEventListener?.("change", (e) => {
    if (!savedTheme()) applyTheme(e.matches ? "dark" : "light", true);
  });

  applyTheme(savedTheme() || (media.matches ? "dark" : "light"));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountToggle);
  else mountToggle();
})();
