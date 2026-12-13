/* =========================================================
   CampusCart — Shared bootstrap for Home & Browse pages
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();
  const listings = getAllListings();

  // Home page
  renderList("category-grid", CATEGORIES, CategoryTile);
  renderList("latest-listings", listings.slice(0, 4), ListingCard);

  const statListings = document.getElementById("stat-listings");
  if (statListings) statListings.textContent = listings.length;

  // Browse page
  const all = document.getElementById("all-listings");
  if (all) {
    if (listings.length === 0) {
      all.outerHTML = EmptyState("📭", "No listings yet", "Be the first to post an item.", "sell.html", "Sell an Item");
    } else {
      renderList("all-listings", listings, ListingCard);
    }
  }

  const count = document.getElementById("listing-count");
  if (count) count.textContent = listings.length + (listings.length === 1 ? " item" : " items") + " available";
});
