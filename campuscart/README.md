# 📦 CampusCart Book & Gear

A student classifieds website for buying, selling and exchanging used textbooks, calculators and lab equipment on campus.

> **Zynvex Solutions — Internship Program (Batch 6)**
> **Intern:** Abdullah Awan · **Internship ID:** ZYNVEX-CERT-2455
> **Track:** Web Development · **Project Code:** WEB-01

---

## 🚀 Current Status: Module 3 — Secondary Features ✅

**Timeline:** Dec 14, 2026 – Dec 20, 2026

### What's done in Module 3

- [x] **Keyword search** on the Browse page (searches title, description, location, seller and category; every word must match)
- [x] **Category filter chips** with item counts, plus a **condition filter** and **sort** (newest, price low→high, high→low)
- [x] Filters saved in the URL, e.g. `browse.html?q=casio&category=calculators`, so results can be bookmarked or shared
- [x] Homepage search bar and category tiles open Browse with the right filter
- [x] **Form validation** with clear messages under each field, an error summary and focus on the first problem
- [x] Inputs cleaned before saving (extra spaces removed, phone numbers like `+92 300-123 4567` saved as `03001234567`)
- [x] **Empty results** screen with a "Clear all filters" button
- [x] **Invalid inputs handled:** bad filter values in the link, broken localStorage data, and letters/symbols in the price box
- [x] **Mobile & tablet polish:** hamburger menu up to 820px, scrollable category chips on phones, stacked search controls
- [x] Price 0 shows as **Free**

### Validation rules

| Field | Rule |
|-------|------|
| Title | Required, 5–80 characters, must contain letters |
| Category / Condition | Required, must be from the list |
| Price | Required, whole number from 0 to 500,000 |
| Description | Optional, max 500 characters |
| Name | Required, 3–50 characters, letters, spaces, `.` `'` `-` only |
| Phone | Required, valid Pakistani mobile (03XXXXXXXXX, +92… also accepted) |
| Email | Optional, must be a valid address |
| Meet-up spot | Required, 2–50 characters |

### Module 2 — Core Logic & Data ✅ (Dec 07 – Dec 13)

- [x] All listings saved in browser **localStorage** (seeded with 8 sample listings on first visit)
- [x] **Add** a listing through the Sell form
- [x] **View** a listing on its own detail page (`listing.html?id=...`)
- [x] **Edit** your own listings (`sell.html?edit=...`, form comes pre-filled)
- [x] **Delete** your own listings with a confirm popup
- [x] **My Listings** page to manage everything you posted
- [x] **Contact Seller** popup with WhatsApp, Call, Email and Copy number
- [x] Reusable modal, confirm dialog, toast messages and empty states
- [x] User text is escaped before display (safe against HTML/script injection)
- [x] "Not found" page for deleted or wrong listing links

### Module 1 — Foundation & UI ✅ (Nov 30 – Dec 06)

- [x] Repo and folder structure, responsive header/footer with mobile menu
- [x] Homepage (hero, stats, categories, latest listings, how it works, CTA)
- [x] Listing cards, navigation, reusable UI components

---

## 🔄 How the Data Works

```
sell.html ──(add / edit)──► storage.js ──► localStorage["campuscart_listings"]
                                 ▲
browse / listing / my-listings ──┘ (read & delete)
```

Each listing is stored as:

```json
{
  "id": "l1abc23",
  "title": "Casio fx-991ES Plus",
  "category": "calculators",
  "price": 3200,
  "condition": "Like New",
  "description": "Used for one semester.",
  "seller": "Hamza Tariq",
  "phone": "03011234567",
  "email": "",
  "location": "CS Block",
  "mine": true,
  "createdAt": 1765600000000,
  "updatedAt": 1765600000000
}
```

`mine: true` marks listings posted from this browser. Only those can be edited or deleted
(there is no login yet). Sample listings show a **Contact Seller** button instead.

To start fresh, use **Reset demo data** at the bottom of the My Listings page.

---

## 🛠️ Tech Stack

