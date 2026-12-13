/* =========================================================
   CampusCart — Sell page: create & edit a listing
   sell.html          -> new listing
   sell.html?edit=ID  -> edit an existing listing
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();

  const form = document.getElementById("listing-form");
  const categorySelect = form.elements.category;
  const conditionSelect = form.elements.condition;

  // Fill dropdowns from data.js
  categorySelect.insertAdjacentHTML(
    "beforeend",
    CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join("")
  );
  conditionSelect.insertAdjacentHTML(
    "beforeend",
    CONDITIONS.map((c) => `<option value="${c}">${c}</option>`).join("")
  );

  // Edit mode?
  const editId = getParam("edit");
  let editing = null;

  if (editId) {
    editing = getListingById(editId);
    if (!editing || !editing.mine) {
      document.getElementById("form-wrap").innerHTML = EmptyState(
        "🔒",
        "Can't edit this listing",
        "It doesn't exist or wasn't posted from this browser.",
        "my-listings.html",
        "Go to My Listings"
      );
      return;
    }
    document.getElementById("page-title").textContent = "Edit Listing";
    document.getElementById("page-subtitle").textContent = "Update the details and save your changes.";
    document.getElementById("submit-btn").textContent = "Save Changes";
    document.getElementById("cancel-btn").href = `listing.html?id=${encodeURIComponent(editing.id)}`;

    ["title", "category", "price", "condition", "description", "seller", "phone", "email", "location"].forEach(
      (field) => (form.elements[field].value = editing[field] ?? "")
    );
  }

  // Live description counter
  const desc = form.elements.description;
  const counter = document.getElementById("desc-count");
  const updateCount = () => (counter.textContent = `${desc.value.length}/500`);
  desc.addEventListener("input", updateCount);
  updateCount();

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic browser checks (full validation comes in Module 3)
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = {
      title: form.elements.title.value.trim(),
      category: form.elements.category.value,
      price: Math.round(Number(form.elements.price.value)),
      condition: form.elements.condition.value,
      description: form.elements.description.value.trim(),
      seller: form.elements.seller.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      location: form.elements.location.value.trim(),
    };

    const saved = editing ? updateListing(editing.id, data) : addListing(data);

    if (!saved) {
      showToast("Couldn't save. Your browser storage may be full or blocked.", "error");
      return;
    }

    queueToast(editing ? "Listing updated ✅" : "Listing posted 🎉");
    window.location.href = `listing.html?id=${encodeURIComponent(saved.id)}`;
  });
});
