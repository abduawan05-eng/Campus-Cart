/* =========================================================
   CampusCart — Reusable UI components
   Each function returns an HTML string or mounts markup,
   so every page shares the same header, footer, cards,
   modal and toast.
   ========================================================= */

const NAV_ITEMS = [
  { href: "index.html", label: "Home" },
  { href: "browse.html", label: "Browse" },
  { href: "sell.html", label: "Sell an Item" },
  { href: "my-listings.html", label: "My Listings" },
  { href: "about.html", label: "About" },
];

/* ---------- Helpers ---------- */
function currentPage() {
  const file = window.location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

/* Escape user text before putting it in HTML (prevents XSS) */
function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Trim and collapse repeated spaces */
function cleanText(value) {
  return String(value ?? "").trim().replace(/[ \t]+/g, " ");
}

function formatPrice(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return "Price on request";
  if (n === 0) return "Free";
  return "Rs " + n.toLocaleString("en-PK");
}

function timeAgo(timestamp) {
  const days = Math.floor((Date.now() - timestamp) / (24 * 60 * 60 * 1000));
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  return days + " days ago";
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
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
  const cats = CATEGORIES.map((c) => `<li><a href="browse.html?category=${c.id}">${c.name}</a></li>`).join("");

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
  const cls = "badge-" + String(condition).toLowerCase().replace(/\s+/g, "-");
  return `<span class="badge ${cls}">${escapeHTML(condition)}</span>`;
}

/* ---------- Listing card ---------- */
function ListingCard(item) {
  const cat = getCategory(item.category);
  const url = `listing.html?id=${encodeURIComponent(item.id)}`;
  return `
    <article class="card" data-id="${escapeHTML(item.id)}">
      <a href="${url}" class="card-media" aria-label="View ${escapeHTML(item.title)}">
        ${ConditionBadge(item.condition)}
        ${item.mine ? '<span class="badge badge-mine">Your listing</span>' : ""}
        <span aria-hidden="true">${cat.icon}</span>
      </a>
      <div class="card-body">
        <span class="card-category">${cat.name}</span>
        <h3 class="card-title"><a href="${url}">${escapeHTML(item.title)}</a></h3>
        <span class="card-price">${formatPrice(item.price)}</span>
        <div class="card-meta">
          <span>📍 ${escapeHTML(item.location)}</span>
          <span>${timeAgo(item.createdAt)}</span>
        </div>
      </div>
      <div class="card-footer">
        <a href="${url}" class="btn btn-outline btn-sm">View Details</a>
      </div>
    </article>`;
}

/* ---------- Owner row (used on My Listings page) ---------- */
function OwnerRow(item) {
  const cat = getCategory(item.category);
  const id = encodeURIComponent(item.id);
  return `
    <article class="owner-row" data-id="${escapeHTML(item.id)}">
      <div class="owner-icon" aria-hidden="true">${cat.icon}</div>
      <div class="owner-info">
        <a href="listing.html?id=${id}" class="owner-title">${escapeHTML(item.title)}</a>
        <div class="owner-meta">
          ${formatPrice(item.price)} · ${cat.name} · ${ConditionBadge(item.condition)} · Posted ${formatDate(item.createdAt)}
        </div>
      </div>
      <div class="owner-actions">
        <a href="listing.html?id=${id}" class="btn btn-outline btn-sm">View</a>
        <a href="sell.html?edit=${id}" class="btn btn-outline btn-sm">Edit</a>
        <button type="button" class="btn btn-danger btn-sm" data-delete="${escapeHTML(item.id)}">Delete</button>
      </div>
    </article>`;
}

/* ---------- Category tile ---------- */
function CategoryTile(cat) {
  const count = getAllListings().filter((l) => l.category === cat.id).length;
  return `
    <a href="browse.html?category=${cat.id}" class="category-tile">
      <div class="icon" aria-hidden="true">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
      <span class="tile-count">${count} ${count === 1 ? "item" : "items"}</span>
    </a>`;
}

/* ---------- Empty state ---------- */
function EmptyState(icon, title, text, actionHref, actionLabel) {
  return `
    <div class="empty-state">
      <div class="empty-icon" aria-hidden="true">${icon}</div>
      <h3>${title}</h3>
      <p>${text}</p>
      ${actionHref ? `<a href="${actionHref}" class="btn btn-primary">${actionLabel}</a>` : ""}
    </div>`;
}

/* ---------- Modal (reusable) ---------- */
let lastFocused = null;

function openModal(title, bodyHTML, footerHTML = "") {
  closeModal();
  lastFocused = document.activeElement;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="modal-overlay" id="modal">
       <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
         <div class="modal-head">
           <h3 id="modal-title">${title}</h3>
           <button type="button" class="modal-close" aria-label="Close">✕</button>
         </div>
         <div class="modal-body">${bodyHTML}</div>
         ${footerHTML ? `<div class="modal-foot">${footerHTML}</div>` : ""}
       </div>
     </div>`
  );

  const overlay = document.getElementById("modal");
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest(".modal-close") || e.target.closest("[data-close]")) {
      closeModal();
    }
  });
  document.addEventListener("keydown", escClose);
  document.body.classList.add("no-scroll");
  overlay.querySelector(".modal-close").focus();
  return overlay;
}

function closeModal() {
  const overlay = document.getElementById("modal");
  if (!overlay) return;
  overlay.remove();
  document.removeEventListener("keydown", escClose);
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

function escClose(e) {
  if (e.key === "Escape") return closeModal();

  // Keep Tab focus inside the open modal
  if (e.key === "Tab") {
    const modal = document.querySelector("#modal .modal");
    if (!modal) return;
    const items = [...modal.querySelectorAll("a[href], button, input, select, textarea")].filter(
      (el) => !el.disabled && el.offsetParent !== null
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

/* Confirm dialog built on the modal (instead of window.confirm) */
function confirmDialog(title, message, confirmLabel, onConfirm) {
  const overlay = openModal(
    title,
    `<p>${message}</p>`,
    `<button type="button" class="btn btn-outline" data-close>Cancel</button>
     <button type="button" class="btn btn-danger" id="confirm-yes">${confirmLabel}</button>`
  );
  overlay.querySelector("#confirm-yes").addEventListener("click", () => {
    closeModal();
    onConfirm();
  });
}

/* ---------- Seller contact modal ---------- */
function toWhatsAppNumber(phone) {
  // 03001234567 -> 923001234567
  const digits = String(phone).replace(/\D/g, "");
  return digits.startsWith("0") ? "92" + digits.slice(1) : digits;
}

function openContactModal(item) {
  const msg = encodeURIComponent(`Hi ${item.seller}, is your "${item.title}" on CampusCart still available?`);
  const wa = `https://wa.me/${toWhatsAppNumber(item.phone)}?text=${msg}`;

  const emailRow = item.email
    ? `<a class="contact-option" href="mailto:${escapeHTML(item.email)}?subject=${encodeURIComponent("CampusCart: " + item.title)}">
         <span>✉️</span><div><strong>Email</strong><small>${escapeHTML(item.email)}</small></div>
       </a>`
    : "";

  const overlay = openModal(
    "Contact Seller",
    `<div class="contact-seller">
       <div class="avatar">${escapeHTML(item.seller.charAt(0).toUpperCase())}</div>
       <div>
         <strong>${escapeHTML(item.seller)}</strong>
         <small>📍 Meet at ${escapeHTML(item.location)}</small>
       </div>
     </div>
     <p class="contact-item">About: <strong>${escapeHTML(item.title)}</strong> — ${formatPrice(item.price)}</p>
     <div class="contact-options">
       <a class="contact-option" href="${wa}" target="_blank" rel="noopener">
         <span>💬</span><div><strong>WhatsApp</strong><small>${escapeHTML(item.phone)}</small></div>
       </a>
       <a class="contact-option" href="tel:${escapeHTML(item.phone)}">
         <span>📞</span><div><strong>Call</strong><small>${escapeHTML(item.phone)}</small></div>
       </a>
       ${emailRow}
     </div>
     <button type="button" class="btn btn-outline btn-sm copy-btn" id="copy-phone">📋 Copy number</button>
     <p class="safety-tip">🛡️ Meet in a public place on campus and check the item before paying.</p>`
  );

  overlay.querySelector("#copy-phone").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(item.phone);
      e.target.textContent = "✅ Copied";
    } catch {
      e.target.textContent = item.phone;
    }
  });
}

