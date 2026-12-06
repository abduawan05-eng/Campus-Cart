/* =========================================================
   CampusCart — Page bootstrap (Module 1)
   Mounts shared layout and fills page sections.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();

  // Home page: categories + latest 4 listings + stats
  renderList("category-grid", CATEGORIES, CategoryTile);
  renderList("latest-listings", SAMPLE_LISTINGS.slice(0, 4), ListingCard);

  const statListings = document.getElementById("stat-listings");
  if (statListings) statListings.textContent = SAMPLE_LISTINGS.length + "+";

  // Browse page: all listings
  renderList("all-listings", SAMPLE_LISTINGS, ListingCard);

  const count = document.getElementById("listing-count");
  if (count) count.textContent = SAMPLE_LISTINGS.length + " items available";
});
