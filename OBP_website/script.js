const products = [
  {
    id: "dell-inspiron",
    name: "Inspiron 14 Business Laptop",
    category: "Computers & parts",
    brand: "Dell",
    price: 38990,
    was: 42990,
    rating: 4.8,
    reviews: 28,
    stock: 7,
    badge: "A customer favorite",
    image: "photo-1496181133206-80ce9b88a853",
    description: "A capable everyday companion for focused work, thoughtful multitasking, and everything in between.",
    specs: ["14-inch Full HD display", "Intel Core i5 processor", "16 GB memory · 512 GB SSD", "Windows 11 Home"],
    featured: 1,
  },
  {
    id: "epson-ecotank",
    name: "EcoTank L3250 All-in-One",
    category: "Printers & machines",
    brand: "Epson",
    price: 11995,
    was: 13995,
    rating: 4.9,
    reviews: 42,
    stock: 5,
    badge: "Save ₱2,000",
    image: "photo-1612815154858-60aa4c59eaa6",
    description: "A compact, cartridge-free all-in-one designed to keep busy home offices moving.",
    specs: ["Print, scan, and copy", "Wireless Wi-Fi printing", "Refillable ink tank system", "Up to 4,500 black pages"],
    featured: 2,
  },
  {
    id: "hp-laserjet",
    name: "LaserJet Pro 3003dw",
    category: "Printers & machines",
    brand: "HP",
    price: 17450,
    was: 18990,
    rating: 4.7,
    reviews: 16,
    stock: 3,
    badge: "Workday essential",
    image: "photo-1497366754035-f200968a6e72",
    description: "Reliable monochrome printing with quick two-sided output for growing teams.",
    specs: ["Black-and-white laser printer", "Automatic duplex printing", "Wi-Fi and Ethernet", "Up to 33 pages per minute"],
    featured: 3,
  },
  {
    id: "logitech-mx",
    name: "MX Anywhere Wireless Mouse",
    category: "Computers & parts",
    brand: "Logitech",
    price: 3495,
    was: 3995,
    rating: 4.6,
    reviews: 31,
    stock: 12,
    badge: "Small upgrade, big difference",
    image: "photo-1527814050087-3793815479db",
    description: "A comfortable, precise wireless mouse made for moving between desks and devices.",
    specs: ["Works on nearly any surface", "Bluetooth and USB receiver", "Up to 70 days per charge", "Connects to three devices"],
    featured: 4,
  },
  {
    id: "acer-aspire",
    name: "Aspire 5 Everyday Laptop",
    category: "Computers & parts",
    brand: "Acer",
    price: 32990,
    was: 35990,
    rating: 4.5,
    reviews: 19,
    stock: 0,
    badge: "Restock soon",
    image: "photo-1498050108023-c5249f4df085",
    description: "A versatile laptop for everyday business tasks, video calls, and planning ahead.",
    specs: ["15.6-inch Full HD display", "Intel Core i5 processor", "8 GB memory · 512 GB SSD", "Windows 11 Home"],
    featured: 5,
  },
  {
    id: "canon-pixma",
    name: "PIXMA G3770 Wireless Printer",
    category: "Printers & machines",
    brand: "Canon",
    price: 10495,
    was: 11995,
    rating: 4.8,
    reviews: 24,
    stock: 6,
    badge: "Save ₱1,500",
    image: "photo-1518770660439-4636190af475",
    description: "An easy-to-use refillable ink printer for sharp documents and vibrant color prints.",
    specs: ["Print, scan, and copy", "Wireless and mobile printing", "High-yield refillable ink", "Borderless photo printing"],
    featured: 6,
  },
  {
    id: "brother-label",
    name: "P-touch Label Maker Bundle",
    category: "Business essentials",
    brand: "Brother",
    price: 2195,
    was: 2495,
    rating: 4.4,
    reviews: 12,
    stock: 9,
    badge: "Desk-side helper",
    image: "photo-1586282391129-76a6df230234",
    description: "Make shelves, files, and storage a little easier to find with crisp, durable labels.",
    specs: ["Portable handheld label maker", "One-touch formatting keys", "Includes starter tape", "Battery powered"],
    featured: 7,
  },
  {
    id: "fullmark-toner",
    name: "Everyday Printer Paper · 5 Reams",
    category: "Business essentials",
    brand: "Fullmark",
    price: 1145,
    was: 1295,
    rating: 4.6,
    reviews: 36,
    stock: 18,
    badge: "Stock-up staple",
    image: "photo-1531346878377-a5be20888e57",
    description: "A dependable everyday paper stock for notes, reports, and the occasional printout.",
    specs: ["Five reams · 2,500 sheets", "A4 · 80 gsm", "Suitable for inkjet and laser", "Bright white finish"],
    featured: 8,
  },
  {
    id: "logitech-keyboard",
    name: "Pebble Keys 2 Compact Keyboard",
    category: "Computers & parts",
    brand: "Logitech",
    price: 2895,
    was: 3295,
    rating: 4.7,
    reviews: 21,
    stock: 8,
    badge: "A tidy desk pick",
    image: "photo-1587829741301-dc798b83add3",
    description: "A quiet, slim keyboard with a considered layout for a calmer desk setup.",
    specs: ["Compact 75% layout", "Bluetooth and Logi Bolt receiver", "Connects to three devices", "Up to 36 months battery life"],
    featured: 9,
  },
  {
    id: "canon-ink",
    name: "Canon GI-71 Ink Bottle Set",
    category: "Business essentials",
    brand: "Canon",
    price: 1890,
    was: 2190,
    rating: 4.5,
    reviews: 14,
    stock: 10,
    badge: "Color, topped up",
    image: "photo-1586075010923-2dd4570fb338",
    description: "A handy replacement ink set to keep compatible refillable Canon printers ready.",
    specs: ["Black, cyan, magenta, and yellow", "Genuine Canon ink", "Easy-fill bottle design", "For selected PIXMA G printers"],
    featured: 10,
  },
];

