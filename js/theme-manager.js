/* js/theme-manager.js — Centralized 8-Theme Engine & Live Token Customizer */
window.CosyTheme = (function () {
  const STORAGE_KEY = "cosy_learner_theme_v1";
  const CUSTOM_KEY = "cosy_learner_custom_tokens_v1";
  const THEMES = [
    { id: "elegant-cream", label: "Elegant Cream" },
    { id: "fresh-green", label: "Fresh Green" },
    { id: "coffee-brown", label: "Coffee Brown" },
    { id: "dark-luxury", label: "Dark Luxury" },
    { id: "minimal-white", label: "Minimal White" },
    { id: "premium-gold", label: "Premium Gold" },
    { id: "pastel-modern", label: "Pastel Modern" },
    { id: "midnight-dark", label: "Midnight Dark" }
  ];
  const VALID = new Set(THEMES.map((t) => t.id));

  const read = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  function applyTheme(id) {
    const next = VALID.has(id) ? id : "elegant-cream";
    if (next === "elegant-cream") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", next);
    write(STORAGE_KEY, next);
    document.querySelectorAll("[data-theme-switcher]").forEach((el) => { if (el.value !== next) el.value = next; });
    window.dispatchEvent(new CustomEvent("cosy:themechange", { detail: { theme: next } }));
    return next;
  }

  function init() {
    applyTheme(read(STORAGE_KEY, "elegant-cream"));
    const custom = read(CUSTOM_KEY, {});
    Object.entries(custom).forEach(([k, v]) => { if (k.startsWith("--")) document.documentElement.style.setProperty(k, v); });
    document.addEventListener("change", (e) => {
      const target = e.target.closest("[data-theme-switcher]");
      if (target) applyTheme(target.value);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  return { THEMES, applyTheme, getActiveTheme: () => read(STORAGE_KEY, "elegant-cream") };
})();