/* ---------- Toast (small popup message) ---------- */
function showToast(message, type = "success") {
  let box = document.getElementById("toast-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast-box";
    box.setAttribute("aria-live", "polite");
    document.body.appendChild(box);
  }
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  box.appendChild(toast);
  setTimeout(() => toast.classList.add("hide"), 2800);
  setTimeout(() => toast.remove(), 3200);
}

/* Show a toast after redirecting to another page */
function queueToast(message, type = "success") {
  try {
    sessionStorage.setItem("campuscart_toast", JSON.stringify({ message, type }));
  } catch {
    /* storage blocked: skip the message */
  }
}

function flushToast() {
  try {
    const raw = sessionStorage.getItem("campuscart_toast");
    if (!raw) return;
    sessionStorage.removeItem("campuscart_toast");
    const { message, type } = JSON.parse(raw);
    showToast(message, type);
  } catch {
    /* ignore */
  }
}

/* ---------- Render helpers ---------- */
function renderList(targetId, items, component) {
  const el = document.getElementById(targetId);
  if (el) el.innerHTML = items.map(component).join("");
  return el;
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

  flushToast();

  if (typeof storageAvailable === "function" && !storageAvailable()) {
    document.querySelector("main")?.insertAdjacentHTML(
      "afterbegin",
      `<div class="storage-warning" role="alert">⚠️ Your browser is blocking storage (private mode?). Listings you post won't be saved.</div>`
    );
  }
}