const STORAGE_KEY = "optimum-shop-demo-v1";
const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});
const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      cart: Array.isArray(stored.cart) ? stored.cart : [],
      wishlist: Array.isArray(stored.wishlist) ? stored.wishlist : [],
      promo: typeof stored.promo === "string" ? stored.promo : "",
      profile: stored.profile && typeof stored.profile === "object" ? stored.profile : null,
      orders: Array.isArray(stored.orders) ? stored.orders : [],
    };
  } catch (error) {
    console.error("Could not read the local demo shop state.", error);
    return { cart: [], wishlist: [], promo: "", profile: null, orders: [] };
  }
}

const state = loadState();
let activeProductId = null;
let detailQuantity = 1;
let checkoutStep = 1;
let checkoutData = {};
let toastTimer;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save the local demo shop state.", error);
    showToast("Your browser could not save this demo session.");
  }
}

function showToast(message) {
  const region = document.querySelector("#toast-region");
  if (!region) return;
  region.innerHTML = `<div class="shop-toast"><span>✳</span>${escapeHtml(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    region.replaceChildren();
  }, 3200);
}

function cartEntry(id) {
  return state.cart.find((item) => item.id === id);
}

function productById(id) {
  return products.find((product) => product.id === id);
}

function totals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = productById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const promo = state.promo === "OPTIMUM10"
    ? Math.round(subtotal * 0.1)
    : state.promo === "WELCOME500" && subtotal >= 5000
      ? 500
      : 0;
  const discountedSubtotal = Math.max(0, subtotal - promo);
  const shipping = checkoutData.delivery === "pickup" || subtotal === 0 || subtotal >= 3000 ? 0 : 150;
  const tax = Math.round(discountedSubtotal * 0.12);
  return { subtotal, promo, discountedSubtotal, shipping, tax, total: discountedSubtotal + shipping + tax };
}

function renderHeaderCounts() {
  const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cart-count").textContent = String(itemCount);
  document.querySelector("#wishlist-count").textContent = String(state.wishlist.length);
  document.querySelector("#drawer-count").textContent = `(${itemCount})`;
  document.querySelector("#wishlist-drawer-count").textContent = `(${state.wishlist.length})`;
  const storeYear = document.querySelector("#store-year");
  if (storeYear) storeYear.textContent = String(new Date().getFullYear());
}

function renderProducts() {
  const query = document.querySelector("#product-search").value.trim().toLowerCase();
  const category = document.querySelector("#category-filter").value;
  const priceMax = Number(document.querySelector("#price-filter").value);
  const sort = document.querySelector("#sort-filter").value;
  document.querySelector("#price-label").textContent = peso.format(priceMax);
  const filtered = products.filter((product) => {
    const matchesQuery = !query || [
      product.name, product.category, product.brand, product.description,
    ].join(" ").toLowerCase().includes(query);
    return matchesQuery && (!category || category === product.category) && product.price <= priceMax;
  });
  const sorters = {
    featured: (a, b) => a.featured - b.featured,
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    newest: (a, b) => b.featured - a.featured,
  };
  filtered.sort(sorters[sort] || sorters.featured);
  document.querySelector("#product-results").textContent =
    `${filtered.length} ${filtered.length === 1 ? "good thing" : "good things"} to make work better`;
  document.querySelector("#active-filter").textContent =
    category || (priceMax < 50000 ? `Up to ${peso.format(priceMax)}` : "");
  const grid = document.querySelector("#product-grid");
  grid.innerHTML = filtered.map((product) => {
    const outOfStock = product.stock === 0;
    const wished = state.wishlist.includes(product.id);
    return `<article class="shop-product-card">
      <button class="shop-product-picture" data-action="details" data-id="${product.id}" aria-label="View ${escapeHtml(product.name)} details">
        <img src="${imageUrl(product.image, 700)}" alt="${escapeHtml(product.name)}" loading="lazy" />
        <span class="shop-product-badge ${outOfStock ? "shop-badge-muted" : ""}">${escapeHtml(product.badge)}</span>
        <span class="shop-stock ${outOfStock ? "shop-stock-out" : ""}"><i></i>${outOfStock ? "Out of stock" : product.stock < 5 ? `Only ${product.stock} left` : "In stock"}</span>
      </button>
      <button class="shop-wishlist-button ${wished ? "is-saved" : ""}" data-action="wishlist" data-id="${product.id}" aria-label="${wished ? "Remove from" : "Add to"} wishlist">${wished ? "♥" : "♡"}</button>
      <div class="shop-product-info"><span class="shop-product-brand">${escapeHtml(product.brand)} <i>·</i> ${escapeHtml(product.category)}</span>
        <button class="shop-product-name" data-action="details" data-id="${product.id}">${escapeHtml(product.name)}</button>
        <div class="shop-rating"><span>★★★★★</span><b>${product.rating.toFixed(1)}</b><small>(${product.reviews})</small></div>
        <div class="shop-product-bottom"><span class="shop-price">${peso.format(product.price)} <del>${peso.format(product.was)}</del></span>
          <button class="shop-add-button" data-action="add" data-id="${product.id}" ${outOfStock ? "disabled" : ""} aria-label="Add ${escapeHtml(product.name)} to bag">${outOfStock ? "↗" : "+"}</button>
        </div>
      </div>
    </article>`;
  }).join("");
  document.querySelector("#product-empty").hidden = filtered.length !== 0;
}

function addToCart(id, quantity = 1) {
  const product = productById(id);
  if (!product || product.stock === 0) {
    showToast("This item is taking a little break while we restock.");
    return;
  }
  const entry = cartEntry(id);
  const newQuantity = (entry?.quantity || 0) + quantity;
  if (newQuantity > product.stock) {
    showToast(`Only ${product.stock} available in this demo.`);
    return;
  }
  if (entry) entry.quantity = newQuantity;
  else state.cart.push({ id, quantity });
  saveState();
  renderHeaderCounts();
  renderCart();
  showToast(`${product.name} added to your bag.`);
}

function toggleWishlist(id) {
  const product = productById(id);
  if (!product) return;
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((savedId) => savedId !== id);
    showToast("Removed from your wishlist.");
  } else {
    state.wishlist.push(id);
    showToast("Saved to your wishlist.");
  }
  saveState();
  renderHeaderCounts();
  renderProducts();
  renderWishlist();
  if (activeProductId === id && document.querySelector("#product-dialog").open) renderProductDetail(id);
}

function renderCart() {
  const content = document.querySelector("#cart-content");
  const footer = document.querySelector("#cart-footer");
  const entries = state.cart.filter((entry) => productById(entry.id));
  if (entries.length === 0) {
    if (state.promo) {
      state.promo = "";
      saveState();
    }
    content.innerHTML = `<div class="shop-drawer-empty"><span>✳</span><h3>Your bag is taking a breather.</h3><p>Find something that makes your workday a little better.</p><a class="shop-primary-button" href="#shop" data-close-drawer>Explore the collection <span>↗</span></a></div>`;
    footer.innerHTML = "";
    return;
  }
  content.innerHTML = entries.map((entry) => {
    const product = productById(entry.id);
    return `<article class="shop-cart-item"><img src="${imageUrl(product.image, 240)}" alt="" />
      <div class="shop-cart-item-info"><span>${escapeHtml(product.brand)}</span><strong>${escapeHtml(product.name)}</strong><small>${peso.format(product.price)}</small>
        <div class="shop-line-actions"><div class="shop-quantity-control"><button data-cart-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">−</button><span>${entry.quantity}</span><button data-cart-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button></div><button class="shop-inline-link" data-cart-action="save" data-id="${product.id}">Save for later</button></div>
      </div><button class="shop-remove-button" data-cart-action="remove" data-id="${product.id}" aria-label="Remove ${escapeHtml(product.name)}">×</button></article>`;
  }).join("");
  const amounts = totals();
  footer.innerHTML = `<form class="shop-promo-form" id="promo-form"><label for="promo-code">A little something extra?</label><div><input id="promo-code" autocomplete="off" placeholder="Enter code" value="${escapeHtml(state.promo)}" /><button type="submit">Apply</button></div><small>${state.promo ? `Applied: ${escapeHtml(state.promo)}` : "Try OPTIMUM10 or WELCOME500"}</small></form>
    <div class="shop-totals"><div><span>Subtotal</span><strong>${peso.format(amounts.subtotal)}</strong></div>${amounts.promo ? `<div class="shop-discount-line"><span>Promo savings</span><strong>−${peso.format(amounts.promo)}</strong></div>` : ""}<div><span>Shipping</span><strong>${amounts.shipping ? peso.format(amounts.shipping) : "Complimentary"}</strong></div><div><span>Estimated tax (12%)</span><strong>${peso.format(amounts.tax)}</strong></div><div class="shop-total-line"><span>Estimated total</span><strong>${peso.format(amounts.total)}</strong></div></div>
    <button class="shop-primary-button shop-checkout-button" id="start-checkout">Continue to checkout <span>→</span></button><p class="shop-demo-note">Demo checkout only — no payment will be collected.</p>`;
  document.querySelector("#promo-form").addEventListener("submit", applyPromo);
  document.querySelector("#start-checkout").addEventListener("click", openCheckout);
}

function applyPromo(event) {
  event.preventDefault();
  const code = document.querySelector("#promo-code").value.trim().toUpperCase();
  const subtotal = totals().subtotal;
  if (code === "OPTIMUM10") {
    state.promo = code;
  } else if (code === "WELCOME500" && subtotal >= 5000) {
    state.promo = code;
  } else {
    showToast(code === "WELCOME500" ? "WELCOME500 is for bags over ₱5,000." : "That code didn't work. Try OPTIMUM10.");
    return;
  }
  saveState();
  renderCart();
  showToast(`${code} is applied. Nice choice.`);
}

function renderWishlist() {
  const content = document.querySelector("#wishlist-content");
  const saved = state.wishlist.map(productById).filter(Boolean);
  if (saved.length === 0) {
    content.innerHTML = `<div class="shop-drawer-empty"><span>♡</span><h3>A little room for a maybe.</h3><p>Tap the heart on anything you love and it will be waiting here.</p><a class="shop-primary-button" href="#shop" data-close-drawer>Find your favorites <span>↗</span></a></div>`;
    return;
  }
  content.innerHTML = saved.map((product) => `<article class="shop-cart-item"><img src="${imageUrl(product.image, 240)}" alt="" /><div class="shop-cart-item-info"><span>${escapeHtml(product.brand)}</span><strong>${escapeHtml(product.name)}</strong><small>${peso.format(product.price)}</small><div class="shop-line-actions"><button class="shop-inline-link" data-wishlist-action="move" data-id="${product.id}" ${product.stock ? "" : "disabled"}>Move to bag</button><button class="shop-inline-link" data-wishlist-action="remove" data-id="${product.id}">Remove</button></div></div></article>`).join("");
}

function openDrawer(id) {
  closePopover();
  document.querySelector("#shop-overlay").hidden = false;
  const drawer = document.querySelector(`#${id}`);
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("shop-lock-scroll");
}

