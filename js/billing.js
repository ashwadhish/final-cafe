/* js/billing.js — INR formatter, coupons, 5% GST math & invoice numbering */
window.CosyBilling = (function () {
  const { COUPONS } = window.CosyData;

  function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency", currency: "INR", maximumFractionDigits: 2
    }).format(Number(amount) || 0);
  }

  function calculateTotals(items, couponCode = "") {
    const subtotal = items.reduce((sum, i) => sum + Number(i.price) * Number(i.qty), 0);
    const code = String(couponCode || "").trim().toUpperCase();
    const rule = COUPONS[code];
    let discount = 0;

    if (rule && (!rule.minSubtotal || subtotal >= rule.minSubtotal)) {
      discount = rule.type === "percent" ? +(subtotal * (rule.value / 100)).toFixed(2) : Math.min(rule.value, subtotal);
    }

    const taxable = Math.max(0, +(subtotal - discount).toFixed(2));
    const cgst = +(taxable * 0.025).toFixed(2);
    const sgst = +(taxable * 0.025).toFixed(2);
    const tax = +(cgst + sgst).toFixed(2);
    const grandTotal = +(taxable + tax).toFixed(2);

    return { subtotal, couponCode: discount > 0 ? code : "", discount, taxable, cgst, sgst, tax, grandTotal };
  }

  function generateInvoiceNumber() {
    const now = new Date();
    const stamp = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("");
    return `CL-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  return { formatINR, calculateTotals, generateInvoiceNumber };
})();