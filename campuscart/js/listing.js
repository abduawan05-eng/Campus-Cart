/* =========================================================
   CampusCart — Listing detail page
   listing.html?id=ID
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  mountLayout();

  const root = document.getElementById("listing-detail");
  const item = getListingById(getParam("id"));

  if (!item) {
    document.title = "CampusCart | Listing not found";
    root.innerHTML = EmptyState(
      "🔍",
      "Listing not found",
      "It may have been sold or deleted.",
      "browse.html",
      "Browse Listings"
    );
    return;
  }

  const cat = getCategory(item.category);
  const id = encodeURIComponent(item.id);
  document.title = `CampusCart | ${item.title}`;

  const actions = item.mine
    ? `<a href="sell.html?edit=${id}" class="btn btn-primary">✏️ Edit Listing</a>
       <button type="button" class="btn btn-danger" id="delete-btn">🗑️ Delete</button>`
    : `<button type="button" class="btn btn-accent" id="contact-btn">💬 Contact Seller</button>`;

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a> / <a href="browse.html">Browse</a> / <span>${escapeHTML(item.title)}</span>
    </nav>

    <div class="detail">
      <div class="detail-media">
        ${ConditionBadge(item.condition)}
        <span aria-hidden="true">${cat.icon}</span>
      </div>

      <div class="detail-info">
        <span class="card-category">${cat.name}</span>
        <h1>${escapeHTML(item.title)}</h1>
        <div class="detail-price">${formatPrice(item.price)}</div>

        <dl class="detail-facts">
          <div><dt>Condition</dt><dd>${ConditionBadge(item.condition)}</dd></div>
          <div><dt>Location</dt><dd>📍 ${escapeHTML(item.location)}</dd></div>
          <div><dt>Seller</dt><dd>${escapeHTML(item.seller)}${item.mine ? " (you)" : ""}</dd></div>
          <div><dt>Posted</dt><dd>${formatDate(item.createdAt)}</dd></div>
          ${item.updatedAt > item.createdAt ? `<div><dt>Updated</dt><dd>${formatDate(item.updatedAt)}</dd></div>` : ""}
        </dl>

        <h2 class="detail-subhead">Description</h2>
        <p class="detail-desc">${escapeHTML(item.description) || "No description provided."}</p>

        <div class="detail-actions">${actions}</div>
      </div>
    </div>`;

  // Contact seller
  const contactBtn = document.getElementById("contact-btn");
  if (contactBtn) contactBtn.addEventListener("click", () => openContactModal(item));

  // Delete (owner only)
  const deleteBtn = document.getElementById("delete-btn");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      confirmDialog(
        "Delete listing?",
        `"${escapeHTML(item.title)}" will be removed permanently.`,
        "Delete",
        () => {
          deleteListing(item.id);
          queueToast("Listing deleted");
          window.location.href = "my-listings.html";
        }
      );
    });
  }
});
