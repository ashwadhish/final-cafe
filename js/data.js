/* js/data.js — Frozen storage keys, fallback SVG & detailed café seed menu */
window.CosyData = {
  STORAGE_KEYS: {
    menu: "cosy_learner_menu_v1",
    cart: "cosy_learner_cart_v1",
    invoice: "cosy_learner_invoice_v1",
    theme: "cosy_learner_theme_v1"
  },
  COUPONS: {
    COSY10: { type: "percent", value: 10, label: "10% off subtotal" },
    FRESH50: { type: "flat", value: 50, minSubtotal: 250, label: "₹50 off orders ₹250+" }
  },
  FALLBACK_IMAGE:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <rect width="600" height="400" fill="#f3ece1"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#2c1a0e" font-family="Georgia,serif" font-size="32">COSY LEARNER</text>
        <text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" fill="#6e5849" font-family="sans-serif" font-size="16">Freshly Prepared Café Item</text>
      </svg>`
    ),
  SEED_MENU: [
    {
      id: "item-masala-chai", name: "Masala Chai", price: 45, category: "Beverages",
      tag: "Bestseller", prep: "5 min", kcal: "Est. 95 kcal",
      desc: "Slow-simmered Assam tea with crushed cardamom, ginger, and clove.",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-cold-coffee", name: "Cold Coffee", price: 120, category: "Beverages",
      tag: "Trending", prep: "6 min", kcal: "Est. 180 kcal",
      desc: "Chilled espresso blended creamy with chilled milk and dark cocoa dust.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-veg-sandwich", name: "Veg Sandwich", price: 110, category: "Snacks",
      tag: "Fresh", prep: "10 min", kcal: "Est. 290 kcal",
      desc: "Whole-grain toast layered with crisp cucumber, tomato, mint chutney & greens.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-brownie", name: "Walnut Brownie", price: 95, category: "Desserts",
      tag: "Chef Pick", prep: "4 min", kcal: "Est. 320 kcal",
      desc: "Rich dark-cocoa fudge square topped with roasted walnut crumble.",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-lemon-soda", name: "Fresh Lemon Soda", price: 75, category: "Beverages",
      tag: "Light", prep: "3 min", kcal: "Est. 60 kcal",
      desc: "Sparkling lime refresher with crushed mint and a pinch of black salt.",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-masala-dosa", name: "Kerala Masala Dosa", price: 135, category: "Breakfast",
      tag: "Signature", prep: "12 min", kcal: "Est. 360 kcal",
      desc: "Crisp golden fermented crepe with spiced potato masala, coconut chutney & sambar.",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-avocado-bowl", name: "Avocado Protein Bowl", price: 240, category: "Healthy Bowls",
      tag: "High Protein", prep: "10 min", kcal: "Est. 410 kcal",
      desc: "Roasted chickpeas, sliced avocado, mixed seeds, crisp greens & citrus herb dressing.",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "item-oats-smoothie", name: "Berry Oats Smoothie Bowl", price: 195, category: "Healthy Bowls",
      tag: "No Added Sugar", prep: "7 min", kcal: "Est. 310 kcal",
      desc: "Chilled rolled oats, seasonal berries, banana, chia seeds & toasted almonds.",
      image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80"
    }
  ]
};