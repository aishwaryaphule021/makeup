const state = {
  route: "home",
  cart: JSON.parse(localStorage.getItem("luminaCart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("luminaWishlist") || "[]"),
  recentlyViewed: JSON.parse(localStorage.getItem("luminaRecent") || "[]"),
  filters: { search: "", categories: [], brands: [], maxPrice: 90, sort: "popular" },
  view: "grid",
  checkoutStep: 0,
  selectedProduct: "velvet-skin-tint",
};

const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

const products = [
  {
    id: "velvet-skin-tint",
    name: "Velvet Skin Tint",
    brand: "LUMINA",
    category: "Face Makeup",
    price: 48,
    oldPrice: 58,
    rating: 4.9,
    reviews: 1248,
    popularity: 99,
    newest: 8,
    badges: ["Best Seller", "SPF 30"],
    shades: ["#f2c9a9", "#ddb18d", "#be835e", "#8b543c", "#5b3329"],
    description: "A featherlight skin tint with soft-focus luminosity, flexible coverage, and a hydrated velvet finish.",
    ingredients: "Hyaluronic acid, niacinamide, squalane, mineral SPF, vitamin E.",
    images: [
      img("photo-1596462502278-27bfdc403348", 1100),
      img("photo-1522335789203-aabd1fc54bc9", 1100),
      img("photo-1608248597279-f99d160bfcbc", 1100),
      img("photo-1512496015851-a90fb38ba796", 1100),
    ],
  },
  {
    id: "rose-glow-blush",
    name: "Rose Glow Liquid Blush",
    brand: "LUMINA",
    category: "Face Makeup",
    price: 34,
    rating: 4.8,
    reviews: 945,
    popularity: 96,
    newest: 9,
    badges: ["Viral", "Dewy"],
    shades: ["#e9a2aa", "#d98991", "#c66a78", "#a94c63", "#8b324f"],
    description: "A buildable serum blush that melts into skin for a watercolor flush and all-day radiance.",
    ingredients: "Pomegranate extract, peptides, glycerin, soft pearl pigments.",
    images: [img("photo-1631730359585-38a4935cbec4"), img("photo-1583241800698-9f8a26df60be"), img("photo-1590439471364-192aa70c0b53")],
  },
  {
    id: "moonlit-lip-oil",
    name: "Moonlit Lip Oil",
    brand: "LUMINA",
    category: "Lip Products",
    price: 28,
    rating: 4.7,
    reviews: 768,
    popularity: 93,
    newest: 10,
    badges: ["New"],
    shades: ["#f2b6bc", "#d98b92", "#b75e68", "#8e3d4b"],
    description: "A plush, non-sticky lip oil with mirror shine, cushion comfort, and sheer nude-rose color.",
    ingredients: "Jojoba oil, cherry seed oil, vegan collagen, vitamin E.",
    images: [img("photo-1586495777744-4413f21062fa"), img("photo-1625093742435-6fa192b6fb10"), img("photo-1601049541289-9b1b7bbbfe19")],
  },
  {
    id: "lash-atelier-mascara",
    name: "Lash Atelier Mascara",
    brand: "Atelier Noir",
    category: "Eye Makeup",
    price: 32,
    rating: 4.8,
    reviews: 684,
    popularity: 89,
    newest: 6,
    badges: ["Length"],
    shades: ["#111111", "#3a2621"],
    description: "A sculpting mascara with couture volume, fanned-out lift, and zero-flake wear.",
    ingredients: "Rice bran wax, panthenol, flexible film formers.",
    images: [img("photo-1631214524020-7e18db9a8f92"), img("photo-1590156222384-61843d7f5bd5"), img("photo-1567721913486-6585f069b332")],
  },
  {
    id: "opal-eye-palette",
    name: "Opal Hour Eye Palette",
    brand: "Hush & Halo",
    category: "Eye Makeup",
    price: 62,
    oldPrice: 72,
    rating: 4.9,
    reviews: 532,
    popularity: 91,
    newest: 7,
    badges: ["Limited"],
    shades: ["#f5d9c9", "#ce9a80", "#9d5f57", "#6b3a40", "#2a1c20"],
    description: "Twelve dimensional neutrals, wet-look pearls, and rose-smoked mattes for elevated soft glam.",
    ingredients: "Mica, silica, shea esters, vitamin E.",
    images: [img("photo-1515688594390-b649af70d282"), img("photo-1522338242992-e1a54906a8da"), img("photo-1607602132700-068258431854")],
  },
  {
    id: "glass-skin-serum",
    name: "Glass Skin Prep Serum",
    brand: "Lumina Skin",
    category: "Skincare",
    price: 54,
    rating: 4.9,
    reviews: 1104,
    popularity: 94,
    newest: 5,
    badges: ["Clean"],
    shades: ["#f8ead9"],
    description: "A makeup-gripping serum that floods skin with hydration and leaves a refined, lit-from-within sheen.",
    ingredients: "Snow mushroom, niacinamide, hyaluronic acid, ceramide complex.",
    images: [img("photo-1620916566398-39f1143ab7be"), img("photo-1608248543803-ba4f8c70ae0b"), img("photo-1612817288484-6f916006741a")],
  },
  {
    id: "sculpting-brush-set",
    name: "Sculpting Brush Wardrobe",
    brand: "LUMINA Pro",
    category: "Makeup Brushes",
    price: 88,
    rating: 4.8,
    reviews: 412,
    popularity: 84,
    newest: 4,
    badges: ["Pro"],
    shades: ["#f3d0c5", "#bd8c70"],
    description: "Seven rose-gold vegan brushes engineered for complexion, contour, eyes, and seamless finishing.",
    ingredients: "Vegan fiber, recycled aluminum ferrules, FSC-certified wood.",
    images: [img("photo-1522335789203-aabd1fc54bc9"), img("photo-1526045478516-99145907023c"), img("photo-1512496015851-a90fb38ba796")],
  },
  {
    id: "silk-powder-veil",
    name: "Silk Powder Veil",
    brand: "Velour Lab",
    category: "Face Makeup",
    price: 42,
    rating: 4.7,
    reviews: 602,
    popularity: 82,
    newest: 3,
    badges: ["Blur"],
    shades: ["#f6dcc4", "#e3bd9f", "#c69271", "#8b5b45"],
    description: "A microfine setting powder that blurs texture while preserving natural dimension.",
    ingredients: "Silica, squalane, rice powder, soft-focus mineral blend.",
    images: [img("photo-1571781926291-c477ebfd024b"), img("photo-1617897903246-719242758050"), img("photo-1608979048467-6194dabc6a3d")],
  },
  {
    id: "signature-fragrance",
    name: "Skin Aura Eau de Parfum",
    brand: "LUMINA",
    category: "Fragrances",
    price: 76,
    rating: 4.6,
    reviews: 388,
    popularity: 78,
    newest: 2,
    badges: ["Warm"],
    shades: ["#f8ead9"],
    description: "A warm floral skin scent with pink pepper, vanilla orchid, amber silk, and soft musk.",
    ingredients: "Alcohol denat., fragrance, botanical extract accord.",
    images: [img("photo-1595425970377-c9703cf48b6d"), img("photo-1600612253971-422e7f7faeb6"), img("photo-1615634260167-c8cdede054de")],
  },
  {
    id: "vanity-edit-kit",
    name: "The Vanity Edit Kit",
    brand: "LUMINA",
    category: "Beauty Accessories",
    price: 46,
    rating: 4.7,
    reviews: 277,
    popularity: 80,
    newest: 1,
    badges: ["Gift"],
    shades: ["#f4b9c9", "#151011"],
    description: "A premium travel pouch with sponge duo, compact mirror, and rose-gold touch-up essentials.",
    ingredients: "Vegan leather, glass mirror, latex-free sponge.",
    images: [img("photo-1556228720-195a672e8a03"), img("photo-1608571423902-eed4a5ad8108"), img("photo-1596755389378-c31d21fd1273")],
  },
];

const categories = [
  ["Face Makeup", "photo-1608248597279-f99d160bfcbc"],
  ["Eye Makeup", "photo-1515688594390-b649af70d282"],
  ["Lip Products", "photo-1586495777744-4413f21062fa"],
  ["Skincare", "photo-1620916566398-39f1143ab7be"],
  ["Makeup Brushes", "photo-1526045478516-99145907023c"],
  ["Beauty Accessories", "photo-1556228720-195a672e8a03"],
  ["Fragrances", "photo-1595425970377-c9703cf48b6d"],
];

const app = document.querySelector("#app");
const modal = document.querySelector("[data-modal]");
const modalCard = document.querySelector("[data-modal-card]");

function money(value) {
  return `$${value.toFixed(2)}`;
}

function persist() {
  localStorage.setItem("luminaCart", JSON.stringify(state.cart));
  localStorage.setItem("luminaWishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("luminaRecent", JSON.stringify(state.recentlyViewed));
  document.querySelector("[data-cart-count]").textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function icon(name) {
  return `<i data-lucide="${name}"></i>`;
}

function renderIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function footer() {
  return document.querySelector("#footer-template").innerHTML;
}

function productCard(product) {
  const wished = state.wishlist.includes(product.id);
  return `
    <article class="product-card" data-product-card="${product.id}">
      <div class="product-card__media">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        <div class="product-card__badges">${product.badges.map((b) => `<span class="badge">${b}</span>`).join("")}</div>
        <div class="product-card__tools">
          <button class="icon-button" data-wishlist="${product.id}" aria-label="Add ${product.name} to wishlist">${icon(wished ? "heart" : "heart")}</button>
          <button class="icon-button" data-quick-view="${product.id}" aria-label="Quick view ${product.name}">${icon("eye")}</button>
        </div>
      </div>
      <div class="product-card__body">
        <div class="product-meta"><span>${product.brand}</span><span class="rating">${icon("star")} ${product.rating}</span></div>
        <h3>${product.name}</h3>
        <div class="price"><span>${money(product.price)}</span>${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ""}</div>
        <div class="button-row">
          <button class="btn btn--dark btn--small" data-add-cart="${product.id}">${icon("shopping-bag")} Add</button>
          <button class="btn btn--small" data-open-product="${product.id}">Details</button>
        </div>
      </div>
    </article>
  `;
}

function homePage() {
  const best = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const newest = [...products].sort((a, b) => b.newest - a.newest).slice(0, 4);
  return `
    <section class="hero">
      <div class="hero__content">
        <p class="eyebrow">Luxury beauty for every light</p>
        <h1>LUMINA BEAUTY</h1>
        <p>High-performance makeup, skin-first formulas, and luminous rituals designed for modern soft glamour.</p>
        <div class="hero__actions">
          <button class="btn btn--dark" data-route="shop">${icon("shopping-bag")} Shop best sellers</button>
          <button class="btn btn--ghost" data-open-shade>${icon("palette")} Find your shade</button>
        </div>
        <div class="hero__stats" aria-label="Brand highlights">
          <span><strong>42</strong> inclusive shades</span>
          <span><strong>98%</strong> loved the glow</span>
          <span><strong>2.4M</strong> community looks</span>
        </div>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container banner">
        <div class="banner__copy">
          <p class="eyebrow">Velvet Bloom Collection</p>
          <h2>Soft-focus skin. Rose-lit color.</h2>
          <p class="muted">Build a full ritual with complexion, blush, lip oil, and sculpting tools. Use LUMINA20 this week.</p>
          <button class="btn btn--dark" data-route="shop">Shop the edit</button>
        </div>
        <div class="banner__image"><img src="${img("photo-1596462502278-27bfdc403348", 1200)}" alt="Luxury makeup collection"></div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div><p class="eyebrow">Featured collections</p><h2>Beauty rituals</h2></div>
          <button class="btn btn--small" data-route="shop">View all</button>
        </div>
        <div class="grid grid--3">
          ${[
            ["Complexion Atelier", "Skin tints, powders, and glow prep.", "photo-1608248597279-f99d160bfcbc"],
            ["Rose Gold Glam", "Blush, shimmer, and sculpted eyes.", "photo-1515688594390-b649af70d282"],
            ["Nude Lip Wardrobe", "Gloss, oil, liner, and velvet color.", "photo-1586495777744-4413f21062fa"],
          ].map(([title, copy, photo]) => `
            <button class="collection-card" data-route="shop">
              <img src="${img(photo)}" alt="${title}">
              <span class="collection-card__body"><p class="eyebrow">Collection</p><h3>${title}</h3><span>${copy}</span></span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Best sellers</p><h2>Icon status</h2></div></div>
        <div class="grid grid--4">${best.map(productCard).join("")}</div>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Trending now</p><h2>Social glow</h2></div><button class="btn btn--small" data-route="shop">Shop trends</button></div>
        <div class="carousel">${products.slice(1, 8).map(productCard).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">New arrivals</p><h2>Fresh on the vanity</h2></div></div>
        <div class="grid grid--4">${newest.map(productCard).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Categories</p><h2>Shop your ritual</h2></div></div>
        <div class="grid grid--4">
          ${categories.map(([cat, photo]) => `<button class="category-card" data-shop-category="${cat}"><img src="${img(photo)}" alt="${cat}"><span class="category-card__body"><h3>${cat}</h3><span>Explore</span></span></button>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container grid grid--3">
        ${[
          ["The tint made my skin look expensive without hiding it.", "Maya R.", "Verified artist"],
          ["The shade finder matched me better than any counter visit.", "Arielle T.", "Lumina Rewards"],
          ["Every detail feels premium, from packaging to payoff.", "Sofia K.", "Beauty editor"],
        ].map(([quote, name, role]) => `<article class="testimonial"><p>"${quote}"</p><strong>${name}</strong><p class="muted">${role}</p></article>`).join("")}
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Beauty tips</p><h2>From the studio</h2></div></div>
        <div class="grid grid--3">
          ${[
            ["How to layer blush for a cloud-soft flush", "Start high on the cheek, then tap remaining pigment over the bridge of the nose."],
            ["The undertone test that never fails", "Compare rose gold and silver near the jawline in natural daylight."],
            ["Set makeup without losing glow", "Powder the center of the face and leave cheekbones softly reflective."],
          ].map(([title, copy]) => `<article class="tip-card"><p class="eyebrow">Guide</p><h3>${title}</h3><p class="muted">${copy}</p></article>`).join("")}
        </div>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">@luminabeauty</p><h2>Seen in real light</h2></div></div>
        <div class="instagram-grid">
          ${["photo-1522335789203-aabd1fc54bc9","photo-1596462502278-27bfdc403348","photo-1512496015851-a90fb38ba796","photo-1586495777744-4413f21062fa","photo-1608248597279-f99d160bfcbc","photo-1612817288484-6f916006741a"].map((photo) => `<a href="#shop" aria-label="Instagram post"><img src="${img(photo, 500)}" alt="Lumina Beauty social post" loading="lazy"></a>`).join("")}
        </div>
      </div>
    </section>
    ${footer()}
  `;
}

function shopPage() {
  return `
    <section class="page-title container">
      <p class="eyebrow">Shop Lumina</p>
      <h1>Luxury beauty edit</h1>
      <p>Filter by ritual, finish, brand, or price. Every product is cruelty-free and skin-first.</p>
    </section>
    <section class="container shop-layout">
      <aside class="filters glass-panel">
        <h2>Filters</h2>
        <label>Search<input data-search type="search" placeholder="Search products" value="${state.filters.search}"></label>
        <div class="filter-group">
          <strong>Categories</strong>
          ${categories.map(([cat]) => `<label class="check-row"><input type="checkbox" data-category-filter value="${cat}" ${state.filters.categories.includes(cat) ? "checked" : ""}> ${cat}</label>`).join("")}
        </div>
        <div class="filter-group">
          <strong>Brands</strong>
          ${[...new Set(products.map((p) => p.brand))].map((brand) => `<label class="check-row"><input type="checkbox" data-brand-filter value="${brand}" ${state.filters.brands.includes(brand) ? "checked" : ""}> ${brand}</label>`).join("")}
        </div>
        <div class="filter-group">
          <label><strong>Max price: <span data-price-value>${money(state.filters.maxPrice)}</span></strong><input data-price-filter type="range" min="20" max="100" value="${state.filters.maxPrice}"></label>
        </div>
        <button class="btn btn--small" data-clear-filters>Clear filters</button>
      </aside>
      <div>
        <div class="shop-toolbar glass-panel">
          <div class="toolbar-left"><span data-result-count></span></div>
          <div class="toolbar-right">
            <select data-sort aria-label="Sort products">
              <option value="popular" ${state.filters.sort === "popular" ? "selected" : ""}>Sort by popularity</option>
              <option value="newest" ${state.filters.sort === "newest" ? "selected" : ""}>Newest first</option>
              <option value="price-low" ${state.filters.sort === "price-low" ? "selected" : ""}>Price: low to high</option>
              <option value="price-high" ${state.filters.sort === "price-high" ? "selected" : ""}>Price: high to low</option>
            </select>
            <button class="view-button ${state.view === "grid" ? "is-active" : ""}" data-view="grid" aria-label="Grid view">${icon("layout-grid")}</button>
            <button class="view-button ${state.view === "list" ? "is-active" : ""}" data-view="list" aria-label="List view">${icon("list")}</button>
          </div>
        </div>
        <div class="products-grid ${state.view === "list" ? "is-list" : ""}" data-products-grid>
          <div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>
        </div>
        <div class="pagination"><button class="is-active">1</button><button>2</button><button>3</button></div>
      </div>
    </section>
    ${footer()}
  `;
}

function filteredProducts() {
  let list = products.filter((product) => {
    const text = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    return text.includes(state.filters.search.toLowerCase())
      && (!state.filters.categories.length || state.filters.categories.includes(product.category))
      && (!state.filters.brands.length || state.filters.brands.includes(product.brand))
      && product.price <= state.filters.maxPrice;
  });
  const sorters = {
    popular: (a, b) => b.popularity - a.popularity,
    newest: (a, b) => b.newest - a.newest,
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
  };
  return list.sort(sorters[state.filters.sort]);
}

function renderProductGrid() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) return;
  const list = filteredProducts();
  document.querySelector("[data-result-count]").textContent = `${list.length} products`;
  setTimeout(() => {
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<div class="glass-panel"><h2>No matches yet</h2><p class="muted">Try a different category, brand, or price range.</p></div>`;
    renderIcons();
  }, 220);
}

function productPage(product = products.find((p) => p.id === state.selectedProduct) || products[0]) {
  addRecent(product.id);
  return `
    <section class="container product-detail">
      <div class="product-gallery">
        <div class="thumbs">${product.images.map((src, i) => `<button data-thumb="${src}" aria-label="View image ${i + 1}"><img src="${src}" alt="${product.name} thumbnail"></button>`).join("")}</div>
        <div class="product-main-image"><img data-main-product-image src="${product.images[0]}" alt="${product.name} large product image"></div>
      </div>
      <article class="product-info glass-panel">
        <p class="eyebrow">${product.brand} / ${product.category}</p>
        <h1>${product.name}</h1>
        <p class="rating">${icon("star")} ${product.rating} rating from ${product.reviews.toLocaleString()} reviews</p>
        <div class="price"><span>${money(product.price)}</span>${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ""}</div>
        <p>${product.description}</p>
        <h3>Choose shade</h3>
        <div class="shades">${product.shades.map((shade, i) => `<button class="shade ${i === 0 ? "is-active" : ""}" style="background:${shade}" data-shade aria-label="Shade ${i + 1}"></button>`).join("")}</div>
        <div class="button-row" style="margin-top:1.2rem">
          <button class="btn btn--dark" data-add-cart="${product.id}">${icon("shopping-bag")} Add to cart</button>
          <button class="btn" data-buy-now="${product.id}">${icon("credit-card")} Buy now</button>
          <button class="icon-button" data-wishlist="${product.id}" aria-label="Wishlist">${icon("heart")}</button>
          <button class="icon-button" data-share="${product.id}" aria-label="Share">${icon("share-2")}</button>
        </div>
        <div class="accordion">
          <details open><summary>Description</summary><p class="muted">${product.description}</p></details>
          <details><summary>Ingredients</summary><p class="muted">${product.ingredients}</p></details>
          <details><summary>Reviews</summary><p class="muted">Customers love the luxe finish, shade flexibility, and long-wear comfort. Average rating: ${product.rating}/5.</p></details>
        </div>
      </article>
    </section>
    <section class="section container">
      <div class="section-head"><div><p class="eyebrow">Related products</p><h2>Complete the ritual</h2></div></div>
      <div class="grid grid--4">${products.filter((p) => p.category === product.category && p.id !== product.id).concat(products).slice(0, 4).map(productCard).join("")}</div>
    </section>
    <section class="section section--tight container">
      <div class="section-head"><div><p class="eyebrow">Recently viewed</p><h2>Your vanity trail</h2></div></div>
      <div class="carousel">${recentProducts().map(productCard).join("")}</div>
    </section>
    ${footer()}
  `;
}

function addRecent(id) {
  state.recentlyViewed = [id, ...state.recentlyViewed.filter((item) => item !== id)].slice(0, 6);
  persist();
}

function recentProducts() {
  const recent = state.recentlyViewed.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return recent.length ? recent : products.slice(0, 4);
}

function cartPage() {
  const lines = state.cart.map((item) => ({ ...item, product: products.find((p) => p.id === item.id) })).filter((item) => item.product);
  return `
    <section class="page-title container"><p class="eyebrow">Shopping bag</p><h1>Your cart</h1><p>${lines.length ? "Review your Lumina ritual before checkout." : "Your bag is ready for a little glow."}</p></section>
    <section class="container cart-layout">
      <div>${lines.length ? lines.map(cartLine).join("") : `<div class="glass-panel"><h2>Your cart is empty</h2><p class="muted">Add best sellers, new arrivals, or a full-face ritual.</p><button class="btn btn--dark" data-route="shop">Start shopping</button></div>`}</div>
      ${summaryCard()}
    </section>
    ${footer()}
  `;
}

function cartLine(item) {
  return `
    <article class="cart-line">
      <div class="cart-line__image"><img src="${item.product.images[0]}" alt="${item.product.name}"></div>
      <div>
        <p class="eyebrow">${item.product.brand}</p>
        <h3>${item.product.name}</h3>
        <p class="muted">${item.product.category}</p>
        <div class="qty">
          <button data-qty-minus="${item.id}" aria-label="Decrease quantity">${icon("minus")}</button>
          <strong>${item.qty}</strong>
          <button data-qty-plus="${item.id}" aria-label="Increase quantity">${icon("plus")}</button>
        </div>
      </div>
      <div><strong>${money(item.product.price * item.qty)}</strong><br><button class="btn btn--small" data-remove-cart="${item.id}">Remove</button></div>
    </article>
  `;
}

function totals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = localStorage.getItem("luminaCoupon") === "LUMINA20" ? subtotal * 0.2 : 0;
  const shipping = subtotal - discount > 75 || subtotal === 0 ? 0 : 7.95;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}

function summaryCard() {
  const t = totals();
  return `
    <aside class="summary glass-panel">
      <h2>Order summary</h2>
      <form class="inline-form" data-coupon-form><input placeholder="Coupon code" aria-label="Coupon code"><button class="btn btn--small">Apply</button></form>
      <div class="summary-row"><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div>
      <div class="summary-row"><span>Discount</span><strong>-${money(t.discount)}</strong></div>
      <div class="summary-row"><span>Shipping</span><strong>${t.shipping ? money(t.shipping) : "Free"}</strong></div>
      <label style="display:block;margin:1rem 0">Shipping estimate<select><option>United States</option><option>India</option><option>United Kingdom</option></select></label>
      <div class="summary-row total"><span>Total</span><strong>${money(t.total)}</strong></div>
      <button class="btn btn--dark" data-route="checkout" style="width:100%">${icon("lock")} Secure checkout</button>
    </aside>
  `;
}

function checkoutPage() {
  const steps = ["Address", "Payment", "Review"];
  return `
    <section class="page-title container"><p class="eyebrow">Secure checkout</p><h1>Complete your order</h1><p>Encrypted payments, flexible delivery, and beauty rewards on every purchase.</p></section>
    <section class="container checkout-layout">
      <div class="checkout-card">
        <div class="stepper">${steps.map((step, i) => `<button class="step ${state.checkoutStep === i ? "is-active" : ""}" data-checkout-step="${i}">${step}</button>`).join("")}</div>
        <div data-checkout-panel>${checkoutStepContent()}</div>
      </div>
      ${summaryCard()}
    </section>
    ${footer()}
  `;
}

function checkoutStepContent() {
  const panels = [
    `<form class="form-grid" data-working-form>
      <input required placeholder="First name" aria-label="First name"><input required placeholder="Last name" aria-label="Last name">
      <input required placeholder="Address" aria-label="Address"><input required placeholder="Apartment, suite" aria-label="Apartment">
      <input required placeholder="City" aria-label="City"><input required placeholder="Postal code" aria-label="Postal code">
      <button class="btn btn--dark" data-next-checkout type="button">Continue to payment</button>
    </form>`,
    `<form class="form-grid" data-working-form>
      <input required placeholder="Card number" aria-label="Card number"><input required placeholder="Name on card" aria-label="Name on card">
      <input required placeholder="MM / YY" aria-label="Expiry"><input required placeholder="CVC" aria-label="CVC">
      <p class="muted">${icon("shield-check")} PCI-ready visual prototype with secure payment indicators.</p>
      <button class="btn btn--dark" data-next-checkout type="button">Review order</button>
    </form>`,
    `<div><h2>Ready to glow</h2><p class="muted">Your address, payment, and rewards points are ready. Place order to complete the demo checkout.</p><button class="btn btn--dark" data-place-order>${icon("sparkles")} Place order</button></div>`,
  ];
  return panels[state.checkoutStep];
}

function accountPage() {
  return `
    <section class="page-title container"><p class="eyebrow">Lumina account</p><h1>Your beauty profile</h1><p>Manage orders, wishlist, saved addresses, and rewards points.</p></section>
    <section class="container account-grid">
      <aside class="account-card">
        <h2>Sign in</h2>
        <form data-working-form>
          <input type="email" placeholder="Email" aria-label="Email" required>
          <input type="password" placeholder="Password" aria-label="Password" required>
          <button class="btn btn--dark" style="width:100%">Login</button>
          <button class="btn" type="button" style="width:100%;margin-top:.6rem">Create account</button>
        </form>
      </aside>
      <div class="grid grid--2">
        <article class="account-card"><p class="eyebrow">Rewards</p><h2>Lumina Muse</h2><div class="rewards-ring"><span>720</span></div><p class="muted">Earn 2x points on complexion this week.</p></article>
        <article class="account-card"><p class="eyebrow">Orders</p><h2>Order history</h2><p>LB-2048: Velvet Skin Tint, Moonlit Lip Oil</p><p class="muted">Delivered June 5, 2026</p></article>
        <article class="account-card"><p class="eyebrow">Wishlist</p><h2>${state.wishlist.length} saved</h2><div class="carousel">${state.wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean).map(productCard).join("") || "<p class='muted'>Save favorites while shopping.</p>"}</div></article>
        <article class="account-card"><p class="eyebrow">Addresses</p><h2>Saved addresses</h2><p>Home - 24 Rose Avenue, New York</p><button class="btn btn--small">Add address</button></article>
      </div>
    </section>
    ${footer()}
  `;
}

function aboutPage() {
  return `
    <section class="section container about-hero">
      <div>
        <p class="eyebrow">Our story</p>
        <h1 class="page-title" style="padding:0;font-family:var(--font-display);font-size:clamp(3rem,7vw,6rem);line-height:.96">Beauty in every light</h1>
        <p class="muted">LUMINA BEAUTY was created for people who want performance makeup without losing the reality of skin. We blend modern artistry, inclusive shade intelligence, and responsible luxury.</p>
        <div class="grid grid--2">
          <div class="glass-panel"><h2>Mission</h2><p class="muted">Make everyday glamour more inclusive, intuitive, and skin-respecting.</p></div>
          <div class="glass-panel"><h2>Vision</h2><p class="muted">A beauty ritual that feels personal, elevated, and effortless from shade match to checkout.</p></div>
        </div>
      </div>
      <div class="about-image"><img src="${img("photo-1522338242992-e1a54906a8da", 1100)}" alt="Lumina Beauty brand story"></div>
    </section>
    <section class="section container">
      <div class="section-head"><div><p class="eyebrow">Team</p><h2>The artists behind Lumina</h2></div></div>
      <div class="grid grid--3">
        ${[
          ["Amara Vale", "Founder & Creative Director", "photo-1494790108377-be9c29b29330"],
          ["Noor Imani", "Lead Complexion Chemist", "photo-1534528741775-53994a69daeb"],
          ["Elena Park", "Global Artistry Director", "photo-1508214751196-bcfd4ca60f91"],
        ].map(([name, role, photo]) => `<article class="team-card"><img src="${img(photo, 700)}" alt="${name}"><div class="checkout-card"><h3>${name}</h3><p class="muted">${role}</p></div></article>`).join("")}
      </div>
    </section>
    <section class="section section--tight container banner">
      <div class="banner__copy"><p class="eyebrow">Sustainability</p><h2>Refillable where it matters. Responsible everywhere.</h2><p class="muted">We use FSC cartons, post-consumer aluminum, vegan brushes, and refill-first packaging across complexion launches.</p></div>
      <div class="banner__image"><img src="${img("photo-1556228453-efd6c1ff04f6", 1000)}" alt="Sustainable beauty packaging"></div>
    </section>
    ${footer()}
  `;
}

function contactPage() {
  return `
    <section class="page-title container"><p class="eyebrow">Contact</p><h1>We are here to help</h1><p>Ask about shades, orders, artistry appointments, or retail locations.</p></section>
    <section class="container contact-layout">
      <div class="contact-card">
        <h2>Send a message</h2>
        <form class="form-grid" data-working-form>
          <input placeholder="Name" aria-label="Name" required><input type="email" placeholder="Email" aria-label="Email" required>
          <select aria-label="Topic"><option>Shade match</option><option>Order support</option><option>Retail appointments</option></select>
          <input placeholder="Order number optional" aria-label="Order number">
          <textarea style="grid-column:1/-1;min-height:150px" placeholder="How can we help?" aria-label="Message" required></textarea>
          <button class="btn btn--dark">Submit</button>
        </form>
      </div>
      <div class="grid">
        <article class="contact-card"><p class="eyebrow">Live chat</p><h2>Beauty concierge</h2><p class="muted">Average response under two minutes.</p><button class="btn" data-open-assistant>Start chat</button></article>
        <article class="contact-card"><p class="eyebrow">Store locations</p><h2>Find Lumina</h2><p>New York Flagship - 24 Rose Avenue</p><p>Los Angeles Studio - 812 Melrose</p><p>London Beauty Suite - 9 Mayfair Lane</p></article>
      </div>
    </section>
    <section class="section container">
      <div class="section-head"><div><p class="eyebrow">FAQ</p><h2>Questions, answered</h2></div></div>
      ${[
        ["How do I find my shade?", "Use the shade finder button or ask the AI Beauty Assistant for undertone and finish guidance."],
        ["Is Lumina cruelty-free?", "Yes. Lumina is cruelty-free and prioritizes vegan formulas wherever performance allows."],
        ["Do you ship internationally?", "This prototype includes shipping estimates for major regions and free shipping thresholds."],
      ].map(([q, a]) => `<details class="faq-item"><summary>${q}</summary><p class="muted">${a}</p></details>`).join("")}
    </section>
    ${footer()}
  `;
}

function toolsModal(type) {
  const content = {
    shade: `
      <button class="icon-button" data-close-modal style="float:right" aria-label="Close">${icon("x")}</button>
      <div class="quick-view__body">
        <p class="eyebrow">Shade finder</p><h2>Find your Lumina tint</h2>
        <p class="muted">Choose the closest undertone and depth for a personalized starting point.</p>
        <form class="form-grid" data-shade-form>
          <select required><option>Neutral undertone</option><option>Cool undertone</option><option>Warm undertone</option><option>Olive undertone</option></select>
          <select required><option>Light medium depth</option><option>Fair depth</option><option>Medium tan depth</option><option>Deep rich depth</option></select>
          <select required><option>Natural finish</option><option>Dewy finish</option><option>Soft matte finish</option></select>
          <button class="btn btn--dark">Reveal match</button>
        </form>
        <div data-shade-result class="glass-panel" style="margin-top:1rem;display:none"></div>
      </div>`,
    quiz: `
      <button class="icon-button" data-close-modal style="float:right" aria-label="Close">${icon("x")}</button>
      <div class="quick-view__body">
        <p class="eyebrow">Beauty quiz</p><h2>Your glow profile</h2>
        <form data-quiz-form>
          <label>Preferred look<select><option>Soft everyday glam</option><option>Full event glam</option><option>Minimal skin-first glow</option></select></label>
          <label>Top concern<select><option>Long wear</option><option>Hydration</option><option>Texture blur</option></select></label>
          <button class="btn btn--dark">Build ritual</button>
        </form>
      </div>`,
    compare: `
      <button class="icon-button" data-close-modal style="float:right" aria-label="Close">${icon("x")}</button>
      <div class="quick-view__body"><p class="eyebrow">Product comparison</p><h2>Complexion comparison</h2>
      <div class="grid grid--2">${products.slice(0,2).map(productCard).join("")}</div></div>`,
    tryon: `
      <button class="icon-button" data-close-modal style="float:right" aria-label="Close">${icon("x")}</button>
      <div class="quick-view__body"><p class="eyebrow">Virtual try-on</p><h2>Studio mirror</h2><p class="muted">Preview shade families and finishes in a guided demo environment.</p>
      <div class="banner"><div class="banner__copy"><h2>Rose Glow</h2><p class="muted">Tap shades on product pages to simulate a finish change.</p></div><div class="banner__image"><img src="${img("photo-1512496015851-a90fb38ba796")}"></div></div></div>`,
  };
  openModal(content[type]);
}

function quickView(id) {
  const product = products.find((p) => p.id === id);
  openModal(`
    <div class="quick-view">
      <div><img src="${product.images[0]}" alt="${product.name}"></div>
      <div class="quick-view__body">
        <button class="icon-button" data-close-modal style="float:right" aria-label="Close">${icon("x")}</button>
        <p class="eyebrow">${product.brand}</p>
        <h2>${product.name}</h2>
        <p class="rating">${icon("star")} ${product.rating} / ${product.reviews.toLocaleString()} reviews</p>
        <p>${product.description}</p>
        <div class="price">${money(product.price)}</div>
        <div class="button-row">
          <button class="btn btn--dark" data-add-cart="${product.id}">Add to cart</button>
          <button class="btn" data-open-product="${product.id}">Details</button>
        </div>
      </div>
    </div>
  `);
}

function openModal(html) {
  modalCard.innerHTML = html;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  renderIcons();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}

function routeTo(route) {
  state.route = route || location.hash.replace("#", "") || "home";
  document.querySelectorAll(".nav__links a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${state.route}`));
  const routes = {
    home: homePage,
    shop: shopPage,
    product: () => productPage(),
    cart: cartPage,
    checkout: checkoutPage,
    account: accountPage,
    about: aboutPage,
    contact: contactPage,
  };
  app.innerHTML = `<div class="page">${(routes[state.route] || homePage)()}</div>`;
  app.focus({ preventScroll: true });
  persist();
  renderIcons();
  if (state.route === "shop") renderProductGrid();
}

function addToCart(id, qty = 1) {
  const found = state.cart.find((item) => item.id === id);
  if (found) found.qty += qty;
  else state.cart.push({ id, qty });
  persist();
  toast("Added to your Lumina bag");
}

function toast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.appendChild(node);
  requestAnimationFrame(() => node.classList.add("is-visible"));
  setTimeout(() => {
    node.classList.remove("is-visible");
    setTimeout(() => node.remove(), 260);
  }, 2200);
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("modal__backdrop")) {
    closeModal();
    return;
  }
  const target = event.target.closest("button, a, input");
  if (!target) return;

  const route = target.dataset.route;
  if (route) {
    location.hash = route;
    routeTo(route);
  }

  if (target.dataset.openMenu !== undefined) {
    document.querySelector("[data-mobile-drawer]").classList.add("is-open");
    document.querySelector("[data-mobile-drawer]").setAttribute("aria-hidden", "false");
  }
  if (target.dataset.closeMenu !== undefined || target.closest(".mobile-drawer a")) {
    document.querySelector("[data-mobile-drawer]").classList.remove("is-open");
    document.querySelector("[data-mobile-drawer]").setAttribute("aria-hidden", "true");
  }
  if (target.dataset.closePromo !== undefined) document.querySelector(".promo").style.display = "none";
  if (target.dataset.themeToggle !== undefined) {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("luminaTheme", document.documentElement.dataset.theme);
  }
  if (target.dataset.addCart) addToCart(target.dataset.addCart);
  if (target.dataset.buyNow) {
    addToCart(target.dataset.buyNow);
    location.hash = "checkout";
    routeTo("checkout");
  }
  if (target.dataset.removeCart) {
    state.cart = state.cart.filter((item) => item.id !== target.dataset.removeCart);
    persist();
    routeTo("cart");
  }
  if (target.dataset.qtyPlus) {
    state.cart.find((item) => item.id === target.dataset.qtyPlus).qty += 1;
    persist();
    routeTo("cart");
  }
  if (target.dataset.qtyMinus) {
    const item = state.cart.find((line) => line.id === target.dataset.qtyMinus);
    item.qty -= 1;
    if (item.qty <= 0) state.cart = state.cart.filter((line) => line.id !== item.id);
    persist();
    routeTo("cart");
  }
  if (target.dataset.wishlist) {
    const id = target.dataset.wishlist;
    state.wishlist = state.wishlist.includes(id) ? state.wishlist.filter((item) => item !== id) : [...state.wishlist, id];
    persist();
    toast(state.wishlist.includes(id) ? "Saved to wishlist" : "Removed from wishlist");
    if (state.route === "shop") renderProductGrid();
  }
  if (target.dataset.quickView) quickView(target.dataset.quickView);
  if (target.dataset.openProduct) {
    state.selectedProduct = target.dataset.openProduct;
    closeModal();
    location.hash = "product";
    routeTo("product");
  }
  if (target.dataset.thumb) document.querySelector("[data-main-product-image]").src = target.dataset.thumb;
  if (target.dataset.shade !== undefined) {
    document.querySelectorAll("[data-shade]").forEach((el) => el.classList.remove("is-active"));
    target.classList.add("is-active");
    toast("Shade selected");
  }
  if (target.dataset.share) {
    navigator.clipboard?.writeText(`${location.href.split("#")[0]}#product`);
    toast("Product link copied");
  }
  if (target.dataset.openAssistant !== undefined) {
    document.querySelector("[data-assistant]").classList.add("is-open");
    document.querySelector("[data-assistant]").setAttribute("aria-hidden", "false");
  }
  if (target.dataset.closeAssistant !== undefined) {
    document.querySelector("[data-assistant]").classList.remove("is-open");
    document.querySelector("[data-assistant]").setAttribute("aria-hidden", "true");
  }
  if (target.dataset.openShade !== undefined) toolsModal("shade");
  if (target.dataset.closeModal !== undefined) closeModal();
  if (target.dataset.shopCategory) {
    state.filters.categories = [target.dataset.shopCategory];
    location.hash = "shop";
    routeTo("shop");
  }
  if (target.dataset.filterCategory) {
    state.filters.categories = [target.dataset.filterCategory];
    routeTo("shop");
  }
  if (target.dataset.clearFilters !== undefined) {
    state.filters = { search: "", categories: [], brands: [], maxPrice: 90, sort: "popular" };
    routeTo("shop");
  }
  if (target.dataset.checkoutStep) {
    state.checkoutStep = Number(target.dataset.checkoutStep);
    routeTo("checkout");
  }
  if (target.dataset.nextCheckout !== undefined) {
    state.checkoutStep = Math.min(2, state.checkoutStep + 1);
    routeTo("checkout");
  }
  if (target.dataset.placeOrder !== undefined) {
    state.cart = [];
    persist();
    toast("Order placed. Welcome to the glow.");
    location.hash = "account";
    routeTo("account");
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-search]")) {
    state.filters.search = event.target.value;
    renderProductGrid();
  }
  if (event.target.matches("[data-category-filter]")) {
    state.filters.categories = [...document.querySelectorAll("[data-category-filter]:checked")].map((el) => el.value);
    renderProductGrid();
  }
  if (event.target.matches("[data-brand-filter]")) {
    state.filters.brands = [...document.querySelectorAll("[data-brand-filter]:checked")].map((el) => el.value);
    renderProductGrid();
  }
  if (event.target.matches("[data-price-filter]")) {
    state.filters.maxPrice = Number(event.target.value);
    document.querySelector("[data-price-value]").textContent = money(state.filters.maxPrice);
    renderProductGrid();
  }
  if (event.target.matches("[data-sort]")) {
    state.filters.sort = event.target.value;
    renderProductGrid();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-sort]")) {
    state.filters.sort = event.target.value;
    renderProductGrid();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.matches("[data-newsletter], [data-working-form]")) {
    event.preventDefault();
    toast("Submitted successfully");
  }
  if (event.target.matches("[data-coupon-form]")) {
    event.preventDefault();
    const code = event.target.querySelector("input").value.trim().toUpperCase();
    if (code === "LUMINA20") {
      localStorage.setItem("luminaCoupon", code);
      toast("20% Lumina discount applied");
    } else {
      toast("Try code LUMINA20");
    }
    routeTo(state.route);
  }
  if (event.target.matches("[data-assistant-form]")) {
    event.preventDefault();
    const input = event.target.querySelector("input");
    const value = input.value.trim();
    if (!value) return;
    const messages = document.querySelector("[data-assistant-messages]");
    messages.insertAdjacentHTML("beforeend", `<p class="user">${value}</p>`);
    const reply = value.toLowerCase().includes("shade")
      ? "Start with Velvet Skin Tint in a neutral undertone, then add Rose Glow Blush for dimension. I can open the shade finder for a tighter match."
      : "For a luxury soft glam ritual, pair Glass Skin Prep Serum, Velvet Skin Tint, Opal Hour Eye Palette, and Moonlit Lip Oil.";
    messages.insertAdjacentHTML("beforeend", `<p class="bot">${reply}</p>`);
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
  }
  if (event.target.matches("[data-shade-form]")) {
    event.preventDefault();
    const result = document.querySelector("[data-shade-result]");
    result.style.display = "block";
    result.innerHTML = `<h3>Your match: Shade 240N</h3><p class="muted">Recommended finish: Velvet Skin Tint with Rose Glow Liquid Blush in Muse.</p><button class="btn btn--dark btn--small" data-open-product="velvet-skin-tint">Shop match</button>`;
    renderIcons();
  }
  if (event.target.matches("[data-quiz-form]")) {
    event.preventDefault();
    closeModal();
    toolsModal("compare");
  }
});

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (!viewButton) return;
  state.view = viewButton.dataset.view;
  document.querySelector("[data-products-grid]").classList.toggle("is-list", state.view === "list");
  document.querySelectorAll("[data-view]").forEach((button) => button.classList.toggle("is-active", button === viewButton));
});

window.addEventListener("hashchange", () => routeTo(location.hash.replace("#", "") || "home"));

document.documentElement.dataset.theme = localStorage.getItem("luminaTheme") || "light";
persist();
routeTo(location.hash.replace("#", "") || "home");

setTimeout(() => {
  const bar = document.createElement("div");
  bar.className = "glass-panel";
  bar.style.cssText = "position:fixed;left:1rem;bottom:1rem;z-index:50;display:flex;gap:.5rem;align-items:center;padding:.65rem";
  bar.innerHTML = `<button class="btn btn--small" data-open-shade>${icon("palette")} Shade finder</button><button class="btn btn--small" onclick="toolsModal('quiz')">${icon("sparkles")} Quiz</button><button class="btn btn--small" onclick="toolsModal('tryon')">${icon("scan-face")} Try-on</button><button class="btn btn--small" onclick="toolsModal('compare')">${icon("scale")} Compare</button>`;
  document.body.appendChild(bar);
  renderIcons();
}, 500);
