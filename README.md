�
� CampusCart Book & Gear
A student classifieds website for buying, selling and exchanging used textbooks, calculators and
lab equipment on campus.
🌐 Live site:
https://abduawan05.github.io/Campus-Cart/
Zynvex Solutions — Internship Program (Batch 6)
Intern: Abdullah Awan · Internship ID: ZYNVEX-CERT-2455
Track: Web Development · Project Code: WEB-01
Supervisor: Muhammad Usman, Frontend Web Developer
CampusCart homepage
✅ Project Status: Complete (all 4 modules)
Module
Dates
Focus
1. Foundation &
UI
2. Core Logic &
Data
Nov 30 – Dec
06, 2026
Dec 07 – Dec
13, 2026
Repo, layout, header/footer, homepage, cards,
navigation
Status
✅
3. Secondary
Features
4. Testing &
Release
Dec 14 – Dec
20, 2026
Add/view/edit/delete with localStorage, detail
page, seller contact modal
Search, filters, sort, form validation, empty states,
mobile/tablet polish
Dec 21 – Dec
27, 2026
✅
✅
Unit + end-to-end tests, bug fixes, deployment,
README & screenshots
✨ Features
Browse & search
Keyword search across title, description, location, seller, condition and category
Category filter chips with item counts, condition filter and sorting (newest, price 
↑
, price 
↓
)
Filters saved in the URL, so results can be bookmarked or shared
Friendly "no results" screen with a one-click Clear filters button
Listings
Post, view, edit and delete listings (saved in the browser with localStorage)
✅
Condition badges: New, Like New, Good, Fair; price 0 shows as Free
My Listings page to manage everything you posted
Only listings posted from your browser can be edited or deleted
Contact seller
Popup with WhatsApp (pre-written message), Call, Email and Copy number
Safety tip for meeting on campus
Quality
Form validation with clear messages under each field
User input escaped before display (safe against HTML/script injection)
Responsive on phones, tablets and desktops
Keyboard-friendly popups, visible focus, reduced-motion support
Handles bad links, missing listings, corrupted data and blocked storage without crashing
📸 Screenshots
Browse & search Listing detail
Browse Detail
Form validation My Listings
Validation My Listings
Mobile: Browse Mobile: Contact seller Unit tests
Mobile browse Contact modal Tests
🛠 Tech Stack
Area Tools
Markup HTML5
Styling CSS3 (Flexbox, Grid, CSS variables, media queries)
Logic JavaScript (Vanilla, ES2020, no frameworks)
Storage Browser localStorage
Testing Browser unit-test page, Playwright end-to-end tests
Area
Tools
Hosting
Tools
VS Code, Live Server, Git & GitHub
GitHub Pages (Netlify also supported)
📁 Project Structure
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
▶ Run Locally
No install or build step needed.
git clone https://github.com/abduawan05/Campus-Cart.git
cd Campus-Cart
Then in VS Code, right-click 
your browser.
index.html
 
→
 Open with Live Server, or just open 
index.html
 in
�
� Deployment
GitHub Pages (used for the live site)
1. Push the code to 
main
 on GitHub.
2. In the repo, go to Settings → Pages.
3. Under Build and deployment, set Source: Deploy from a branch, Branch: 
(root) , then Save.
4. Wait 1–2 minutes. The site goes live at 
Netlify (alternative)
main , folder 
https://abduawan05.github.io/Campus-Cart/
1. Log in at netlify.com 
→
 Add new site → Import an existing project → GitHub.
Campus-Cart
 repo. Leave the build command empty; publish directory is 
2. Pick the 
set in 
/
.
(already
netlify.toml 
).
3. Click Deploy.
🧪 Testing
Test
Unit tests (
tests/tests.html 
)
End-to-end tests (
tests/e2e_test.py 
)
Result
✅ 55 / 55 passed
✅ 48 / 48 passed
Page audit at 360 / 768 / 1280px
✅ No errors, no broken links, no overflow
Full test cases, bugs found and fixes are in TESTING.md.
🔄 How the Data Works
Each listing is stored as:
{
sell.html ──(add / edit)──► storage.js ──► localStorage["campuscart_listings"]
▲
browse / listing / my-listings ──┘ (read & delete)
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
mine: true
 marks listings posted from this browser. There is no login, so only those can be edited
or deleted. Use Reset demo data on the My Listings page to start fresh.
✔ Validation Rules
Field
Title
Category / Condition
Price
Description
Name
Phone
Email
Meet-up spot
Rule
Required, 5–80 characters, must contain letters
Required, must be from the list
Required, whole number from 0 to 500,000
Optional, max 500 characters
Required, 3–50 characters, letters, spaces, 
Required, Pakistani mobile (
Optional, must be a valid address
Required, 2–50 characters
⚠ Known Limitations
. '
 only
03XXXXXXXXX 
; 
+92…
 also accepted)
Data is saved in each user's own browser, so listings aren't shared between devices or users.
No login: "your listings" means listings posted from this browser. Clearing browser data
removes them.
Item photos aren't supported (category icons are shown instead).
🔮 Future Improvements
Backend with Node.js, Express and MongoDB so listings are shared by everyone
User accounts with login
Photo uploads for listings
Mark items as sold and a "saved items" list
👤 Author
Abdullah Awan — Web Development Intern, Zynvex Solutions (Batch 6)
BSCS, NFC Institute of Engineering & Technology, Multan