function closeDrawers() {
  document.querySelectorAll(".shop-drawer").forEach((drawer) => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  });
  document.querySelector("#shop-overlay").hidden = true;
  document.body.classList.remove("shop-lock-scroll");
}

function closePopover() {
  const menu = document.querySelector("#notifications-menu");
  menu.hidden = true;
  document.querySelector("#notifications-button").setAttribute("aria-expanded", "false");
}

function openProductDialog(id) {
  activeProductId = id;
  detailQuantity = 1;
  renderProductDetail(id);
  document.querySelector("#product-dialog").showModal();
}

function renderProductDetail(id) {
  const product = productById(id);
  if (!product) return;
  const outOfStock = product.stock === 0;
  const images = [product.image, "photo-1498050108023-c5249f4df085", "photo-1497366754035-f200968a6e72"];
  document.querySelector("#product-detail-content").innerHTML = `<div class="shop-detail-grid">
    <div class="shop-detail-gallery"><img id="detail-main-image" src="${imageUrl(images[0], 1000)}" alt="${escapeHtml(product.name)}" /><div class="shop-detail-thumbs">${images.map((image, index) => `<button data-detail-image="${image}" class="${index === 0 ? "is-active" : ""}" aria-label="Show product image ${index + 1}"><img src="${imageUrl(image, 180)}" alt="" /></button>`).join("")}</div></div>
    <div class="shop-detail-copy"><span class="shop-kicker">${escapeHtml(product.brand)} · ${escapeHtml(product.category)}</span><h2>${escapeHtml(product.name)}</h2>
      <div class="shop-rating shop-detail-rating"><span>★★★★★</span><b>${product.rating.toFixed(1)}</b><a href="#detail-reviews">${product.reviews} thoughtful reviews</a></div>
      <div class="shop-detail-price">${peso.format(product.price)} <del>${peso.format(product.was)}</del><span>${Math.round((1 - product.price / product.was) * 100)}% off</span></div>
      <p class="shop-detail-description">${escapeHtml(product.description)}</p><p class="shop-stock ${outOfStock ? "shop-stock-out" : ""}"><i></i>${outOfStock ? "Out of stock — restock alert available" : product.stock < 5 ? `Only ${product.stock} left in this demo` : "In stock and ready for your workday"}</p>
      <div class="shop-detail-buy"><div class="shop-quantity-control"><button data-detail-quantity="minus" aria-label="Decrease quantity">−</button><span id="detail-quantity">1</span><button data-detail-quantity="plus" aria-label="Increase quantity">+</button></div><button class="shop-primary-button" id="detail-add">${outOfStock ? "Notify me when available" : "Add to bag"} <span>${outOfStock ? "↗" : "+"}</span></button></div>
      <button class="shop-detail-save ${state.wishlist.includes(id) ? "is-saved" : ""}" data-action="wishlist" data-id="${id}">${state.wishlist.includes(id) ? "♥ Saved to your wishlist" : "♡ Save to wishlist"}</button>
      <div class="shop-detail-extras"><details open><summary>A few good details</summary><ul>${product.specs.map((spec) => `<li>${escapeHtml(spec)}</li>`).join("")}</ul></details><details><summary>Delivery &amp; returns</summary><p>Complimentary delivery over ₱3,000. Otherwise, a flat ₱150 demo delivery fee. Your local team can help with product questions.</p></details></div>
      <section id="detail-reviews" class="shop-detail-reviews"><h3>Kind words from customers</h3><p><strong>★★★★★</strong> “Reliable, easy to use, and just what our team needed.”</p><p><strong>★★★★★</strong> “Helpful advice made choosing the right fit so much easier.”</p></section>
    </div></div>`;
  document.querySelector("#detail-add").addEventListener("click", () => {
    if (outOfStock) {
      showToast("We’ll let you know when this item is available again.");
      return;
    }
    addToCart(id, detailQuantity);
    document.querySelector("#product-dialog").close();
    openDrawer("cart-drawer");
  });
}

