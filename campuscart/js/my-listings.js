/* =========================================================
   CampusCart — My Listings page
   Shows listings posted from this browser, with edit/delete.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();

  const list = document.getElementById("my-listings");
  const count = document.getElementById("my-count");

  function render() {
    const mine = getMyListings();
    count.textContent = mine.length
      ? `You have ${mine.length} active ${mine.length === 1 ? "listing" : "listings"}.`
      : "You haven't posted anything yet.";

    list.innerHTML = mine.length
      ? mine.map(OwnerRow).join("")
      : EmptyState("📦", "No listings yet", "Post your first item and it will show up here.", "sell.html", "Sell an Item");
  }

  // One click handler for all delete buttons
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-delete]");
    if (!btn) return;
    const item = getListingById(btn.dataset.delete);
    if (!item) return;

    confirmDialog(
      "Delete listing?",
      `"${escapeHTML(item.title)}" will be removed permanently.`,
      "Delete",
      () => {
        deleteListing(item.id);
        render();
        showToast("Listing deleted");
      }
    );
  });

  // Reset demo data
  document.getElementById("reset-btn").addEventListener("click", () => {
    confirmDialog(
      "Reset demo data?",
      "This deletes all your listings and restores the 8 sample listings.",
      "Reset",
      () => {
        resetListings();
        render();
        showToast("Demo data restored");
      }
    );
  });

  render();
});
