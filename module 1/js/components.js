/* =========================================================
   CampusCart — Reusable UI components (Module 1)
   Each function returns an HTML string or mounts markup,
   so every page shares the same header, footer and cards.
   ========================================================= */

const NAV_ITEMS = [
  { href: "index.html", label: "Home" },
  { href: "browse.html", label: "Browse" },
  { href: "sell.html", label: "Sell an Item" },
  { href: "about.html", label: "About" },
];

/* ---------- Helpers ---------- */
function currentPage() {
  const file = window.location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

function formatPrice(amount) {
  return "Rs " + amount.toLocaleString("en-PK");
}

function timeAgo(days) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return days + " days ago";
}

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

/* ---------- Header ---------- */
function Header() {
  const page = currentPage();
  const links = NAV_ITEMS.map(
    (item) =>
      `<li><a href="${item.href}" class="${item.href === page ? "active" : ""}">${item.label}</a></li>`
  ).join("");

  return `
    <header class="site-header">
      <nav class="container nav" aria-label="Main navigation">
        <a href="index.html" class="logo">📦 <b>Campus<span>Cart</span></b></a>
        <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
        <ul class="nav-links">${links}</ul>
      </nav>
    </header>`;
}

/* ---------- Footer ---------- */
function Footer() {
  const year = new Date().getFullYear();
  const links = NAV_ITEMS.map((i) => `<li><a href="${i.href}">${i.label}</a></li>`).join("");
  const cats = CATEGORIES.map((c) => `<li><a href="browse.html">${c.name}</a></li>`).join("");

  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a href="index.html" class="logo">📦 <b>Campus<span>Cart</span></b></a>
          <p>A student marketplace for buying, selling and exchanging used textbooks,
          calculators and lab equipment on campus.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>${links}</ul>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>${cats}</ul>
        </div>
      </div>
      <div class="footer-bottom">
        © ${year} CampusCart Book &amp; Gear · Built by Abdullah Awan
      </div>
    </footer>`;
}

/* ---------- Condition badge ---------- */
function ConditionBadge(condition) {
  const cls = "badge-" + condition.toLowerCase().replace(/\s+/g, "-");
  return `<span class="badge ${cls}">${condition}</span>`;
}

/* ---------- Listing card ---------- */
function ListingCard(item) {
  const cat = getCategory(item.category);
  return `
    <article class="card" data-id="${item.id}">
      <div class="card-media">
        ${ConditionBadge(item.condition)}
        <span aria-hidden="true">${cat.icon}</span>
      </div>
      <div class="card-body">
        <span class="card-category">${cat.name}</span>
        <h3 class="card-title">${item.title}</h3>
        <span class="card-price">${formatPrice(item.price)}</span>
        <div class="card-meta">
          <span>📍 ${item.location}</span>
          <span>${timeAgo(item.postedDays)}</span>
        </div>
      </div>
      <div class="card-footer">
        <button class="btn btn-outline btn-sm" type="button">View Details</button>
      </div>
    </article>`;
}

/* ---------- Category tile ---------- */
function CategoryTile(cat) {
  return `
    <a href="browse.html" class="category-tile">
      <div class="icon" aria-hidden="true">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
    </a>`;
}

/* ---------- Render helpers ---------- */
function renderList(targetId, items, component) {
  const el = document.getElementById(targetId);
  if (el) el.innerHTML = items.map(component).join("");
}

function mountLayout() {
  document.body.insertAdjacentHTML("afterbegin", Header());
  document.body.insertAdjacentHTML("beforeend", Footer());

  // Mobile menu toggle
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
  });
}
