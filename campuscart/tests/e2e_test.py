"""
CampusCart end-to-end tests (optional).

Runs every main user flow in a real Chromium browser.

Setup (one time):
    pip install playwright
    playwright install chromium

Run (from the project folder):
    python -m http.server 8765        # in one terminal
    python tests/e2e_test.py          # in another terminal
"""
from playwright.sync_api import sync_playwright

B = "http://localhost:8765/"
results = []


def check(name, condition):
    results.append((name, bool(condition)))


def fill_listing(page, title, category, condition, price, phone="03001112223", location="CS Block"):
    page.fill("#title", title)
    page.select_option("#category", category)
    page.select_option("#condition", condition)
    page.fill("#price", price)
    page.fill("#seller", "Abdullah Awan")
    page.fill("#phone", phone)
    page.fill("#location", location)


with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1280, "height": 900})
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: m.type == "error" and errors.append(m.text))

    # Unit tests page
    pg.goto(B + "tests/tests.html")
    pg.wait_for_timeout(300)
    check("unit tests page: all pass", "All" in pg.text_content("#summary"))

    pg.goto(B + "index.html")
    pg.evaluate("localStorage.clear()")
    pg.reload()

    # 1. Navigation
    for label, url in [("Browse", "browse.html"), ("Sell an Item", "sell.html"),
                       ("My Listings", "my-listings.html"), ("About", "about.html"), ("Home", "index.html")]:
        pg.click(f".nav-links >> text={label}")
        check(f"nav: {label} opens and is highlighted",
              pg.url.endswith(url) and pg.locator(f'.nav-links a.active:has-text("{label}")').count() == 1)
    pg.click(".category-tile >> nth=1")
    check("home category tile opens filtered Browse", "category=calculators" in pg.url and pg.locator(".card").count() == 2)
    pg.goto(B + "index.html")
    pg.click('.site-footer a:text-is("Lab Equipment")')
    pg.wait_for_url("**category=lab")
    check("footer category link", pg.locator(".card").count() == 2)
    pg.goto(B + "index.html")
    pg.fill("#hero-q", "arduino")
    pg.press("#hero-q", "Enter")
    pg.wait_for_url("**q=arduino")
    check("homepage search", pg.locator(".card").count() == 1)

    # 2. Search & filters
    pg.goto(B + "browse.html")
    pg.fill("#search", "calculator")
    pg.wait_for_timeout(350)
    check("keyword search", pg.locator(".card").count() == 2)
    pg.fill("#search", "casio good")
    pg.wait_for_timeout(350)
    check("search matches condition words", pg.locator(".card").count() == 1)
    pg.click("[data-category=books]")
    check("no results shows empty state", pg.locator(".empty-state").count() == 1)
    pg.click("[data-reset]")
    check("clear all filters", pg.locator(".card").count() == 8 and pg.input_value("#search") == "")
    pg.select_option("#sort", "price-asc")
    prices = [int(t.replace("Rs ", "").replace(",", "")) for t in pg.locator(".card-price").all_text_contents()]
    check("sort price low to high", prices == sorted(prices))
    pg.goto(B + "browse.html?category=books&condition=Good")
    check("filters read from URL", pg.locator(".card").count() == 1 and pg.input_value("#condition-filter") == "Good")

    # 3. Create with validation
    pg.goto(B + "sell.html")
    pg.click("#submit-btn")
    check("empty form is blocked", "sell.html" in pg.url and not pg.is_hidden("#form-summary"))
    pg.fill("#title", "abc")
    pg.fill("#phone", "12345")
    pg.click("#submit-btn")
    check("submit click works right after typing bad input", not pg.is_hidden("#form-summary"))
    check("field error messages shown", pg.text_content("#title-error") != "" and pg.text_content("#phone-error") != "")
    fill_listing(pg, "Digital Logic Design by Morris Mano", "books", "Like New", "1600", phone="+92 300-111 2223")
    pg.click("#submit-btn")
    pg.wait_for_url("**/listing.html?id=*")
    check("create listing", pg.text_content("h1") == "Digital Logic Design by Morris Mano")
    stored = pg.evaluate("JSON.parse(localStorage.campuscart_listings).find(l => l.mine)")
    check("phone saved in standard format", stored["phone"] == "03001112223")
    check("owner sees Edit/Delete, not Contact", pg.locator("text=Edit Listing").count() == 1 and pg.locator("#contact-btn").count() == 0)

    # 4. Edit
    pg.click("text=Edit Listing")
    check("edit form is pre-filled", pg.input_value("#price") == "1600")
    pg.fill("#price", "1400")
    pg.click("#submit-btn")
    pg.wait_for_url("**/listing.html?id=*")
    check("edit listing", pg.text_content(".detail-price") == "Rs 1,400")
    pg.goto(B + "browse.html")
    check("new listing appears first", "Digital Logic" in pg.locator(".card-title").first.text_content())

    # 5. Contact seller modal
    pg.goto(B + "listing.html?id=s2")
    pg.click("#contact-btn")
    check("contact modal opens", pg.locator("#modal").count() == 1)
    check("WhatsApp link uses 92 format", pg.get_attribute(".contact-option >> nth=0", "href").startswith("https://wa.me/923011234567"))
    for _ in range(8):
        pg.keyboard.press("Tab")
    check("keyboard focus stays inside modal", pg.evaluate("!!document.activeElement.closest('#modal')"))
    pg.keyboard.press("Escape")
    check("Esc closes modal", pg.locator("#modal").count() == 0)
    pg.click("#contact-btn")
    pg.mouse.click(10, 10)
    check("clicking outside closes modal", pg.locator("#modal").count() == 0)

    # 6. Guards & invalid input
    pg.goto(B + "sell.html?edit=s1")
    check("can't edit someone else's listing", "Can't edit" in pg.text_content(".empty-state h3"))
    pg.goto(B + "listing.html?id=xyz")
    check("missing listing shows Not found", "not found" in pg.text_content(".empty-state h3"))
    pg.goto(B + "browse.html?category=hack&sort=x")
    check("bad URL filters are reset", pg.locator(".card").count() == 9)
    pg.goto(B + "404.html")
    check("404 page", "Page not found" in pg.text_content("h3"))

    # 7. Delete
    pg.goto(B + "my-listings.html")
    check("My Listings shows my item", pg.locator(".owner-row").count() == 1)
    pg.click("[data-delete]")
    pg.click("text=Cancel")
    check("cancel keeps the listing", pg.locator(".owner-row").count() == 1)
    pg.click("[data-delete]")
    pg.click("#confirm-yes")
    check("delete listing", pg.locator(".owner-row").count() == 0 and pg.locator(".empty-state").count() == 1)

    # 8. Persistence & reset
    pg.goto(B + "sell.html")
    fill_listing(pg, "Graph Paper Pack", "other", "New", "150", location="Library")
    pg.click("#submit-btn")
    pg.wait_for_url("**listing.html*")
    tab2 = ctx.new_page()
    tab2.goto(B + "my-listings.html")
    check("data persists in a new tab", tab2.locator(".owner-row").count() == 1)
    tab2.click("#reset-btn")
    tab2.click("#confirm-yes")
    check("reset demo data", tab2.locator(".owner-row").count() == 0)

    # 9. Mobile
    m = browser.new_page(viewport={"width": 375, "height": 800})
    m.goto(B + "index.html")
    m.click(".nav-toggle")
    check("mobile menu opens", m.is_visible(".nav-links >> text=About"))
    m.click(".nav-links >> text=About")
    check("mobile menu navigates", m.url.endswith("about.html"))
    for page_url in ["index.html", "browse.html", "sell.html", "listing.html?id=s1", "my-listings.html"]:
        m.goto(B + page_url)
        check(f"no sideways scroll on phone: {page_url}", m.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    # 10. Storage blocked (private mode)
    blocked = browser.new_context()
    blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    bp = blocked.new_page()
    bp_errors = []
    bp.on("pageerror", lambda e: bp_errors.append(str(e)))
    bp.goto(B + "browse.html")
    check("storage blocked: listings still show", bp.locator(".card").count() == 8)
    check("storage blocked: warning shown, no crash", bp.locator(".storage-warning").count() == 1 and not bp_errors)

    check("no console errors during the run", not errors)
    browser.close()

for name, ok in results:
    print(("PASS  " if ok else "FAIL  ") + name)
passed = sum(ok for _, ok in results)
print(f"\n{passed}/{len(results)} checks passed")
