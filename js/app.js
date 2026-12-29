/* js/app.js — Application controller connecting state, filters, CRUD & checkout */
document.addEventListener("DOMContentLoaded", () => {
  const { getMenu, saveMenu, getCart, saveCart, saveInvoice, sanitizeImageUrl } = window.CosyStorage;
  const { calculateTotals, generateInvoiceNumber } = window.CosyBilling;
  const { showToast, renderFilters, renderMenu, renderCart, openModal, closeModal } = window.CosyUI;

  let activeCategory = "All";
  let appliedCoupon = "";

  function getFilteredMenu() {
    const q = document.getElementById("search-input").value.trim().toLowerCase();
    const sort = document.getElementById("sort-select").value;
    const list = getMenu().filter((item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      (!q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || (item.desc || "").toLowerCase().includes(q))
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function render() {
    const menu = getMenu();
    renderFilters(menu, activeCategory, (cat) => { activeCategory = cat; render(); });
    renderMenu(getFilteredMenu(), {
      onAdd(id, qty) {
        const item = getMenu().find((m) => m.id === id);
        if (!item) return;
        const cart = getCart();
        const found = cart.find((c) => c.id === item.id);
        if (found) found.qty += qty;
        else cart.push({ id: item.id, name: item.name, price: item.price, qty });
        saveCart(cart);
        updateCart();
        showToast(`Added ${qty} × ${item.name}`);
      },
      onEdit(id) { openModal(getMenu().find((m) => m.id === id)); },
      onDelete(id) {
        saveMenu(getMenu().filter((m) => m.id !== id));
        render();
        showToast("Item deleted");
      }
    });
    updateCart();
  }

  function updateCart() {
    const cart = getCart();
    const totals = calculateTotals(cart, appliedCoupon);
    renderCart(cart, totals, (idx, act) => {
      const next = getCart();
      if (act === "inc") next[idx].qty += 1;
      if (act === "dec") next[idx].qty -= 1;
      if (act === "rm" || next[idx].qty <= 0) next.splice(idx, 1);
      saveCart(next);
      updateCart();
    });
  }

  document.getElementById("search-input").addEventListener("input", () => render());
  document.getElementById("sort-select").addEventListener("change", () => render());
  document.getElementById("open-add-btn").addEventListener("click", () => openModal());
  document.getElementById("cancel-modal-btn").addEventListener("click", closeModal);

  document.getElementById("apply-coupon-btn").addEventListener("click", () => {
    const code = document.getElementById("coupon-input").value.trim().toUpperCase();
    const totals = calculateTotals(getCart(), code);
    if (totals.discount > 0) {
      appliedCoupon = code;
      showToast(`Coupon ${code} applied!`);
    } else {
      appliedCoupon = "";
      showToast("Coupon invalid or minimum subtotal not met");
    }
    updateCart();
  });

  document.getElementById("item-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const menu = getMenu();
    const id = document.getElementById("edit-id").value || "item-" + Date.now();
    const entry = {
      id,
      name: document.getElementById("item-name").value.trim(),
      price: Number(document.getElementById("item-price").value),
      category: document.getElementById("item-category").value,
      desc: document.getElementById("item-desc").value.trim(),
      tag: document.getElementById("item-tag").value.trim(),
      prep: document.getElementById("item-prep").value.trim() || "10 min",
      kcal: document.getElementById("item-kcal").value.trim(),
      image: sanitizeImageUrl(document.getElementById("item-image").value)
    };
    const idx = menu.findIndex((m) => m.id === id);
    if (idx >= 0) menu[idx] = entry; else menu.push(entry);
    saveMenu(menu);
    closeModal();
    render();
    showToast("Menu updated");
  });

  document.getElementById("pay-now-btn").addEventListener("click", () => {
    const cart = getCart();
    if (!cart.length) { showToast("Add an item first"); return; }
    const totals = calculateTotals(cart, appliedCoupon);
    saveInvoice({
      number: generateInvoiceNumber(),
      createdAt: new Date().toLocaleString("en-IN"),
      items: cart,
      ...totals,
      paymentMethod: "UPI",
      paymentStatus: "Pending"
    });
    window.location.href = "billing.html";
  });

  render();
});