| Area | Tools |
|------|-------|
| Markup | HTML5 |
| Styling | CSS3 (Flexbox, Grid, CSS variables, media queries) |
| Logic | JavaScript (Vanilla, no frameworks) |
| Storage | Browser localStorage |
| Tools | VS Code, Git & GitHub |
| Hosting | GitHub Pages / Netlify *(Module 4)* |

---

## 📁 Project Structure

```
campuscart/
├── index.html          # Homepage
├── browse.html         # All listings
├── sell.html           # Add / edit listing form
├── listing.html        # Listing detail + contact seller
├── my-listings.html    # Manage your listings (edit / delete)
├── about.html          # About the project
├── css/
│   └── style.css       # Global styles, components, responsive rules
├── js/
│   ├── data.js         # Categories, conditions, sample listings
│   ├── storage.js      # localStorage CRUD (add, get, update, delete, reset)
│   ├── validate.js     # Form validation rules & live error messages
│   ├── browse.js       # Search, filters & sort
│   ├── components.js   # Reusable UI (Header, Footer, ListingCard, Modal, Toast...)
│   ├── main.js         # Home & About pages
│   ├── sell.js         # Add / edit form logic
│   ├── listing.js      # Detail page, contact & delete
│   └── my-listings.js  # My Listings page
├── assets/             # Images and icons
├── .gitignore
└── README.md
```

---

## 🧩 Reusable Components

All components live in `js/components.js` and return HTML strings, so every page shares the same UI:

| Component | Purpose |
|-----------|---------|
| `Header()` | Logo, nav links, active page, mobile toggle |
| `Footer()` | About text, quick links, categories, copyright |
| `ListingCard(item)` | Card for one listing |
| `CategoryTile(cat)` | Clickable category box |
| `ConditionBadge(condition)` | Coloured badge: New / Like New / Good / Fair |
| `OwnerRow(item)` | Row with View / Edit / Delete on My Listings |
| `EmptyState(...)` | Friendly message when there's nothing to show |
| `openModal()` / `closeModal()` | Reusable popup (closes on ✕, Esc or outside click) |
| `confirmDialog(...)` | Yes/No popup used before deleting |
| `openContactModal(item)` | Seller contact popup |
| `showToast(msg)` | Small success / error message |
| `renderList(id, items, component)` | Renders any list into a container |

---

## ▶️ How to Run

No install or build step needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/abduawan05/Campus-Cart.git
   cd Campus-Cart
   ```
2. In VS Code, right-click `index.html` → **Open with Live Server** (recommended),
   or just open `index.html` in your browser.

---

## 📱 Responsive Breakpoints

| Screen | Width | Layout |
|--------|-------|--------|
| Desktop | > 900px | Full nav, 4-column categories |
| Tablet | ≤ 900px | Stacked hero, 2-column categories |
| Tablet / Mobile | ≤ 820px | Hamburger menu, single-column stats |
| Phone | ≤ 600px | Stacked search & filters, scrollable category chips |
| Small phone | ≤ 480px | Single-column footer |

---

## 🗓️ Development Plan

| Module | Dates | Focus | Status |
|--------|-------|-------|--------|
| 1. Foundation & UI | Nov 30 – Dec 06, 2026 | Repo, layout, header/footer, homepage, cards, navigation | ✅ Done |
| 2. Core Logic & Data | Dec 07 – Dec 13, 2026 | Add/view/edit/delete listings with localStorage, detail view, seller contact modal | ✅ Done |
| 3. Secondary Features | Dec 14 – Dec 20, 2026 | Category filters, keyword search, form validation, empty states, mobile/tablet polish | ✅ Done |
| 4. Testing & Release | Dec 21 – Dec 27, 2026 | Testing, bug fixes, deploy to GitHub Pages / Netlify, README + screenshots | ⏳ Next |

---

## 📸 Screenshots

*Will be added in Module 4.*

---

## 👤 Author

**Abdullah Awan** — Web Development Intern, Zynvex Solutions (Batch 6)
