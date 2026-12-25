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
  const summary = document.getElementById("form-summary");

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
    document.title = "CampusCart | Edit Listing";
    document.getElementById("page-title").textContent = "Edit Listing";
    document.getElementById("page-subtitle").textContent = "Update the details and save your changes.";
    document.getElementById("submit-btn").textContent = "Save Changes";
    document.getElementById("cancel-btn").href = `listing.html?id=${encodeURIComponent(editing.id)}`;

    ["title", "category", "price", "condition", "description", "seller", "phone", "email", "location"].forEach(
      (field) => (form.elements[field].value = editing[field] ?? "")
    );
  }

  // Validation while typing
  attachLiveValidation(form);

  // Live description counter
  const desc = form.elements.description;
  const counter = document.getElementById("desc-count");
  const updateCount = () => {
    counter.textContent = `${desc.value.length}/${LIMITS.descMax}`;
    counter.classList.toggle("over", desc.value.length > LIMITS.descMax);
  };
  desc.addEventListener("input", updateCount);
  updateCount();

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const invalid = validateForm(form);
    if (invalid.length) {
      summary.hidden = false;
      summary.textContent =
        invalid.length === 1 ? "Please fix 1 field highlighted below." : `Please fix ${invalid.length} fields highlighted below.`;
      invalid[0].focus();
      invalid.forEach((input) => (input.dataset.touched = "true"));
      return;
    }
    summary.hidden = true;

    const data = {
      title: cleanText(form.elements.title.value),
      category: form.elements.category.value,
      price: Number(form.elements.price.value),
      condition: form.elements.condition.value,
      description: cleanText(form.elements.description.value),
      seller: cleanText(form.elements.seller.value),
      phone: normalizePhone(form.elements.phone.value),
      email: form.elements.email.value.trim().toLowerCase(),
      location: cleanText(form.elements.location.value),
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
