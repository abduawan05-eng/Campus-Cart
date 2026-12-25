/* =========================================================
   CampusCart — Browse page: search, filters & sort (Module 3)
   Filters are kept in the URL, e.g.
   browse.html?q=casio&category=calculators&condition=Good&sort=price-asc
   so results can be bookmarked and shared.
   ========================================================= */

const SORTS = {
  newest: { label: "Newest first", fn: (a, b) => b.createdAt - a.createdAt },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.price - a.price },
};
const MAX_QUERY = 60;

/* ---------- Read filters from the URL (ignore bad values) ---------- */
function readFilters() {
  const params = new URLSearchParams(window.location.search);
  const filters = {
    q: cleanText(params.get("q") || "").slice(0, MAX_QUERY),
    category: params.get("category") || "all",
    condition: params.get("condition") || "all",
    sort: params.get("sort") || "newest",
  };
  const invalid = [];

  if (filters.category !== "all" && !CATEGORIES.some((c) => c.id === filters.category)) {
    invalid.push("category");
    filters.category = "all";
  }
  if (filters.condition !== "all" && !CONDITIONS.includes(filters.condition)) {
    invalid.push("condition");
    filters.condition = "all";
  }
  if (!SORTS[filters.sort]) {
    invalid.push("sort");
    filters.sort = "newest";
  }
  return { filters, invalid };
}

function writeFilters(f) {
  const params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.category !== "all") params.set("category", f.category);
  if (f.condition !== "all") params.set("condition", f.condition);
  if (f.sort !== "newest") params.set("sort", f.sort);
  const qs = params.toString();
  history.replaceState(null, "", qs ? "?" + qs : window.location.pathname);
}

/* ---------- Matching ---------- */
function normalize(text) {
  return String(text ?? "").toLowerCase();
}

function matchesQuery(item, q) {
  if (!q) return true;
  const haystack = normalize(
    [item.title, item.description, item.location, item.seller, item.condition, getCategory(item.category).name].join(" ")
  );
  // every word must appear somewhere
  return normalize(q).split(/\s+/).every((word) => haystack.includes(word));
}

function applyFilters(listings, f) {
  return listings
    .filter((item) => f.category === "all" || item.category === f.category)
    .filter((item) => f.condition === "all" || item.condition === f.condition)
    .filter((item) => matchesQuery(item, f.q))
    .sort(SORTS[f.sort].fn);
}

/* ---------- Page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("all-listings")) return; // not the Browse page (e.g. tests.html)
  mountLayout();

  const listings = getAllListings();
  const { filters, invalid } = readFilters();

  const searchInput = document.getElementById("search");
  const clearSearch = document.getElementById("clear-search");
  const chips = document.getElementById("category-chips");
  const conditionSelect = document.getElementById("condition-filter");
  const sortSelect = document.getElementById("sort");
  const grid = document.getElementById("all-listings");
  const count = document.getElementById("listing-count");
  const resetBtn = document.getElementById("reset-filters");

  // Build controls
  conditionSelect.innerHTML =
    `<option value="all">Any condition</option>` +
    CONDITIONS.map((c) => `<option value="${c}">${c}</option>`).join("");
  sortSelect.innerHTML = Object.entries(SORTS)
    .map(([key, s]) => `<option value="${key}">${s.label}</option>`)
    .join("");

  function renderChips() {
    const all = [{ id: "all", name: "All", icon: "🛍️" }, ...CATEGORIES];
    chips.innerHTML = all
      .map((c) => {
        const n = c.id === "all" ? listings.length : listings.filter((l) => l.category === c.id).length;
        const active = filters.category === c.id;
        return `<button type="button" class="chip ${active ? "active" : ""}" data-category="${c.id}" aria-pressed="${active}">
                  ${c.icon} ${c.name} <span class="chip-count">${n}</span>
                </button>`;
      })
      .join("");
  }

  function isFiltered() {
    return filters.q || filters.category !== "all" || filters.condition !== "all";
  }

  function render() {
    const results = applyFilters(listings, filters);
    writeFilters(filters);
    renderChips();
    clearSearch.hidden = !filters.q;
    resetBtn.hidden = !isFiltered() && filters.sort === "newest";

    // Result count text
    if (!listings.length) {
      count.textContent = "No listings yet";
    } else if (isFiltered()) {
      count.innerHTML =
        `Showing <strong>${results.length}</strong> of ${listings.length} items` +
        (filters.q ? ` for "<strong>${escapeHTML(filters.q)}</strong>"` : "");
    } else {
      count.textContent = `${listings.length} ${listings.length === 1 ? "item" : "items"} available`;
    }

    // Results or empty state
    if (!listings.length) {
      grid.innerHTML = EmptyState("📭", "No listings yet", "Be the first to post an item.", "sell.html", "Sell an Item");
    } else if (!results.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon" aria-hidden="true">🔍</div>
          <h3>No items match your search</h3>
          <p>Try a different keyword, pick another category or clear the filters.</p>
          <button type="button" class="btn btn-primary" data-reset>Clear all filters</button>
        </div>`;
    } else {
      grid.innerHTML = results.map(ListingCard).join("");
    }
    grid.classList.toggle("card-grid", results.length > 0);
  }

  function resetFilters() {
    Object.assign(filters, { q: "", category: "all", condition: "all", sort: "newest" });
    searchInput.value = "";
    conditionSelect.value = "all";
    sortSelect.value = "newest";
    render();
    searchInput.focus();
  }

  // Initial values
  searchInput.value = filters.q;
  conditionSelect.value = filters.condition;
  sortSelect.value = filters.sort;

  // Events
  let timer;
  searchInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      filters.q = cleanText(searchInput.value).slice(0, MAX_QUERY);
      render();
    }, 250);
  });
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(timer);
    filters.q = cleanText(searchInput.value).slice(0, MAX_QUERY);
    render();
  });
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    filters.q = "";
    render();
    searchInput.focus();
  });
  chips.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;
    filters.category = chip.dataset.category;
    render();
  });
  conditionSelect.addEventListener("change", () => {
    filters.condition = conditionSelect.value;
    render();
  });
  sortSelect.addEventListener("change", () => {
    filters.sort = sortSelect.value;
    render();
  });
  resetBtn.addEventListener("click", resetFilters);
  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) resetFilters();
  });

  render();
  if (invalid.length) showToast("Some filters in the link weren't valid, so they were reset.", "error");
});
