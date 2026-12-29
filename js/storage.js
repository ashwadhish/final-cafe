/* js/storage.js — Safe localStorage CRUD & XSS/URL sanitization helpers */
window.CosyStorage = (function () {
  const { STORAGE_KEYS, SEED_MENU, FALLBACK_IMAGE } = window.CosyData;

  function readJSON(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }
  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function sanitizeImageUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return FALLBACK_IMAGE;
    return /^(https?:\/\/|data:image\/(png|jpeg|jpg|webp|svg\+xml))/i.test(trimmed) ? trimmed : FALLBACK_IMAGE;
  }

  function getMenu() {
    const saved = readJSON(STORAGE_KEYS.menu, null);
    if (!Array.isArray(saved) || saved.length === 0) {
      writeJSON(STORAGE_KEYS.menu, SEED_MENU);
      return SEED_MENU.map((item) => ({ ...item }));
    }
    return saved;
  }
  function saveMenu(menu) { writeJSON(STORAGE_KEYS.menu, menu); }
  function getCart() { const c = readJSON(STORAGE_KEYS.cart, []); return Array.isArray(c) ? c : []; }
  function saveCart(cart) { writeJSON(STORAGE_KEYS.cart, cart); }
  function getInvoice() { return readJSON(STORAGE_KEYS.invoice, null); }
  function saveInvoice(invoice) { writeJSON(STORAGE_KEYS.invoice, invoice); }

  return { escapeHtml, sanitizeImageUrl, getMenu, saveMenu, getCart, saveCart, getInvoice, saveInvoice };
})();