function openCheckout() {
  if (!state.cart.length) return;
  closeDrawers();
  checkoutStep = 1;
  checkoutData = { delivery: "standard", payment: "card" };
  renderCheckout();
  document.querySelector("#checkout-dialog").showModal();
}

function renderCheckout() {
  const stepTitles = ["Your details", "Delivery & payment", "All set to go"];
  const progress = `<div class="shop-checkout-progress">${stepTitles.map((title, index) => `<div class="${index + 1 <= checkoutStep ? "is-active" : ""}"><span>${index + 1 < checkoutStep ? "✓" : index + 1}</span><small>${title}</small></div>`).join("")}</div>`;
  const amount = totals();
  let stepContent = "";
  if (checkoutStep === 1) {
    const profile = state.profile || {};
    stepContent = `<h2>Where should we send the good stuff?</h2><p class="shop-dialog-lede">A few details for this demo order. Your information stays in this browser.</p><div class="shop-form-grid">
      <label class="shop-span-two">Full name<input name="fullName" required autocomplete="name" value="${escapeHtml(checkoutData.fullName || profile.name || "")}" placeholder="Jamie Santos" /></label>
      <label>Email address<input name="email" type="email" required autocomplete="email" value="${escapeHtml(checkoutData.email || profile.email || "")}" placeholder="you@example.com" /></label>
      <label>Phone number<input name="phone" type="tel" required autocomplete="tel" value="${escapeHtml(checkoutData.phone || "")}" placeholder="+63 9XX XXX XXXX" /></label>
      <label class="shop-span-two">Street address<input name="address" required autocomplete="street-address" value="${escapeHtml(checkoutData.address || "")}" placeholder="House number and street" /></label>
      <label>City<input name="city" required autocomplete="address-level2" value="${escapeHtml(checkoutData.city || "Makati City")}" /></label>
      <label>Postal code<input name="postal" required autocomplete="postal-code" value="${escapeHtml(checkoutData.postal || "")}" placeholder="1200" /></label>
    </div><div class="shop-checkout-disclaimer">Demo only: please use sample details, not real personal or payment information.</div>`;
  } else if (checkoutStep === 2) {
    stepContent = `<h2>Choose how it gets to you.</h2><p class="shop-dialog-lede">Shipping and payment are simulated for this frontend demo.</p>
      <h3 class="shop-choice-heading">Delivery option</h3><div class="shop-choice-list">
        <label class="shop-choice-card"><input type="radio" name="delivery" value="standard" ${checkoutData.delivery !== "pickup" ? "checked" : ""} /><span><b>Home delivery</b><small>Typically 2–4 business days · ${amount.subtotal >= 3000 ? "Complimentary" : "₱150"}</small></span><i>↗</i></label>
        <label class="shop-choice-card"><input type="radio" name="delivery" value="pickup" ${checkoutData.delivery === "pickup" ? "checked" : ""} /><span><b>Pick up in Makati</b><small>1808 Cityland Pasong Tamo Tower · Complimentary</small></span><i>⌖</i></label>
      </div><h3 class="shop-choice-heading">Payment method</h3><div class="shop-payment-options">${[["card", "Credit or debit card", "▰"], ["wallet", "E-wallet", "◉"], ["cod", "Cash on delivery", "₱"]].map(([value, title, icon]) => `<label class="shop-payment-option ${checkoutData.payment === value ? "is-selected" : ""}"><input type="radio" name="payment" value="${value}" ${checkoutData.payment === value ? "checked" : ""} /><span>${icon}</span><b>${title}</b></label>`).join("")}</div>
      ${checkoutData.payment === "card" ? `<div class="shop-form-grid shop-card-fields"><label class="shop-span-two">Cardholder name<input autocomplete="off" name="cardholder" value="${escapeHtml(checkoutData.cardholder || "")}" placeholder="Name on card" /></label><label class="shop-span-two">Card number<input autocomplete="off" inputmode="numeric" name="cardnumber" value="${escapeHtml(checkoutData.cardnumber || "")}" placeholder="4242 4242 4242 4242" /></label><label>Expiry<input autocomplete="off" name="expiry" placeholder="MM / YY" value="${escapeHtml(checkoutData.expiry || "")}" /></label><label>Security code<input autocomplete="off" inputmode="numeric" name="cvv" placeholder="123" value="${escapeHtml(checkoutData.cvv || "")}" /></label></div>` : checkoutData.payment === "wallet" ? `<label class="shop-wallet-choice">Choose e-wallet<select name="wallet"><option>GCash</option><option>Maya</option></select></label>` : `<p class="shop-cod-note">Payment would be collected upon delivery in a real checkout. No payment is taken here.</p>`}
      <div class="shop-checkout-disclaimer">Mock payment only. Never enter real card details in this demo.</div>`;
  } else {
    const lines = state.cart.map((entry) => {
      const product = productById(entry.id);
      return `<div><span>${escapeHtml(product.name)} <b>× ${entry.quantity}</b></span><strong>${peso.format(product.price * entry.quantity)}</strong></div>`;
    }).join("");
    stepContent = `<h2>One last look.</h2><p class="shop-dialog-lede">Review the details for your simulated order.</p>
      <div class="shop-review-block"><span>Deliver to</span><strong>${escapeHtml(checkoutData.fullName)}</strong><p>${escapeHtml(checkoutData.address)}, ${escapeHtml(checkoutData.city)} ${escapeHtml(checkoutData.postal)}<br />${escapeHtml(checkoutData.email)} · ${escapeHtml(checkoutData.phone)}</p><button data-edit-step="1">Edit details</button></div>
      <div class="shop-review-block"><span>${checkoutData.delivery === "pickup" ? "Pickup" : "Delivery"} · ${checkoutData.payment === "card" ? "Credit/debit card (mock)" : checkoutData.payment === "wallet" ? `${escapeHtml(checkoutData.wallet || "E-wallet")} (mock)` : "Cash on delivery (mock)"}</span><button data-edit-step="2">Edit options</button></div>
      <div class="shop-review-lines">${lines}</div><div class="shop-checkout-total"><span>Estimated total incl. tax</span><strong>${peso.format(amount.total)}</strong></div><div class="shop-checkout-disclaimer">Placing this order only saves a sample order in your browser. No payment or delivery will be initiated.</div>`;
  }
  document.querySelector("#checkout-content").innerHTML = `<div class="shop-dialog-inner"><span class="shop-kicker">A FEW EASY STEPS</span>${progress}<form id="checkout-form" novalidate>${stepContent}<div class="shop-checkout-actions">${checkoutStep > 1 ? `<button type="button" class="shop-outline-button" id="checkout-back">← Back</button>` : `<button type="button" class="shop-outline-button" data-close-dialog>Keep shopping</button>`}<button type="submit" class="shop-primary-button">${checkoutStep === 3 ? "Place demo order" : "Continue"} <span>→</span></button></div></form></div>`;
  document.querySelector("#checkout-form").addEventListener("submit", handleCheckoutStep);
  document.querySelector("#checkout-back")?.addEventListener("click", () => {
    collectCheckoutFields();
    checkoutStep -= 1;
    renderCheckout();
  });
  document.querySelectorAll("[data-edit-step]").forEach((button) => button.addEventListener("click", () => {
    collectCheckoutFields();
    checkoutStep = Number(button.dataset.editStep);
    renderCheckout();
  }));
  document.querySelectorAll('input[name="payment"]').forEach((input) => input.addEventListener("change", () => {
    collectCheckoutFields();
    document.querySelectorAll(".shop-payment-option").forEach((option) => option.classList.toggle("is-selected", option.querySelector("input").checked));
    renderCheckout();
  }));
  document.querySelectorAll('input[name="delivery"]').forEach((input) => input.addEventListener("change", () => {
    collectCheckoutFields();
    renderCheckout();
  }));
}

