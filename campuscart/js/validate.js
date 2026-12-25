/* =========================================================
   CampusCart — Form validation (Module 3)
   Each rule cleans the value and returns an error message,
   or "" when the value is valid.
   ========================================================= */

const LIMITS = {
  titleMin: 5,
  titleMax: 80,
  priceMax: 500000,
  descMax: 500,
  nameMin: 3,
  nameMax: 50,
  locationMin: 2,
  locationMax: 50,
};

/* 0300-123 4567 / +92 300 1234567 / 923001234567 -> 03001234567 */
function normalizePhone(value) {
  let digits = String(value ?? "").replace(/[\s\-()]/g, "");
  if (digits.startsWith("+92")) digits = "0" + digits.slice(3);
  else if (digits.startsWith("92") && digits.length === 12) digits = "0" + digits.slice(2);
  return digits;
}

const RULES = {
  title(v) {
    v = cleanText(v);
    if (!v) return "Please enter a title.";
    if (v.length < LIMITS.titleMin) return `Title must be at least ${LIMITS.titleMin} characters.`;
    if (v.length > LIMITS.titleMax) return `Title can't be longer than ${LIMITS.titleMax} characters.`;
    if (!/\p{L}/u.test(v)) return "Title must contain some letters.";
    return "";
  },

  category(v) {
    return CATEGORIES.some((c) => c.id === v) ? "" : "Please choose a category.";
  },

  condition(v) {
    return CONDITIONS.includes(v) ? "" : "Please choose the item's condition.";
  },

  price(v) {
    v = String(v ?? "").trim();
    if (v === "") return "Please enter a price (enter 0 if it's free).";
    if (!/^\d+$/.test(v)) return "Price must be a whole number with no letters or symbols.";
    const n = Number(v);
    if (n > LIMITS.priceMax) return `Price can't be more than Rs ${LIMITS.priceMax.toLocaleString("en-PK")}.`;
    return "";
  },

  description(v) {
    v = cleanText(v);
    if (v.length > LIMITS.descMax) return `Description can't be longer than ${LIMITS.descMax} characters.`;
    return "";
  },

  seller(v) {
    v = cleanText(v);
    if (!v) return "Please enter your name.";
    if (v.length < LIMITS.nameMin) return `Name must be at least ${LIMITS.nameMin} characters.`;
    if (v.length > LIMITS.nameMax) return `Name can't be longer than ${LIMITS.nameMax} characters.`;
    if (!/^[\p{L} .'-]+$/u.test(v)) return "Name can only contain letters, spaces, dots and hyphens.";
    return "";
  },

  phone(v) {
    if (!String(v ?? "").trim()) return "Please enter a phone or WhatsApp number.";
    const p = normalizePhone(v);
    if (!/^03\d{9}$/.test(p)) return "Enter a valid Pakistani mobile number, e.g. 03001234567.";
    return "";
  },

  email(v) {
    v = String(v ?? "").trim();
    if (!v) return ""; // optional
    if (v.length > 100 || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) return "Enter a valid email, e.g. name@example.com.";
    return "";
  },

  location(v) {
    v = cleanText(v);
    if (!v) return "Please enter a meet-up spot.";
    if (v.length < LIMITS.locationMin) return `Meet-up spot must be at least ${LIMITS.locationMin} characters.`;
    if (v.length > LIMITS.locationMax) return `Meet-up spot can't be longer than ${LIMITS.locationMax} characters.`;
    return "";
  },
};

/* ---------- Show / clear errors on a field ---------- */
function setFieldError(input, message) {
  const field = input.closest(".field");
  let box = field.querySelector(".field-error");
  if (!box) {
    box = document.createElement("small");
    box.className = "field-error";
    box.id = input.id + "-error";
    box.setAttribute("role", "alert");
    field.appendChild(box);
  }
  box.textContent = message;
  field.classList.toggle("has-error", Boolean(message));
  field.classList.toggle("is-valid", !message && input.value.trim() !== "");
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) input.setAttribute("aria-describedby", box.id);
  else input.removeAttribute("aria-describedby");
}

function validateField(input) {
  const rule = RULES[input.name];
  if (!rule) return "";
  const message = rule(input.value);
  setFieldError(input, message);
  return message;
}

/* Validate every field; returns the list of invalid inputs */
function validateForm(form) {
  return Object.keys(RULES)
    .map((name) => form.elements[name])
    .filter((input) => input && validateField(input));
}

/* Live validation: check a field when the user leaves it,
   then keep re-checking while they fix it */
function attachLiveValidation(form) {
  // When the user presses the submit button, skip blur checks: an error
  // appearing on blur would push the button down and the click would miss it.
  // The submit handler validates everything anyway.
  let submitPressed = false;
  form.addEventListener("pointerdown", (e) => {
    if (e.target.closest('[type="submit"]')) submitPressed = true;
  });
  document.addEventListener("pointerup", () => setTimeout(() => (submitPressed = false), 0));

  Object.keys(RULES).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", () => {
      input.dataset.touched = "true";
      if (!submitPressed) validateField(input);
    });
    const evt = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(evt, () => {
      if (input.dataset.touched) validateField(input);
    });
  });

  // Price box: block e, +, -, . which number inputs allow by default
  const price = form.elements.price;
  if (price) {
    price.addEventListener("keydown", (e) => {
      if (["e", "E", "+", "-", ".", ","].includes(e.key)) e.preventDefault();
    });
  }
}
