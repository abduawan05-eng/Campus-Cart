/* =========================================================
   CampusCart — Data layer (Module 2)
   All listing data lives in browser localStorage.
   Every page reads and writes through these functions only.
   ========================================================= */

const STORAGE_KEY = "campuscart_listings";
const DAY_MS = 24 * 60 * 60 * 1000;

/* ---------- Read / write ---------- */
function loadListings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data.filter((l) => l && l.id && l.title);
    }
  } catch (err) {
    console.warn("Could not read listings, re-seeding.", err);
  }
  return seedListings();
}

function saveListings(listings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
    return true;
  } catch (err) {
    console.error("Could not save listings.", err);
    return false;
  }
}

/* First visit: copy sample data into storage */
function seedListings() {
  const now = Date.now();
  const listings = SAMPLE_LISTINGS.map((item, i) => {
    const { postedDays, ...rest } = item;
    const created = now - postedDays * DAY_MS;
    return { ...rest, id: "s" + (i + 1), mine: false, createdAt: created, updatedAt: created };
  });
  saveListings(listings);
  return listings;
}

/* ---------- Queries ---------- */
function getAllListings() {
  // Newest first
  return loadListings().sort((a, b) => b.createdAt - a.createdAt);
}

function getListingById(id) {
  return loadListings().find((l) => l.id === id) || null;
}

function getMyListings() {
  return getAllListings().filter((l) => l.mine);
}

/* ---------- CRUD ---------- */
function createId() {
  return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function addListing(data) {
  const listings = loadListings();
  const now = Date.now();
  const listing = { ...data, id: createId(), mine: true, createdAt: now, updatedAt: now };
  listings.push(listing);
  return saveListings(listings) ? listing : null;
}

function updateListing(id, data) {
  const listings = loadListings();
  const index = listings.findIndex((l) => l.id === id);
  if (index === -1) return null;
  listings[index] = { ...listings[index], ...data, id, updatedAt: Date.now() };
  return saveListings(listings) ? listings[index] : null;
}

function deleteListing(id) {
  const listings = loadListings();
  const remaining = listings.filter((l) => l.id !== id);
  if (remaining.length === listings.length) return false;
  return saveListings(remaining);
}

/* Restore the original sample data (handy for testing) */
function resetListings() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
  return seedListings();
}

/* True if the browser lets us save data (false in some private modes) */
function storageAvailable() {
  try {
    const key = "__campuscart_test__";
    localStorage.setItem(key, "1");
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
