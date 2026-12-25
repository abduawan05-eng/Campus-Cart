# 📦 CampusCart Book & Gear

A student classifieds website for buying, selling and exchanging used textbooks, calculators and lab equipment on campus.

**🌐 Live site:** https://abduawan05.github.io/Campus-Cart/

> **Zynvex Solutions — Internship Program (Batch 6)**
> **Intern:** Abdullah Awan · **Internship ID:** ZYNVEX-CERT-2455
> **Track:** Web Development · **Project Code:** WEB-01
> **Supervisor:** Muhammad Usman, Frontend Web Developer

![CampusCart homepage](screenshots/home.png)

---

## ✅ Project Status: Complete (all 4 modules)

| Module | Dates | Focus | Status |
|--------|-------|-------|:------:|
| 1. Foundation & UI | Nov 30 – Dec 06, 2026 | Repo, layout, header/footer, homepage, cards, navigation | ✅ |
| 2. Core Logic & Data | Dec 07 – Dec 13, 2026 | Add/view/edit/delete with localStorage, detail page, seller contact modal | ✅ |
| 3. Secondary Features | Dec 14 – Dec 20, 2026 | Search, filters, sort, form validation, empty states, mobile/tablet polish | ✅ |
| 4. Testing & Release | Dec 21 – Dec 27, 2026 | Unit + end-to-end tests, bug fixes, deployment, README & screenshots | ✅ |

---

## ✨ Features

**Browse & search**
- Keyword search across title, description, location, seller, condition and category
- Category filter chips with item counts, condition filter and sorting (newest, price ↑, price ↓)
- Filters saved in the URL, so results can be bookmarked or shared
- Friendly "no results" screen with a one-click Clear filters button

**Listings**
- Post, view, edit and delete listings (saved in the browser with localStorage)
- Condition badges: New, Like New, Good, Fair; price 0 shows as **Free**
- **My Listings** page to manage everything you posted
- Only listings posted from your browser can be edited or deleted

**Contact seller**
- Popup with WhatsApp (pre-written message), Call, Email and Copy number
- Safety tip for meeting on campus

**Quality**
- Form validation with clear messages under each field
- User input escaped before display (safe against HTML/script injection)
- Responsive on phones, tablets and desktops
- Keyboard-friendly popups, visible focus, reduced-motion support
- Handles bad links, missing listings, corrupted data and blocked storage without crashing

---

## 📸 Screenshots

| Browse & search | Listing detail |
|---|---|
| ![Browse](screenshots/browse-search.png) | ![Detail](screenshots/listing-detail.png) |

| Form validation | My Listings |
|---|---|
| ![Validation](screenshots/sell-validation.png) | ![My Listings](screenshots/my-listings.png) |

| Mobile: Browse | Mobile: Contact seller | Unit tests |
|---|---|---|
| ![Mobile browse](screenshots/browse-mobile.png) | ![Contact modal](screenshots/contact-modal-mobile.png) | ![Tests](screenshots/unit-tests.png) |

---

## 🛠️ Tech Stack

| Area | Tools |
|------|-------|
| Markup | HTML5 |
| Styling | CSS3 (Flexbox, Grid, CSS variables, media queries) |
| Logic | JavaScript (Vanilla, ES2020, no frameworks) |
| Storage | Browser localStorage |
| Testing | Browser unit-test page, Playwright end-to-end tests |
| Tools | VS Code, Live Server, Git & GitHub |
| Hosting | GitHub Pages (Netlify also supported) |

---

## 📁 Project Structure

```
Campus-Cart/
├── index.html          # Homepage with search
├── browse.html         # Search, filters, sort
├── listing.html        # Listing detail + contact seller
├── sell.html           # Add / edit listing form
├── my-listings.html    # Manage your listings
├── about.html          # About the project
├── 404.html            # Page not found
├── css/
│   └── style.css       # All styles (components, responsive, print)
├── js/
│   ├── data.js         # Categories, conditions, sample listings
│   ├── storage.js      # localStorage CRUD + safety checks
│   ├── components.js   # Reusable UI (Header, Footer, Card, Modal, Toast…)
│   ├── validate.js     # Form validation rules
│   ├── main.js         # Home & About pages
│   ├── browse.js       # Search, filters & sort
│   ├── sell.js         # Add / edit form
│   ├── listing.js      # Detail page, contact & delete
│   └── my-listings.js  # My Listings page
├── tests/
│   ├── tests.html      # 55 unit tests (open in browser)
│   └── e2e_test.py     # 48 end-to-end checks (Playwright)
├── screenshots/        # Images used in this README
├── TESTING.md          # Test cases, results and bugs fixed
├── netlify.toml        # Netlify settings
├── .nojekyll           # Tells GitHub Pages to serve files as-is
└── README.md
```

---

## ▶️ Run Locally

No install or build step needed.

```bash
git clone https://github.com/abduawan05/Campus-Cart.git
cd Campus-Cart
```

Then in VS Code, right-click `index.html` → **Open with Live Server**, or just open `index.html` in your browser.

---

## 🚀 Deployment

### GitHub Pages (used for the live site)

1. Push the code to `main` on GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
4. Wait 1–2 minutes. The site goes live at **https://abduawan05.github.io/Campus-Cart/**

### Netlify (alternative)

1. Log in at netlify.com → **Add new site → Import an existing project → GitHub**.
2. Pick the `Campus-Cart` repo. Leave the build command empty; publish directory is `.` (already set in `netlify.toml`).
3. Click **Deploy**.

---

## 🧪 Testing

| Test | Result |
|------|--------|
| Unit tests (`tests/tests.html`) | ✅ 55 / 55 passed |
| End-to-end tests (`tests/e2e_test.py`) | ✅ 48 / 48 passed |
| Page audit at 360 / 768 / 1280px | ✅ No errors, no broken links, no overflow |

Full test cases, bugs found and fixes are in **[TESTING.md](TESTING.md)**.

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

`mine: true` marks listings posted from this browser. There is no login, so only those can be edited or deleted. Use **Reset demo data** on the My Listings page to start fresh.

---

## ✔️ Validation Rules

| Field | Rule |
|-------|------|
| Title | Required, 5–80 characters, must contain letters |
| Category / Condition | Required, must be from the list |
| Price | Required, whole number from 0 to 500,000 |
| Description | Optional, max 500 characters |
| Name | Required, 3–50 characters, letters, spaces, `.` `'` `-` only |
| Phone | Required, Pakistani mobile (`03XXXXXXXXX`; `+92…` also accepted) |
| Email | Optional, must be a valid address |
| Meet-up spot | Required, 2–50 characters |

---

## ⚠️ Known Limitations

- Data is saved in each user's own browser, so listings aren't shared between devices or users.
- No login: "your listings" means listings posted from this browser. Clearing browser data removes them.
- Item photos aren't supported (category icons are shown instead).

## 🔮 Future Improvements

- Backend with Node.js, Express and MongoDB so listings are shared by everyone
- User accounts with login
- Photo uploads for listings
- Mark items as sold and a "saved items" list

---

## 👤 Author

**Abdullah Awan** — Web Development Intern, Zynvex Solutions (Batch 6)
BSCS, NFC Institute of Engineering & Technology, Multan
GitHub: [@abduawan05](https://github.com/abduawan05)
