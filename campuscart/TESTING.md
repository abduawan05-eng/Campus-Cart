# 🧪 CampusCart — Testing Report (Module 4)

**Project:** CampusCart Book & Gear (WEB-01) · **Intern:** Abdullah Awan · **Date:** December 2026

This file records how CampusCart was tested before release, what was found, and what was fixed.

---

## 1. Summary

| Test type | How it runs | Result |
|-----------|-------------|--------|
| Unit tests | Open `tests/tests.html` in a browser | ✅ **55 / 55 passed** |
| End-to-end tests | `python tests/e2e_test.py` (Playwright, Chromium) | ✅ **48 / 48 passed** |
| Page audit | Every page at 360px, 768px and 1280px | ✅ No console errors, no broken links, no sideways scrolling |
| Bugs found during testing | — | **2 found, 2 fixed** (see section 4) |

---

## 2. Unit tests (`tests/tests.html`)

Runs in the browser with no installs. Your saved listings are backed up before the tests and restored after.

| Group | Tests | What is checked |
|-------|:-----:|-----------------|
| Helpers | 7 | HTML escaping, text cleanup, price format ("Free" for 0), category fallback, WhatsApp number |
| Phone normalising | 3 | `03…`, `+92 …` and `92…` formats all saved as `03XXXXXXXXX` |
| Validation rules | 25 | Every rule for title, category, condition, price, description, name, phone, email, meet-up spot |
| Storage (CRUD) | 10 | Seeding, sort order, add, update, delete, "mine" flag, repair of corrupted data |
| Search & filters | 10 | Keyword, category, condition, combined filters, empty results, sorting |

---

## 3. End-to-end test cases (`tests/e2e_test.py`)

Each case runs in a real browser, the way a user would click through the site.

| # | Area | Test case | Expected result | Result |
|---|------|-----------|-----------------|:------:|
| 1 | Navigation | Click each nav link (5 pages) | Correct page opens, link is highlighted | ✅ |
| 2 | Navigation | Click a homepage category tile | Browse opens filtered to that category | ✅ |
| 3 | Navigation | Click a footer category link | Browse opens filtered to that category | ✅ |
| 4 | Navigation | Search from the homepage | Browse opens with results for the keyword | ✅ |
| 5 | Filters | Keyword search "calculator" | 2 matching items | ✅ |
| 6 | Filters | Search "casio good" | Matches title and condition → 1 item | ✅ |
| 7 | Filters | Search + category with no match | "No items match" message with Clear button | ✅ |
| 8 | Filters | Clear all filters | All 8 items, search box empty | ✅ |
| 9 | Filters | Sort price low → high | Prices in ascending order | ✅ |
| 10 | Filters | Open link with filters in URL | Filters applied and shown in controls | ✅ |
| 11 | Forms | Submit empty form | Blocked, error summary shown | ✅ |
| 12 | Forms | Type bad input, click submit at once | Click registers, errors shown | ✅ |
| 13 | Forms | Error messages under fields | Shown for each invalid field | ✅ |
| 14 | Listings | Post a valid listing | Saved, detail page opens, success message | ✅ |
| 15 | Listings | Phone typed as `+92 300-111 2223` | Saved as `03001112223` | ✅ |
| 16 | Listings | Own listing detail page | Shows Edit/Delete, not Contact | ✅ |
| 17 | Listings | Open Edit | Form pre-filled with saved values | ✅ |
| 18 | Listings | Change price and save | New price shown | ✅ |
| 19 | Listings | Browse after posting | New listing appears first | ✅ |
| 20 | Contact | Click Contact Seller | Modal opens | ✅ |
| 21 | Contact | WhatsApp button | Link uses `wa.me/92…` with message | ✅ |
| 22 | Contact | Press Tab repeatedly | Focus stays inside the modal | ✅ |
| 23 | Contact | Press Esc / click outside | Modal closes | ✅ |
| 24 | Guards | Open edit link for a sample listing | "Can't edit this listing" | ✅ |
| 25 | Guards | Open a listing that doesn't exist | "Listing not found" | ✅ |
| 26 | Guards | URL with invalid filter values | Filters reset, warning shown | ✅ |
| 27 | Guards | Open 404 page | "Page not found" with links home | ✅ |
| 28 | Listings | Delete → Cancel | Listing kept | ✅ |
| 29 | Listings | Delete → Confirm | Listing removed, empty message shown | ✅ |
| 30 | Storage | Open site in a new tab | Saved listing still there | ✅ |
| 31 | Storage | Reset demo data | Own listings removed, samples restored | ✅ |
| 32 | Mobile | Tap ☰ menu and a link | Menu opens and navigates | ✅ |
| 33 | Mobile | 5 main pages at 375px | No sideways scrolling | ✅ |
| 34 | Storage | Browser blocks storage (private mode) | Listings still show, warning banner, no crash | ✅ |
| 35 | General | Whole run | No console errors | ✅ |

*(Some rows cover several checks, which is why the script reports 48.)*

---

## 4. Bugs found and fixed

| # | Bug | Cause | Fix |
|---|-----|-------|-----|
| 1 | Clicking **Post Listing** right after typing an invalid value sometimes did nothing | The error message for the field you just left appeared first, pushed the button down, and the click missed it | Skip the "on leave" check while the submit button is being pressed; the submit handler checks every field anyway (`validate.js`) |
| 2 | Searching "casio good" found nothing | Keyword search didn't look at the item's condition | Added condition to the searched text (`browse.js`) |

### Polish done during testing

- Bigger tap areas for footer links, the search clear button and text buttons on phones
- Keyboard focus kept inside popups (accessibility)
- Warning banner when the browser blocks storage, instead of failing silently
- Favicon, page descriptions and link-preview tags on every page
- `404.html` page, a "JavaScript needed" notice, reduced-motion support and a clean print layout

---

## 5. Browser compatibility

The automated tests run in **Chromium** (the engine used by Chrome and Edge). The code only uses features supported by all current browsers (ES2020: `?.`, `??`, `URLSearchParams`, Unicode regex, CSS Grid/Flexbox).

Manual check before submission:

| Browser | Status |
|---------|--------|
| Chrome (desktop) | ✅ Automated tests |
| Microsoft Edge | ☐ Check manually |
| Firefox | ☐ Check manually |
| Chrome on Android | ☐ Check on your phone after deploying |
| Safari on iPhone | ☐ Check if available |

---

## 6. How to run the tests yourself

**Unit tests (no install):** open the project with VS Code Live Server and go to `/tests/tests.html`.

**End-to-end tests (optional):**

```bash
pip install playwright
playwright install chromium
python -m http.server 8765     # terminal 1, inside the project folder
python tests/e2e_test.py       # terminal 2
```
