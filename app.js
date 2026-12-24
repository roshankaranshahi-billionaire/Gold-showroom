/* =========================================================
   CONFIGURATION — Update WhatsApp Number Here Later
   ========================================================= */
const WHATSAPP_NUMBER = "919876543210"; // Placeholder (no + sign)

/* =========================================================
   HERO SLIDER DATA (Replace URLs with client banners later)
   ========================================================= */
const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1600&q=80",
    title: "Elegance That Lasts Forever",
    subtitle: "Discover the Art of Timeless Gold Jewellery"
  },
  {
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=80",
    title: "Royal Bridal Heritage",
    subtitle: "Handcrafted Harams & Necklaces for Your Special Day"
  },
  {
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1600&q=80",
    title: "Grace for Every Moment",
    subtitle: "Contemporary Daily Wear Gold Rings & Bracelets"
  },
  {
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1600&q=80",
    title: "Traditional Maharashtrian Craft",
    subtitle: "Celebrating Purity, Auspiciousness & Modern Luxury"
  }
];

/* =========================================================
   12 CATEGORIES
   ========================================================= */
const CATEGORIES = [
  { name: "Rings", label: "Gold Rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80" },
  { name: "Chains", label: "Gold Chains", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80" },
  { name: "Mangalsutra", label: "Mangalsutra", image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80" },
  { name: "Harams", label: "Gold Harams", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80" },
  { name: "Bridal Necklaces", label: "Bridal Necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80" },
  { name: "Earrings", label: "Earrings", image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80" },
  { name: "Bangles", label: "Bangles", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80" },
  { name: "Bracelets", label: "Bracelets", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80" },
  { name: "Pendants", label: "Pendants", image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=600&q=80" },
  { name: "All", label: "Daily Wear Jewellery", image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80" },
  { name: "Harams", label: "Traditional Jewellery", image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80" },
  { name: "Bridal Necklaces", label: "Designer Jewellery", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80" }
];

/* =========================================================
   CENTRAL 30-PRODUCT ARRAY
   HOW TO REPLACE WITH CLIENT PHOTOS:
   Put real photos in assets/products/ and change `image` to:
   "assets/products/ring-01.jpg", etc.
   ========================================================= */
const PRODUCTS = [
  // 5 Rings
  { id: 1, code: "AG-R01", name: "Kundan Floral Gold Ring", category: "Rings", price: 24500, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80", description: "Elegant 22K-style floral gold ring crafted for festive grace and comfort. Demo specification." },
  { id: 2, code: "AG-R02", name: "Classic Solitaire Band", category: "Rings", price: 32000, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80", description: "Minimalist champagne-toned gold band ideal for daily elegance. Demo specification." },
  { id: 3, code: "AG-R03", name: "Heritage Temple Ring", category: "Rings", price: 28900, image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=700&q=80", description: "Intricately carved traditional gold motif ring. Demo specification." },
  { id: 4, code: "AG-R04", name: "Rose Finish Leaf Ring", category: "Rings", price: 19500, image: "https://images.unsplash.com/photo-1598560917807-f8440abc3704?auto=format&fit=crop&w=700&q=80", description: "Delicate open-leaf silhouette in subtle rose gold finish. Demo specification." },
  { id: 5, code: "AG-R05", name: "Royal Filigree Statement Ring", category: "Rings", price: 36500, image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=80", description: "Bold handcrafted filigree ring for weddings and celebrations. Demo specification." },

  // 4 Chains
  { id: 6, code: "AG-C01", name: "Sleek Rope Gold Chain", category: "Chains", price: 48000, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80", description: "Smooth interlocking rope chain suitable for daily wear. Demo specification." },
  { id: 7, code: "AG-C02", name: "Lotus Link Heritage Chain", category: "Chains", price: 62000, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=700&q=80", description: "Fine link chain with subtle lotus-inspired embossing. Demo specification." },
  { id: 8, code: "AG-C03", name: "Twisted Box Gold Chain", category: "Chains", price: 41500, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80", description: "Durable everyday box-link gold chain with soft sheen. Demo specification." },
  { id: 9, code: "AG-C04", name: "Layered Festive Gold Chain", category: "Chains", price: 74000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80", description: "Graceful multi-strand chain designed for festive sarees. Demo specification." },

  // 4 Mangalsutras
  { id: 10, code: "AG-M01", name: "Maharashtrian Vati Mangalsutra", category: "Mangalsutra", price: 89000, image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=700&q=80", description: "Traditional double-vati black bead mangalsutra with gold detailing. Demo specification." },
  { id: 11, code: "AG-M02", name: "Modern Minimalist Mangalsutra", category: "Mangalsutra", price: 54000, image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=700&q=80", description: "Lightweight short mangalsutra tailored for office and daily wear. Demo specification." },
  { id: 12, code: "AG-M03", name: "Floral Pendant Mangalsutra", category: "Mangalsutra", price: 68500, image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=80", description: "Delicate floral gold centerpiece paired with fine black beads. Demo specification." },
  { id: 13, code: "AG-M04", name: "Bridal Long Mangalsutra", category: "Mangalsutra", price: 118000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80", description: "Grand ceremonial mangalsutra with antique gold finish. Demo specification." },

  // 4 Harams
  { id: 14, code: "AG-H01", name: "Temple Lakshmi Long Haram", category: "Harams", price: 165000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80", description: "Iconic long haram showcasing heritage temple craftsmanship. Demo specification." },
  { id: 15, code: "AG-H02", name: "Peacock Antique Gold Haram", category: "Harams", price: 148000, image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=700&q=80", description: "Handcrafted peacock motif haram in warm antique gold. Demo specification." },
  { id: 16, code: "AG-H03", name: "Kolhapuri Saaj Haram", category: "Harams", price: 152000, image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=80", description: "Classic Maharashtrian bridal haram with traditional leaf charms. Demo specification." },
  { id: 17, code: "AG-H04", name: "Kasumala Coin Haram", category: "Harams", price: 179000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80", description: "Overlapping gold coin haram celebrating southern & western heritage. Demo specification." },

  // 3 Bridal Necklaces
  { id: 18, code: "AG-BN01", name: "Royal Choker Bridal Set", category: "Bridal Necklaces", price: 215000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80", description: "Opulent bridal choker necklace with delicate filigree edges. Demo specification." },
  { id: 19, code: "AG-BN02", name: "Maharani Layered Necklace", category: "Bridal Necklaces", price: 245000, image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=700&q=80", description: "Statement wedding necklace crafted for heirloom elegance. Demo specification." },
  { id: 20, code: "AG-BN03", name: "Pearl & Gold Bridal Collar", category: "Bridal Necklaces", price: 188000, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80", description: "Soft ivory pearls woven into a sculpted gold bridal collar. Demo specification." },

  // 3 Earrings
  { id: 21, code: "AG-E01", name: "Classic Gold Jhumkas", category: "Earrings", price: 38500, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80", description: "Timeless bell-shaped jhumkas with delicate bead drops. Demo specification." },
  { id: 22, code: "AG-E02", name: "Floral Chandbali Earrings", category: "Earrings", price: 46000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80", description: "Crescent-shaped chandbalis designed for festive occasions. Demo specification." },
  { id: 23, code: "AG-E03", name: "Minimalist Gold Studs", category: "Earrings", price: 18500, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80", description: "Everyday comfort studs with brushed champagne finish. Demo specification." },

  // 3 Bangles
  { id: 24, code: "AG-B01", name: "Traditional Patli Bangle Pair", category: "Bangles", price: 96000, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80", description: "Broad carved gold bangles inspired by Maharashtrian tradition. Demo specification." },
  { id: 25, code: "AG-B02", name: "Antique Matte Kada", category: "Bangles", price: 78000, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80", description: "Single statement kada with floral matte engraving. Demo specification." },
  { id: 26, code: "AG-B03", name: "Sleek Daily Wear Bangles", category: "Bangles", price: 64000, image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=80", description: "Lightweight stackable gold bangles for everyday grace. Demo specification." },

  // 2 Bracelets
  { id: 27, code: "AG-BR01", name: "Rose Gold Charm Bracelet", category: "Bracelets", price: 34500, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80", description: "Modern slender chain bracelet with subtle charm accents. Demo specification." },
  { id: 28, code: "AG-BR02", name: "Infinity Link Gold Bracelet", category: "Bracelets", price: 42000, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80", description: "Polished infinity-link bracelet ideal for gifting. Demo specification." },

  // 2 Pendants
  { id: 29, code: "AG-P01", name: "Dewdrop Gold Pendant", category: "Pendants", price: 21500, image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=700&q=80", description: "Graceful teardrop pendant crafted for everyday chains. Demo specification." },
  { id: 30, code: "AG-P02", name: "Peacock Medallion Pendant", category: "Pendants", price: 27500, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=700&q=80", description: "Artistic peacock emblem pendant with fine border work. Demo specification." }
];

const SHOWCASES = [
  { title: "Bridal Gold Collection", desc: "Heirloom sets for timeless wedding celebrations.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80" },
  { title: "Everyday Elegance", desc: "Lightweight rings, studs & chains for daily grace.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80" },
  { title: "Traditional Maharashtrian", desc: "Kolhapuri Saaj, Patli & Vati heritage designs.", image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80" },
  { title: "Festival Special Collection", desc: "Auspicious gold silhouettes for Diwali & Gudi Padwa.", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80" },
  { title: "Newly Arrived Designs", desc: "Freshly crafted contemporary gold editions.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80" },
  { title: "Most Loved Designs", desc: "Our showroom's most admired customer favourites.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80" }
];

/* =========================================================
   STATE (Persisted in localStorage)
   ========================================================= */
let wishlist = JSON.parse(localStorage.getItem("aaradhya_wishlist") || "[]");
let cart = JSON.parse(localStorage.getItem("aaradhya_cart") || "[]");
let activeCategory = "All";
let searchQuery = "";
let heroIndex = 0;

const formatINR = (val) => "₹" + Number(val).toLocaleString("en-IN");

function saveState() {
  localStorage.setItem("aaradhya_wishlist", JSON.stringify(wishlist));
  localStorage.setItem("aaradhya_cart", JSON.stringify(cart));
  updateBadges();
}

function updateBadges() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("cartCount").textContent = cart.length;
}

/* =========================================================
   HERO SLIDER
   ========================================================= */
function initHero() {
  const slidesEl = document.getElementById("heroSlides");
  const dotsEl = document.getElementById("heroDots");

  slidesEl.innerHTML = HERO_SLIDES.map(
    (s, i) => `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${s.image}')"></div>`
  ).join("");

  dotsEl.innerHTML = HERO_SLIDES.map(
    (_, i) => `<button class="hero-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  dotsEl.addEventListener("click", (e) => {
    const idx = e.target.dataset.slide;
    if (idx !== undefined) showSlide(Number(idx));
  });

  setInterval(() => showSlide((heroIndex + 1) % HERO_SLIDES.length), 4500);
}

function showSlide(index) {
  heroIndex = index;
  document.querySelectorAll(".hero-slide").forEach((el, i) => el.classList.toggle("active", i === index));
  document.querySelectorAll(".hero-dot").forEach((el, i) => el.classList.toggle("active", i === index));
  document.getElementById("heroTitle").textContent = HERO_SLIDES[index].title;
  document.getElementById("heroSubtitle").textContent = HERO_SLIDES[index].subtitle;
}

/* =========================================================
   RENDER CATEGORIES & SHOWCASES
   ========================================================= */
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = CATEGORIES.map(
    (c) => `
      <div class="cat-card" data-filter="${c.name}">
        <div class="cat-img"><img src="${c.image}" alt="${c.label}" loading="lazy" /></div>
        <div class="cat-body">
          <h4>${c.label}</h4>
          <span>Explore Collection →</span>
        </div>
      </div>
    `
  ).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".cat-card");
    if (!card) return;
    setCategory(card.dataset.filter);
    document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
  });
}

function renderShowcases() {
  document.getElementById("showcasesGrid").innerHTML = SHOWCASES.map(
    (s) => `
      <div class="showcase-card">
        <img src="${s.image}" alt="${s.title}" loading="lazy" />
        <div class="showcase-overlay">
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      </div>
    `
  ).join("");
}

/* =========================================================
   PRODUCT CARD TEMPLATE
   ========================================================= */
function productCardHTML(p) {
  const isWished = wishlist.includes(p.id);
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="wish-float ${isWished ? "active" : ""}" data-wish="${p.id}" title="Toggle Wishlist">
          ${isWished ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-meta">
        <span class="product-cat">${p.category}</span>
        <h4>${p.name}</h4>
        <span class="product-id">Demo ID: ${p.code}</span>
        <div class="product-price">${formatINR(p.price)} <small>(Demo)</small></div>
        <div class="product-card-actions">
          <button class="btn btn-outline btn-sm" data-view="${p.id}" style="flex:1">View Details</button>
          <button class="btn btn-primary btn-sm" data-add="${p.id}">Add</button>
        </div>
      </div>
    </article>
  `;
}

/* =========================================================
   CAROUSELS (Manual Arrows + Auto-scroll + Pause on Hover)
   ========================================================= */
function renderCarousels() {
  const rings = PRODUCTS.filter((p) => p.category === "Rings");
  const bridal = PRODUCTS.filter((p) => p.category === "Bridal Necklaces" || p.category === "Harams");
  const mangal = PRODUCTS.filter((p) => p.category === "Mangalsutra" || p.category === "Chains");

  document.getElementById("carouselRings").innerHTML = rings.map(productCardHTML).join("");
  document.getElementById("carouselBridal").innerHTML = bridal.map(productCardHTML).join("");
  document.getElementById("carouselMangalsutra").innerHTML = mangal.map(productCardHTML).join("");

  document.querySelectorAll(".arrow-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const track = document.getElementById(btn.dataset.target);
      track.scrollBy({ left: Number(btn.dataset.dir) * 290, behavior: "smooth" });
    });
  });

  // Gentle auto-scroll with pause on hover
  document.querySelectorAll(".carousel-track").forEach((track) => {
    let paused = false;
    track.addEventListener("mouseenter", () => (paused = true));
    track.addEventListener("mouseleave", () => (paused = false));
    setInterval(() => {
      if (paused) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: 280, behavior: "smooth" });
      }
    }, 3800);
  });
}

/* =========================================================
   FILTER BAR & MAIN GALLERY
   ========================================================= */
function renderFilterBar() {
  const uniqueCats = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  const bar = document.getElementById("filterBar");
  bar.innerHTML = uniqueCats
    .map((cat) => `<button class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`)
    .join("");

  bar.addEventListener("click", (e) => {
    if (e.target.dataset.cat) setCategory(e.target.dataset.cat);
  });
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
  renderGallery();
}

function renderGallery() {
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.code.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  document.getElementById("productsGrid").innerHTML = filtered.map(productCardHTML).join("");
  document.getElementById("emptyState").classList.toggle("hidden", filtered.length > 0);
}

/* =========================================================
   MODALS & DRAWERS
   ========================================================= */
function openProductModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  const waMsg = encodeURIComponent(`Hello! I would like to enquire about ${p.name} (ID: ${p.code}, Demo Price: ${formatINR(p.price)}).`);
  document.getElementById("modalBody").innerHTML = `
    <div class="modal-grid">
      <img src="${p.image}" alt="${p.name}" />
      <div>
        <span class="eyebrow">${p.category} • ${p.code}</span>
        <h2 style="font-size:2rem;margin:6px 0;">${p.name}</h2>
        <div class="product-price" style="font-size:1.4rem;">${formatINR(p.price)} <small>(Demo Value)</small></div>
        <p style="color:var(--text-muted);margin-bottom:14px;">${p.description}</p>
        <p style="font-size:0.78rem;color:var(--rose-deep);background:var(--blush);padding:8px 12px;border-radius:8px;margin-bottom:18px;">
          Note: All prices and jewellery specifications are DEMO values, not live gold rates.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Enquire on WhatsApp</a>
          <button class="btn btn-outline btn-sm" onclick="addToCart(${p.id})">Add to Demo Bag</button>
          <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${p.id})">${wishlist.includes(p.id) ? "Saved ♥" : "Wishlist ♡"}</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("productModal").classList.remove("hidden");
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((x) => x !== id);
  } else {
    wishlist.push(id);
  }
  saveState();
  renderGallery();
  renderCarousels();
  renderWishlistDrawer();
}

function addToCart(id) {
  if (!cart.includes(id)) cart.push(id);
  saveState();
  renderCartDrawer();
  openDrawer("cartDrawer");
}

function removeFromCart(id) {
  cart = cart.filter((x) => x !== id);
  saveState();
  renderCartDrawer();
}

function renderWishlistDrawer() {
  const el = document.getElementById("wishlistItems");
  if (!wishlist.length) {
    el.innerHTML = `<p class="empty-state">Your wishlist is empty. Tap ♡ on any design to save it.</p>`;
    return;
  }
  el.innerHTML = wishlist
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return "";
      return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <p>${formatINR(p.price)}</p>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Move to Bag</button>
              <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${p.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderCartDrawer() {
  const el = document.getElementById("cartItems");
  if (!cart.length) {
    el.innerHTML = `<p class="empty-state">Your demo bag is empty.</p>`;
    document.getElementById("cartTotal").textContent = "₹0";
    return;
  }
  let total = 0;
  el.innerHTML = cart
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return "";
      total += p.price;
      return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <p>${formatINR(p.price)} (Demo)</p>
            <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="removeFromCart(${p.id})">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");
  document.getElementById("cartTotal").textContent = formatINR(total);
}

function openDrawer(drawerId) {
  document.getElementById("drawerBackdrop").classList.remove("hidden");
  document.getElementById(drawerId).classList.remove("hidden");
}

function closeDrawers() {
  document.getElementById("drawerBackdrop").classList.add("hidden");
  document.getElementById("wishlistDrawer").classList.add("hidden");
  document.getElementById("cartDrawer").classList.add("hidden");
}

/* =========================================================
   GLOBAL EVENT LISTENERS
   ========================================================= */
document.addEventListener("click", (e) => {
  const viewId = e.target.dataset.view;
  const wishId = e.target.dataset.wish;
  const addId = e.target.dataset.add;
  const quickFilter = e.target.dataset.quickfilter;

  if (viewId) openProductModal(Number(viewId));
  if (wishId) toggleWishlist(Number(wishId));
  if (addId) addToCart(Number(addId));
  if (quickFilter) setCategory(quickFilter);
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderGallery();
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("productModal").classList.add("hidden");
});
document.getElementById("productModal").addEventListener("click", (e) => {
  if (e.target.id === "productModal") e.target.classList.add("hidden");
});

document.getElementById("openWishlistBtn").addEventListener("click", () => {
  renderWishlistDrawer();
  openDrawer("wishlistDrawer");
});
document.getElementById("openCartBtn").addEventListener("click", () => {
  renderCartDrawer();
  openDrawer("cartDrawer");
});
document.getElementById("closeWishlistBtn").addEventListener("click", closeDrawers);
document.getElementById("closeCartBtn").addEventListener("click", closeDrawers);
document.getElementById("drawerBackdrop").addEventListener("click", closeDrawers);

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("cartWhatsAppBtn").addEventListener("click", () => {
  const names = cart.map((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return p ? `${p.name} (${p.code})` : "";
  }).filter(Boolean).join(", ");
  const msg = encodeURIComponent(names ? `Hello! I'd like to enquire about these demo designs: ${names}` : "Hello! I'd like to enquire about your gold jewellery collection.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
});

document.getElementById("footerWhatsApp").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I would like to visit your gold jewellery showroom.")}`;

/* =========================================================
   INIT
   ========================================================= */
initHero();
renderCategories();
renderShowcases();
renderFilterBar();
renderCarousels();
renderGallery();
updateBadges();