function collectCheckoutFields() {
  document.querySelectorAll("#checkout-form input, #checkout-form select").forEach((input) => {
    if (input.name === "delivery" || input.name === "payment") {
      if (input.checked) checkoutData[input.name] = input.value;
    } else {
      checkoutData[input.name] = input.value;
    }
  });
}

function handleCheckoutStep(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (checkoutStep === 1) {
    if (!form.reportValidity()) return;
    collectCheckoutFields();
    checkoutData.delivery = "standard";
    checkoutData.payment = "card";
    checkoutStep = 2;
    renderCheckout();
    return;
  }
  if (checkoutStep === 2) {
    collectCheckoutFields();
    if (checkoutData.payment === "card") {
      const requiredCardFields = ["cardholder", "cardnumber", "expiry", "cvv"];
      const incomplete = requiredCardFields.some((name) => !checkoutData[name]?.trim());
      if (incomplete) {
        showToast("Add sample card details to continue, or choose another demo method.");
        return;
      }
    }
    checkoutStep = 3;
    renderCheckout();
    return;
  }
  placeDemoOrder();
}

function placeDemoOrder() {
  const amount = totals();
  const order = {
    id: `OBP-${String(Date.now()).slice(-6)}`,
    date: new Date().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" }),
    items: state.cart.map(({ id, quantity }) => ({ id, quantity })),
    total: amount.total,
    name: checkoutData.fullName,
    email: checkoutData.email,
    address: `${checkoutData.address}, ${checkoutData.city} ${checkoutData.postal}`,
    status: "On its way",
  };
  state.orders.unshift(order);
  if (!state.profile) state.profile = { name: checkoutData.fullName, email: checkoutData.email };
  state.cart = [];
  state.promo = "";
  saveState();
  renderHeaderCounts();
  renderCart();
  document.querySelector("#checkout-dialog").close();
  showToast(`Demo order ${order.id} is ready. No payment was taken.`);
  renderAccount();
  setTimeout(() => openAccount(), 400);
}

