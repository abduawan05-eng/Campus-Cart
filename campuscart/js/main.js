/* =========================================================
   CampusCart — Home & About pages
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();
  const listings = getAllListings();

  // Category tiles + latest 4 listings
  renderList("category-grid", CATEGORIES, CategoryTile);

  const latest = document.getElementById("latest-listings");
  if (latest) {
    latest.innerHTML = listings.length
      ? listings.slice(0, 4).map(ListingCard).join("")
      : EmptyState("📭", "No listings yet", "Be the first to post an item.", "sell.html", "Sell an Item");
    latest.classList.toggle("card-grid", listings.length > 0);
  }

  const statListings = document.getElementById("stat-listings");
  if (statListings) statListings.textContent = listings.length;

  // Hero search sends the keyword to the Browse page
  const heroSearch = document.getElementById("hero-search");
  if (heroSearch) {
    heroSearch.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = cleanText(heroSearch.elements.q.value).slice(0, 60);
      window.location.href = q ? `browse.html?q=${encodeURIComponent(q)}` : "browse.html";
    });
  }
});
