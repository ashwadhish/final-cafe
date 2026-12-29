/* js/ui.js — DOM rendering for filters, menu cards, cart drawer, modal & toast */
window.CosyUI = (function () {
  const { escapeHtml, sanitizeImageUrl } = window.CosyStorage;
  const { formatINR } = window.CosyBilling;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function renderFilters(menu, activeCategory, onSelect) {
    const cats = ["All", ...new Set(menu.map((i) => i.category))];
    const container = document.getElementById("category-filters");
    container.innerHTML = cats.map((c) => `
      <button type="button" class="pill ${c === activeCategory ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
    `).join("");
    container.querySelectorAll(".pill").forEach((btn) => btn.addEventListener("click", () => onSelect(btn.dataset.cat)));
  }

  function renderMenu(items, handlers) {
    const grid = document.getElementById("menu-grid");
    if (!items.length) {
      grid.innerHTML = "<p style='color:var(--muted);'>No café items match your filter.</p>";
      return;
    }
    grid.innerHTML = items.map((item) => `
      <article class="card anim-fade-up">
        <div class="card-img-wrap">
          <img src="${sanitizeImageUrl(item.image)}" alt="${escapeHtml(item.name)}" />
          ${item.tag ? `<span class="card-tag">${escapeHtml(item.tag)}</span>` : ""}
        </div>
        <div class="card-body">
          <div class="meta">${escapeHtml(item.category)}</div>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="card-desc">${escapeHtml(item.desc || "Freshly prepared at Cosy Learner.")}</p>
          <div class="card-info">
            <span>${escapeHtml(item.prep || "10 min")}</span>
            <span>${escapeHtml(item.kcal || "Est. n/a")}</span>
          </div>
          <div class="price">${formatINR(item.price)}</div>
          <div class="card-actions">
            <input class="qty-in" type="number" min="1" value="1" aria-label="Quantity for ${escapeHtml(item.name)}" />
            <button class="btn btn-primary btn-sm add-cart" data-id="${escapeHtml(item.id)}">Add</button>
            <button class="btn btn-sm edit-item" data-id="${escapeHtml(item.id)}">Edit</button>
            <button class="btn btn-sm del-item" data-id="${escapeHtml(item.id)}">Delete</button>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".add-cart").forEach((b) => b.addEventListener("click", () => {
      const qty = Math.max(1, Number(b.parentElement.querySelector(".qty-in").value) || 1);
      handlers.onAdd(b.dataset.id, qty);
    }));
    grid.querySelectorAll(".edit-item").forEach((b) => b.addEventListener("click", () => handlers.onEdit(b.dataset.id)));
    grid.querySelectorAll(".del-item").forEach((b) => b.addEventListener("click", () => handlers.onDelete(b.dataset.id)));
  }

  function renderCart(cart, totals, onQtyChange) {
    const box = document.getElementById("cart-items");
    if (!cart.length) {
      box.innerHTML = "<p style='color:var(--muted);font-size:0.88rem;'>Your cart is empty.</p>";
    } else {
      box.innerHTML = cart.map((c, idx) => `
        <div class="cart-row">
          <div><strong>${escapeHtml(c.name)}</strong><br><small style="color:var(--muted);">${c.qty} × ${formatINR(c.price)}</small></div>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-sm" data-act="dec" data-i="${idx}">-</button>
            <button type="button" class="btn btn-sm" data-act="inc" data-i="${idx}">+</button>
            <button type="button" class="btn btn-sm" data-act="rm" data-i="${idx}">×</button>
          </div>
        </div>
      `).join("");
      box.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => onQtyChange(Number(b.dataset.i), b.dataset.act)));
    }

    document.getElementById("cart-totals").innerHTML = `
      <div><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="discount"><span>Coupon (${escapeHtml(totals.couponCode)})</span><span>-${formatINR(totals.discount)}</span></div>` : ""}
      <div><span>CGST (2.5%)</span><span>${formatINR(totals.cgst)}</span></div>
      <div><span>SGST (2.5%)</span><span>${formatINR(totals.sgst)}</span></div>
      <div class="grand"><span>Grand Total</span><span>${formatINR(totals.grandTotal)}</span></div>
    `;
  }

  function openModal(item = null) {
    document.getElementById("modal-title").textContent = item ? "Edit Menu Item" : "Add Menu Item";
    document.getElementById("edit-id").value = item ? item.id : "";
    document.getElementById("item-name").value = item ? item.name : "";
    document.getElementById("item-price").value = item ? item.price : "";
    document.getElementById("item-category").value = item ? item.category : "Beverages";
    document.getElementById("item-desc").value = item ? (item.desc || "") : "";
    document.getElementById("item-tag").value = item ? (item.tag || "") : "";
    document.getElementById("item-prep").value = item ? (item.prep || "10 min") : "10 min";
    document.getElementById("item-kcal").value = item ? (item.kcal || "") : "";
    document.getElementById("item-image").value = item ? (item.image || "") : "";
    document.getElementById("item-modal").classList.add("open");
  }

  function closeModal() { document.getElementById("item-modal").classList.remove("open"); }

  return { showToast, renderFilters, renderMenu, renderCart, openModal, closeModal };
})();