function openAccount() {
  renderAccount();
  document.querySelector("#account-dialog").showModal();
}

function renderAccount() {
  const container = document.querySelector("#account-content");
  if (!state.profile) {
    container.innerHTML = `
      <div class="shop-dialog-inner shop-account-form">
        <h2>Good to see you.</h2>
        <p class="shop-dialog-lede">Sign in or create an account.</p>
        <div class="shop-account-tabs">
          <button class="is-active" data-account-mode="signin">Sign in</button>
          <button data-account-mode="signup">Create account</button>
        </div>
        <form id="account-form">
          <label class="shop-account-name" hidden>Full name<input name="name" autocomplete="name" placeholder="Jamie Santos" disabled /></label>
          <label class="shop-account-mobile" hidden>Mobile number<input name="mobile" type="tel" autocomplete="tel" inputmode="tel" maxlength="24" title="Enter a mobile number with 7 to 15 digits" placeholder="+63 917 123 4567" disabled /></label>
          <label class="shop-account-country" hidden>Country<input name="country" autocomplete="country-name" placeholder="e.g. Philippines" disabled /></label>
          <label>Email address<input name="email" type="email" required autocomplete="email" placeholder="you@example.com" /></label>
          <label>Password<input name="password" type="password" required minlength="4" autocomplete="current-password" placeholder="At least 4 characters" /></label>
          <label class="shop-account-confirm-password" hidden>Confirm password<input name="confirmPassword" type="password" autocomplete="new-password" placeholder="Re-enter your password" disabled /></label>
          <button class="shop-primary-button" type="submit">Continue <span>→</span></button>
        </form>
      </div>`;
    const signupOnlyFields = container.querySelectorAll(
      ".shop-account-name, .shop-account-mobile, .shop-account-country, .shop-account-confirm-password",
    );
    const mobileInput = container.querySelector("#account-form [name='mobile']");
    const passwordInput = container.querySelector("#account-form [name='password']");
    const confirmPasswordInput = container.querySelector("#account-form [name='confirmPassword']");
    container.querySelectorAll("[data-account-mode]").forEach((button) => button.addEventListener("click", () => {
      container.querySelectorAll("[data-account-mode]").forEach((tab) => tab.classList.toggle("is-active", tab === button));
      const isSignup = button.dataset.accountMode === "signup";
      signupOnlyFields.forEach((field) => {
        field.hidden = !isSignup;
        const input = field.querySelector("input");
        input.disabled = !isSignup;
        input.required = isSignup;
      });
      if (!isSignup) confirmPasswordInput.setCustomValidity("");
      passwordInput.autocomplete = isSignup ? "new-password" : "current-password";
    }));
    const validatePasswordMatch = () => {
      confirmPasswordInput.setCustomValidity(
        confirmPasswordInput.value && confirmPasswordInput.value !== passwordInput.value
          ? "Passwords do not match."
          : "",
      );
    };
    const validateMobileNumber = () => {
      const digitCount = mobileInput.value.replace(/\D/g, "").length;
      mobileInput.setCustomValidity(
        mobileInput.value && (digitCount < 7 || digitCount > 15)
          ? "Enter a mobile number with 7 to 15 digits."
          : "",
      );
    };
    mobileInput.addEventListener("input", validateMobileNumber);
    passwordInput.addEventListener("input", validatePasswordMatch);
    confirmPasswordInput.addEventListener("input", validatePasswordMatch);
    container.querySelector("#account-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const formData = new FormData(event.currentTarget);
      const fallbackName = String(formData.get("email")).split("@")[0].replace(/[._-]/g, " ");
      state.profile = {
        name: String(formData.get("name") || fallbackName).trim(),
        email: String(formData.get("email")).trim(),
        mobile: String(formData.get("mobile") || "").trim(),
        country: String(formData.get("country") || "").trim(),
      };
      saveState();
      renderAccount();
      showToast(`Welcome in, ${state.profile.name}.`);
    });
    return;
  }
  const orders = state.orders.length ? state.orders.map((order) => {
    const steps = ["Confirmed", "Preparing", "On its way", "Delivered"];
    const currentStep = Math.max(0, steps.indexOf(order.status));
    const itemText = order.items.map((item) => `${escapeHtml(productById(item.id)?.name || "Sample product")} × ${item.quantity}`).join(", ");
    return `<article class="shop-order-card"><div class="shop-order-header"><div><span>ORDER ${escapeHtml(order.id)}</span><strong>${escapeHtml(order.date)}</strong></div><b>${peso.format(order.total)}</b></div><p>${itemText}</p><div class="shop-order-track">${steps.map((step, index) => `<span class="${index <= currentStep ? "is-done" : ""}"><i></i>${step}</span>`).join("")}</div><div class="shop-order-actions"><button data-order-action="invoice" data-id="${escapeHtml(order.id)}">View invoice</button><button data-order-action="return" data-id="${escapeHtml(order.id)}">Request a return</button></div></article>`;
  }).join("") : `<div class="shop-account-empty"><span>✳</span><h3>Nothing on its way yet.</h3><p>Your demo orders will show up here.</p></div>`;
  const contactDetails = [state.profile.mobile, state.profile.country]
    .filter((detail) => typeof detail === "string" && detail.trim())
    .map(escapeHtml)
    .join(" · ");
  container.innerHTML = `<div class="shop-dialog-inner shop-profile"><span class="shop-kicker">YOUR LITTLE CORNER</span><div class="shop-profile-heading"><div><h2>Hello, ${escapeHtml(state.profile.name)}.</h2><p>${escapeHtml(state.profile.email)}${contactDetails ? `<br>${contactDetails}` : ""}</p></div><button id="sign-out-button">Sign out</button></div><div class="shop-profile-section-head"><div><h3>Your orders</h3><p>Order updates are for this demo only.</p></div><span>${state.orders.length} ${state.orders.length === 1 ? "order" : "orders"}</span></div><div class="shop-order-list">${orders}</div></div>`;
  container.querySelector("#sign-out-button").addEventListener("click", () => {
    state.profile = null;
    saveState();
    renderAccount();
    showToast("You’ve signed out of your demo profile.");
  });
  container.querySelectorAll("[data-order-action='invoice']").forEach((button) => button.addEventListener("click", () => showInvoice(button.dataset.id)));
  container.querySelectorAll("[data-order-action='return']").forEach((button) => button.addEventListener("click", () => openReturnRequest(button.dataset.id)));
}

