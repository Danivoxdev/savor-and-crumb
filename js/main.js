// Menu data
const menuItems = [
  { id: "smoky-jollof-chicken", name: "Smoky Jollof & Chicken", category: "meals", tag: "CUSTOMER FAVORITE", description: "Party-style jollof, grilled chicken and sweet golden plantain.", price: 5500, serves: "Serves 1", badge: "Customer favorite", image: "images/smoky-jollof-chicken.jpg" },
  { id: "signature-beef-suya", name: "Signature Beef Suya", category: "grills", tag: "FRESH OFF THE GRILL", description: "Flame-grilled beef, our signature spice and fresh crunchy sides.", price: 6000, serves: "Serves 1–2", image: "images/signature-beef-suya.jpg" },
  { id: "small-chops-box", name: "The Small Chops Box", category: "small-chops", tag: "PERFECT FOR SHARING", description: "Crispy samosas, spring rolls, puff-puff and peppered chicken.", price: 4500, serves: "Serves 1–2", image: "images/small-chops-box.jpg" },
  { id: "strawberry-celebration-cake", name: "Strawberry Celebration Cake", category: "cakes", tag: "MADE TO ORDER", description: "Soft vanilla layers, silky buttercream and fresh strawberries.", price: 28000, priceLabel: "from", serves: "Made to order", madeToOrder: true, image: "images/strawberry-celebration-cake.jpg" },
  { id: "party-jollof-tray", name: "Party Jollof Tray", category: "meals", tag: "GREAT FOR GROUPS", description: "A generous tray of smoky jollof with chicken and plantain, made for sharing.", price: 22000, serves: "Serves 4–5", image: "images/party-jollof-tray.jpg" },
  { id: "suya-skewer-pack", name: "Suya Skewer Pack", category: "grills", tag: "SPICY & SMOKY", description: "Spiced beef skewers grilled over the flame and packed to share.", price: 9500, serves: "Serves 2–3", image: "images/suya-skewer-pack.jpg" },
  { id: "party-small-chops-platter", name: "Party Small Chops Platter", category: "small-chops", tag: "PARTY FAVOURITE", description: "A golden sharing platter for gatherings, with a little of everything.", price: 18000, serves: "Serves 8–10", image: "images/party-small-chops-platter.jpg" },
  { id: "cake-pastry-treat-box", name: "Cake & Pastry Treat Box", category: "cakes", tag: "SWEET TREATS", description: "Caramel and chocolate cupcakes with rich chocolate cake slices in one box.", price: 12000, serves: "Serves 3–4", image: "images/cake-pastry-treat-box.jpg" }
];

const WHATSAPP_NUMBER = "2347052087418";

// State
let cart = [];
let activeCategory = "all";
let searchQuery = "";
let sortOption = "featured";
let savedItems = new Set();

// Helpers
function formatNaira(n) {
  return "₦" + n.toLocaleString("en-NG");
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", isOpen);
});

// Scroll handlers
document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll");
    scrollToSection(target);
    mobileMenu.classList.remove("open");
  });
});

// Explore cakes button
document.getElementById("exploreCakesBtn")?.addEventListener("click", () => {
  activeCategory = "cakes";
  document.querySelectorAll(".cat-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.cat === "cakes");
    t.setAttribute("aria-selected", t.dataset.cat === "cakes");
  });
  renderMenu();
  scrollToSection("menu");
});

// Category tabs
document.querySelectorAll(".cat-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.cat;
    document.querySelectorAll(".cat-tab").forEach(t => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    renderMenu();
  });
});

// Search
document.getElementById("searchDishes").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

// Sort
document.getElementById("sortMenu").addEventListener("change", (e) => {
  sortOption = e.target.value;
  renderMenu();
});

