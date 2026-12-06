# 📦 CampusCart Book & Gear

A student classifieds website for buying, selling and exchanging used textbooks, calculators and lab equipment on campus.

> **Zynvex Solutions — Internship Program (Batch 6)**
> **Intern:** Abdullah Awan · **Internship ID:** ZYNVEX-CERT-2455
> **Track:** Web Development · **Project Code:** WEB-01

---

## 🚀 Current Status: Module 1 — Foundation & UI ✅

**Timeline:** Nov 30, 2026 – Dec 06, 2026

### What's done in Module 1

- [x] GitHub repository and project folder structure
- [x] Responsive header with active-page highlight and mobile menu (hamburger)
- [x] Responsive footer with quick links and categories
- [x] Homepage: hero section, stats strip, category tiles, latest listings, "How it works", call-to-action
- [x] Listing cards showing category, title, price, condition badge, location and time posted
- [x] Navigation between 4 pages: Home, Browse, Sell, About
- [x] Reusable UI components (header, footer, listing card, category tile, condition badge, buttons)
- [x] Sample listing data to test the layout

---

## 🛠️ Tech Stack

| Area | Tools |
|------|-------|
| Markup | HTML5 |
| Styling | CSS3 (Flexbox, Grid, CSS variables, media queries) |
| Logic | JavaScript (Vanilla, no frameworks) |
| Storage | Browser localStorage *(Module 2)* |
| Tools | VS Code, Git & GitHub |
| Hosting | GitHub Pages / Netlify *(Module 4)* |

---

## 📁 Project Structure

```
campuscart/
├── index.html          # Homepage
├── browse.html         # All listings
├── sell.html           # Post an item (form in Module 2)
├── about.html          # About the project
├── css/
│   └── style.css       # Global styles, components, responsive rules
├── js/
│   ├── data.js         # Categories + sample listings
│   ├── components.js   # Reusable UI components (Header, Footer, ListingCard...)
│   └── main.js         # Mounts layout and renders each page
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
| `renderList(id, items, component)` | Renders any list into a container |

---

## ▶️ How to Run

No install or build step needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/campuscart.git
   cd campuscart
   ```
2. Open `index.html` in your browser
   — or in VS Code, right-click `index.html` → **Open with Live Server**.

---

## 📱 Responsive Breakpoints

| Screen | Width | Layout |
|--------|-------|--------|
| Desktop | > 900px | Full nav, 4-column categories |
| Tablet | ≤ 900px | Stacked hero, 2-column categories |
| Mobile | ≤ 700px | Hamburger menu, single-column stats |
| Small phone | ≤ 480px | Single-column footer |

---

## 🗓️ Development Plan

| Module | Dates | Focus | Status |
|--------|-------|-------|--------|
| 1. Foundation & UI | Nov 30 – Dec 06, 2026 | Repo, layout, header/footer, homepage, cards, navigation | ✅ Done |
| 2. Core Logic & Data | Dec 07 – Dec 13, 2026 | Add/view/edit/delete listings with localStorage, detail view, seller contact modal | ⏳ Next |
| 3. Secondary Features | Dec 14 – Dec 20, 2026 | Category filters, keyword search, form validation, empty states, mobile/tablet polish | 🔜 |
| 4. Testing & Release | Dec 21 – Dec 27, 2026 | Testing, bug fixes, deploy to GitHub Pages / Netlify, README + screenshots | 🔜 |

---

## 📸 Screenshots

*Will be added in Module 4.*

---

## 👤 Author

**Abdullah Awan** — Web Development Intern, Zynvex Solutions (Batch 6)