function showInvoice(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) return;
  const rows = order.items.map((item) => {
    const product = productById(item.id);
    const name = escapeHtml(product?.name || "Sample product");
    const amount = peso.format((product?.price || 0) * item.quantity);
    return `<tr><td>${name}</td><td>${item.quantity}</td><td>${amount}</td></tr>`;
  }).join("");
  const invoiceBody = `<span>OPTIMUM BUSINESS PRODUCTS</span><h1>Demo invoice</h1><p>${escapeHtml(order.id)} · ${escapeHtml(order.date)}</p><hr /><p><strong>Bill to</strong><br />${escapeHtml(order.name)}<br />${escapeHtml(order.email)}<br />${escapeHtml(order.address)}</p><hr /><table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><hr /><h2>Estimated total · ${peso.format(order.total)}</h2><p>Demo invoice only. No payment was collected.</p>`;
  document.querySelector("#invoice-content").innerHTML = `<div class="shop-dialog-inner shop-invoice-preview">${invoiceBody}<div class="shop-invoice-actions"><button class="shop-outline-button" id="print-invoice">Print invoice</button><button class="shop-primary-button" id="download-invoice">Download invoice <span>↓</span></button></div></div>`;
  document.querySelector("#invoice-dialog").showModal();
  document.querySelector("#print-invoice").addEventListener("click", () => {
    const printable = document.createElement("section");
    printable.className = "shop-printable";
    printable.innerHTML = invoiceBody;
    document.body.append(printable);
    window.print();
    setTimeout(() => printable.remove(), 1000);
  });
  document.querySelector("#download-invoice").addEventListener("click", () => {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Demo invoice ${escapeHtml(order.id)}</title><style>body{max-width:760px;margin:50px auto;padding:24px;color:#26342d;font:14px Arial,sans-serif}h1,h2{font-family:Georgia,serif;font-weight:500}span{color:#315d4e;font-size:11px;font-weight:bold;letter-spacing:.12em}table{width:100%;border-collapse:collapse}th,td{padding:10px 6px;border-bottom:1px solid #e8e7df;text-align:left}th:last-child,td:last-child{text-align:right}hr{border:0;border-top:1px solid #e8e7df;margin:22px 0}.note{color:#788078;font-size:11px}</style></head><body>${invoiceBody.replace("<p>Demo invoice only.", '<p class="note">Demo invoice only.')}</body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${order.id}-invoice.html`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    showToast("Your demo invoice was downloaded.");
  });
}

function openReturnRequest(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) return;
  document.querySelector("#return-content").innerHTML = `<div class="shop-dialog-inner"><span class="shop-kicker">WE’RE HERE TO HELP</span><h2>Let’s talk it through.</h2><p class="shop-dialog-lede">This only creates a local demo request. Our real team would confirm any return.</p><form id="return-form"><label>Order<input value="${escapeHtml(order.id)}" readonly /></label><label>What can we help with?<select name="reason" required><option value="">Choose a reason</option><option>It wasn’t quite the right fit</option><option>Something arrived damaged</option><option>I ordered the wrong item</option><option>Something else</option></select></label><label>A little more detail<textarea name="details" rows="3" placeholder="Tell us what happened (optional)"></textarea></label><div class="shop-checkout-actions"><button type="button" class="shop-outline-button" data-close-dialog>Maybe later</button><button class="shop-primary-button" type="submit">Send demo request <span>→</span></button></div></form></div>`;
  document.querySelector("#return-dialog").showModal();
  document.querySelector("#return-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    document.querySelector("#return-dialog").close();
    showToast("Your demo return request is saved for this session.");
  });
}