// Check delivery
document.getElementById("checkDeliveryBtn")?.addEventListener("click", () => {
  const msg = "Hello! I'd like to check delivery availability. My location is: ";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Render menu
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  let items = menuItems.filter(item => {
    if (activeCategory !== "all" && item.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    }
    return true;
  });
  if (sortOption === "popular") items = [...items].sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
  if (sortOption === "price-low") items = [...items].sort((a, b) => a.price - b.price);
  if (sortOption === "price-high") items = [...items].sort((a, b) => b.price - a.price);
  if (sortOption === "available") items = items.filter(item => !item.madeToOrder);

  if (items.length === 0) {
    grid.innerHTML = '<div class="menu-empty"><p>No dishes match your search.</p><p>Try a different keyword or category.</p></div>';
    return;
  }

  grid.innerHTML = items.map(item => {
    const isCake = item.category === "cakes";
    return `
      <article class="menu-card">
        <div class="menu-card-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.badge ? `<span class="menu-card-badge">${item.badge.toUpperCase()}</span>` : ""}
          <button class="menu-card-save ${savedItems.has(item.id) ? "saved" : ""}" data-save="${item.id}" aria-label="${savedItems.has(item.id) ? "Unsave" : "Save"} ${item.name}" aria-pressed="${savedItems.has(item.id)}">
            ${savedItems.has(item.id) ? "♥" : "♡"}
          </button>
        </div>
        <div class="menu-card-body">
          <p class="menu-card-tag">${item.tag}</p>
          <h3 class="menu-card-name">${item.name}</h3>
          <p class="menu-card-desc">${item.description}</p>
          <div class="menu-card-footer">
            <div class="menu-card-meta">
              <p class="menu-card-serves">${item.serves}</p>
              <p class="menu-card-price">${item.priceLabel ? `<span class="from">${item.priceLabel}</span>` : ""}${formatNaira(item.price)}</p>
            </div>
            ${isCake
              ? `<a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I'd like to request a custom " + item.name + ".")}" target="_blank" rel="noopener noreferrer" class="menu-card-action outline">CUSTOM ORDER &nearr;</a>`
              : `<button class="menu-card-action primary" data-add="${item.id}">ADD TO ORDER +</button>`
            }
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Attach event listeners
  grid.querySelectorAll("[data-save]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.save;
      if (savedItems.has(id)) savedItems.delete(id);
      else savedItems.add(id);
      renderMenu();
    });
  });
  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.dataset.add));
  });
}

// Cart
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  updateCartBadge();
}

function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  renderCart();
  updateCartBadge();
}

function cartTotal() {
  return cart.reduce((s, c) => {
    const item = menuItems.find(m => m.id === c.id);
    return s + (item ? item.price * c.qty : 0);
  }, 0);
}

function cartCount() {
  return cart.reduce((s, c) => s + c.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const count = cartCount();
  badge.textContent = count;
  badge.classList.toggle("hidden", count === 0);
  document.getElementById("cartBtn").setAttribute("aria-label", `View your order, ${count} items`);
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");
  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty"><div class="empty-icon">🛒</div><p>Your order is empty.</p><p style="font-size:0.8rem;margin-top:0.5rem;">Add items from the menu to get started.</p></div>';
    footer.innerHTML = "";
    return;
  }
  body.innerHTML = '<ul>' + cart.map(c => {
    const item = menuItems.find(m => m.id === c.id);
    if (!item) return "";
    return `
      <li class="cart-item">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${formatNaira(item.price)} each</p>
        </div>
        <div class="cart-item-qty">
          <button data-qty-dec="${c.id}" aria-label="Decrease ${item.name}">&minus;</button>
          <span>${c.qty}</span>
          <button data-qty-inc="${c.id}" aria-label="Increase ${item.name}">+</button>
        </div>
        <p class="cart-item-total">${formatNaira(item.price * c.qty)}</p>
      </li>
    `;
  }).join("") + '</ul>';

  body.querySelectorAll("[data-qty-dec]").forEach(btn => {
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyDec, -1));
  });
  body.querySelectorAll("[data-qty-inc]").forEach(btn => {
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyInc, 1));
  });

  footer.innerHTML = `
    <div class="cart-total-row">
      <span class="cart-total-label">Total</span>
      <span class="cart-total-value">${formatNaira(cartTotal())}</span>
    </div>
    <button class="cart-send-btn" id="sendOrderBtn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2.5 21.5l4.5-.838A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
      SEND ORDER ON WHATSAPP
    </button>
    <p class="cart-note">We'll confirm availability and delivery details.</p>
  `;
  document.getElementById("sendOrderBtn").addEventListener("click", sendWhatsAppOrder);
}

function sendWhatsAppOrder() {
  const lines = cart.map(c => {
    const item = menuItems.find(m => m.id === c.id);
    return `• ${item.name} × ${c.qty} — ${formatNaira(item.price * c.qty)}`;
  });
  const msg = `Hello Savor & Crumb! I'd like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${formatNaira(cartTotal())}\n\nPlease confirm availability and delivery/pickup details. Thank you!`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

// Cart drawer
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartClose = document.getElementById("cartClose");

function openCart() { cartOverlay.classList.add("open"); cartDrawer.classList.add("open"); renderCart(); }
function closeCart() { cartOverlay.classList.remove("open"); cartDrawer.classList.remove("open"); }

cartBtn.addEventListener("click", openCart);
cartOverlay.addEventListener("click", closeCart);
cartClose.addEventListener("click", closeCart);

// Tiers
const tiers = [
  { n: "01 / INTIMATE", title: "The Small Gathering", size: "For 10–15 people", items: ["Rice & protein selection", "Small chops to share", "Customisable menu"] },
  { n: "02 / TOGETHER", title: "The Family Table", size: "For 20–30 people", items: ["Your favourite Nigerian meals", "Grills & generous sides", "Optional dessert selection"] },
  { n: "03 / CELEBRATE", title: "The Big Occasion", size: "For 50+ people", items: ["Tailored event menu", "Small chops & dessert options", "Service needs discussed with you"] }
];
const tiersGrid = document.getElementById("tiersGrid");
tiersGrid.innerHTML = tiers.map(tier => `
  <article class="tier-card">
    <p class="tier-num">${tier.n}</p>
    <h4 class="tier-title">${tier.title}</h4>
    <p class="tier-size">${tier.size}</p>
    <ul class="tier-items">${tier.items.map(i => `<li>${i}</li>`).join("")}</ul>
    <button class="tier-quote" data-tier="${tier.title}" data-size="${tier.size}">Request a quote &rarr;</button>
  </article>
`).join("");
tiersGrid.querySelectorAll(".tier-quote").forEach(btn => {
  btn.addEventListener("click", () => {
    const msg = `Hello! I'd like a quote for "${btn.dataset.tier}" (${btn.dataset.size}). Please share details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  });
});

// FAQ
const faqs = [
  { q: "How do I place an order?", a: "Browse the menu, add items to your order, then send it via WhatsApp. We'll confirm availability, pricing and pickup/delivery details with you." },
  { q: "Do you cater for events?", a: "Yes! We offer catering for intimate gatherings to large celebrations. Choose a tier above or send us a message with your guest count and budget." },
  { q: "How far in advance should I order a cake?", a: "We recommend at least 3–5 days for custom cakes, and 1 week for large event orders. Rush orders may be possible — just ask!" },
  { q: "What areas do you deliver to?", a: "We deliver within Abuja. Send us your location and we'll confirm availability, timing and fees before you order." },
  { q: "Can I customise my order?", a: "Absolutely. Tell us your preferences when you message us and we'll tailor your order — flavours, portions, dietary needs and more." }
];
const faqList = document.getElementById("faqList");
faqList.innerHTML = faqs.map((f, i) => `
  <div class="faq-item" id="faq-${i}">
    <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}">
      ${f.q}
      <span class="faq-icon">+</span>
    </button>
    <div class="faq-answer" id="faq-answer-${i}">${f.a}</div>
  </div>
`).join("");
faqList.querySelectorAll(".faq-question").forEach((btn, i) => {
  btn.addEventListener("click", () => {
    const item = document.getElementById(`faq-${i}`);
    item.classList.toggle("open");
    btn.setAttribute("aria-expanded", item.classList.contains("open"));
  });
});

// Slideshow
const slideshowImages = [
  { src: "images/smoky-jollof-chicken.jpg", alt: "Smoky jollof rice with grilled chicken" },
  { src: "images/smoky-jollof-chicken-2.jpg", alt: "Smoky jollof rice close-up" },
  { src: "images/signature-beef-suya.jpg", alt: "Beef suya skewers on the grill" },
  { src: "images/signature-beef-suya-2.jpg", alt: "Beef suya with onions and tomatoes" },
  { src: "images/small-chops-box.jpg", alt: "Nigerian small chops platter" },
  { src: "images/small-chops-box-2.jpg", alt: "Crispy samosas and spring rolls" },
  { src: "images/strawberry-celebration-cake.jpg", alt: "Strawberry buttercream celebration cake" },
  { src: "images/strawberry-celebration-cake-2.jpg", alt: "Strawberry layer cake slice" },
  { src: "images/party-jollof-tray.jpg", alt: "Party jollof rice tray" },
  { src: "images/party-jollof-tray-2.jpg", alt: "Party jollof rice with chicken" },
  { src: "images/suya-skewer-pack.jpg", alt: "Grilled beef suya skewers" },
  { src: "images/suya-skewer-pack-2.jpg", alt: "Spiced beef suya on a board" },
  { src: "images/party-small-chops-platter.jpg", alt: "Party small chops platter" },
  { src: "images/party-small-chops-platter-2.jpg", alt: "Golden fried snacks platter" },
  { src: "images/cake-pastry-treat-box.jpg", alt: "Caramel and chocolate cupcakes" },
  { src: "images/cake-pastry-treat-box-2.jpg", alt: "Chocolate cupcakes in a box" }
];

const slideshowTrack = document.getElementById("slideshowTrack");
const slideshowDots = document.getElementById("slideshowDots");
let slideIndex = 0;
let slideTimer = null;

slideshowTrack.innerHTML = slideshowImages.map((img, i) => `
  <div class="slideshow-slide ${i === 0 ? "active" : ""}" data-slide="${i}">
    <img src="${img.src}" alt="${img.alt}" loading="lazy" />
    <span class="slideshow-caption">${img.alt}</span>
  </div>
`).join("");

slideshowDots.innerHTML = slideshowImages.map((_, i) => `
  <button class="slideshow-dot ${i === 0 ? "active" : ""}" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>
`).join("");

function showSlide(i) {
  slideIndex = (i + slideshowImages.length) % slideshowImages.length;
  slideshowTrack.querySelectorAll(".slideshow-slide").forEach((s, idx) => {
    s.classList.toggle("active", idx === slideIndex);
  });
  slideshowDots.querySelectorAll(".slideshow-dot").forEach((d, idx) => {
    d.classList.toggle("active", idx === slideIndex);
  });
}

function nextSlide() { showSlide(slideIndex + 1); }
function prevSlide() { showSlide(slideIndex - 1); }

function startSlideshow() {
  stopSlideshow();
  slideTimer = setInterval(nextSlide, 4000);
}
function stopSlideshow() {
  if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
}

document.getElementById("slideshowPrev").addEventListener("click", () => { prevSlide(); startSlideshow(); });
document.getElementById("slideshowNext").addEventListener("click", () => { nextSlide(); startSlideshow(); });
slideshowDots.querySelectorAll(".slideshow-dot").forEach(dot => {
  dot.addEventListener("click", () => { showSlide(parseInt(dot.dataset.dot, 10)); startSlideshow(); });
});

const slideshowEl = document.getElementById("menuSlideshow");
slideshowEl.addEventListener("mouseenter", stopSlideshow);
slideshowEl.addEventListener("mouseleave", startSlideshow);

startSlideshow();

// Initial render
renderMenu();
updateCartBadge();