document.querySelector("#product-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "details") openProductDialog(id);
  if (action === "add") addToCart(id);
  if (action === "wishlist") toggleWishlist(id);
});

document.querySelector("#product-search").addEventListener("input", renderProducts);
document.querySelector("#category-filter").addEventListener("change", renderProducts);
document.querySelector("#price-filter").addEventListener("input", renderProducts);
document.querySelector("#sort-filter").addEventListener("change", renderProducts);
document.querySelector("#clear-filters").addEventListener("click", () => {
  document.querySelector("#product-search").value = "";
  document.querySelector("#category-filter").value = "";
  document.querySelector("#price-filter").value = "50000";
  document.querySelector("#sort-filter").value = "featured";
  renderProducts();
});
document.querySelector("#empty-reset").addEventListener("click", () => document.querySelector("#clear-filters").click());
document.querySelectorAll(".shop-category-link").forEach((button) => button.addEventListener("click", () => {
  document.querySelector("#category-filter").value = button.dataset.category;
  renderProducts();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
}));

document.querySelector("#cart-button").addEventListener("click", () => openDrawer("cart-drawer"));
document.querySelector("#wishlist-button").addEventListener("click", () => {
  renderWishlist();
  openDrawer("wishlist-drawer");
});
document.querySelector("#shop-overlay").addEventListener("click", closeDrawers);
document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", closeDrawers));
document.querySelectorAll(".shop-close-button").forEach((button) => button.addEventListener("click", () => {
  const dialog = button.closest("dialog");
  if (dialog) dialog.close();
}));
document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => {
  button.closest("dialog")?.close();
}));
document.querySelectorAll("dialog.shop-dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
document.querySelector("#cart-content").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const { cartAction, id } = button.dataset;
  const entry = cartEntry(id);
  if (!entry) return;
  if (cartAction === "increase") {
    if (entry.quantity < productById(id).stock) entry.quantity += 1;
    else showToast(`Only ${productById(id).stock} available in this demo.`);
  }
  if (cartAction === "decrease") {
    entry.quantity -= 1;
    if (entry.quantity <= 0) state.cart = state.cart.filter((item) => item.id !== id);
  }
  if (cartAction === "remove") state.cart = state.cart.filter((item) => item.id !== id);
  if (cartAction === "save") {
    if (!state.wishlist.includes(id)) state.wishlist.push(id);
    state.cart = state.cart.filter((item) => item.id !== id);
    showToast("Saved for later in your wishlist.");
  }
  saveState();
  renderHeaderCounts();
  renderCart();
  renderProducts();
});
document.querySelector("#wishlist-content").addEventListener("click", (event) => {
  const button = event.target.closest("[data-wishlist-action]");
  if (!button) return;
  const { wishlistAction, id } = button.dataset;
  if (wishlistAction === "remove") {
    state.wishlist = state.wishlist.filter((savedId) => savedId !== id);
    showToast("Removed from your wishlist.");
  } else if (wishlistAction === "move") {
    if (state.wishlist.includes(id)) state.wishlist = state.wishlist.filter((savedId) => savedId !== id);
    addToCart(id);
  }
  saveState();
  renderHeaderCounts();
  renderProducts();
  renderWishlist();
});
document.querySelector("#product-detail-content").addEventListener("click", (event) => {
  const imageButton = event.target.closest("[data-detail-image]");
  if (imageButton) {
    document.querySelector("#detail-main-image").src = imageUrl(imageButton.dataset.detailImage, 1000);
    document.querySelectorAll(".shop-detail-thumbs button").forEach((button) => button.classList.toggle("is-active", button === imageButton));
  }
  const quantityButton = event.target.closest("[data-detail-quantity]");
  if (quantityButton) {
    const product = productById(activeProductId);
    const next = detailQuantity + (quantityButton.dataset.detailQuantity === "plus" ? 1 : -1);
    detailQuantity = Math.max(1, Math.min(next, product.stock || 1));
    document.querySelector("#detail-quantity").textContent = String(detailQuantity);
  }
  const wishlist = event.target.closest("[data-action='wishlist']");
  if (wishlist) toggleWishlist(wishlist.dataset.id);
});

document.querySelector("#notifications-button").addEventListener("click", () => {
  const menu = document.querySelector("#notifications-menu");
  const open = menu.hidden;
  menu.hidden = !open;
  document.querySelector("#notifications-button").setAttribute("aria-expanded", String(open));
});
document.querySelector("#restock-alert-button").addEventListener("click", (event) => {
  const active = event.currentTarget.dataset.active === "true";
  event.currentTarget.dataset.active = String(!active);
  event.currentTarget.textContent = active ? "＋ Notify me about new arrivals" : "✓ You’re on the demo list";
  showToast(active ? "Restock alerts turned off." : "You’ll see new-arrival alerts in this demo.");
});
document.querySelector("#account-button").addEventListener("click", openAccount);
document.querySelector("#mobile-menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.querySelector("#shop-navigation").classList.toggle("is-open", open);
});
document.querySelector("#shop-navigation").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.querySelector("#shop-navigation").classList.remove("is-open");
    const menuButton = document.querySelector("#mobile-menu-toggle");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".shop-header-actions")) closePopover();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawers();
    closePopover();
    document.querySelector("#shop-navigation").classList.remove("is-open");
    document.querySelector("#mobile-menu-toggle").setAttribute("aria-expanded", "false");
    document.querySelector("#mobile-menu-toggle").setAttribute("aria-label", "Open menu");
  }
});

renderHeaderCounts();
const requestedCategory = new URLSearchParams(window.location.search).get("category");
const categoryFilter = document.querySelector("#category-filter");
if ([...categoryFilter.options].some((option) => option.value === requestedCategory)) {
  categoryFilter.value = requestedCategory;
}
renderProducts();
renderCart();
renderWishlist();
