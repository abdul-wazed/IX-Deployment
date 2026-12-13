/**
 * Leipomo Lumo web shop - browser user interface.
 * Connects the HTML page to the application logic in cart.js.
 */
import {
  PRODUCTS,
  validateRegistration,
  allowedQuantity,
  cartTotals,
  deliveryDate,
} from "./cart.js";

const euro = (n) => n.toLocaleString("fi-FI", { style: "currency", currency: "EUR" });
const quantities = Object.fromEntries(PRODUCTS.map((p) => [p.id, 0]));

/** Draws the product list with quantity fields. */
function renderProducts() {
  const list = document.getElementById("products");
  list.innerHTML = "";
  for (const p of PRODUCTS) {
    const row = document.createElement("li");
    row.innerHTML = `
      <span class="name">${p.name}</span>
      <span class="price">${euro(p.price)}</span>
      <input type="number" min="0" max="${p.stock}" value="${quantities[p.id]}"
             aria-label="Quantity of ${p.name}" data-id="${p.id}">
      <small>${p.stock} in stock</small>`;
    list.appendChild(row);
  }
}

/** Updates the cart summary from the quantity fields. */
function updateCart(event) {
  const input = event?.target;
  if (input?.dataset?.id) {
    const product = PRODUCTS.find((p) => p.id === input.dataset.id);
    // 0 removes the product; other values are limited to 1 ... stock.
    quantities[product.id] = Number(input.value) <= 0 ? 0 : allowedQuantity(input.value, product.stock);
    input.value = quantities[product.id];
  }
  const lines = PRODUCTS.filter((p) => quantities[p.id] > 0).map((p) => ({
    price: p.price,
    quantity: quantities[p.id],
  }));
  const t = cartTotals(lines);
  document.getElementById("subtotal").textContent = euro(t.subtotal);
  document.getElementById("shipping").textContent = euro(t.shipping);
  document.getElementById("total").textContent = euro(t.total);
  document.getElementById("delivery").textContent = deliveryDate(new Date()).toLocaleDateString("fi-FI");
}

/** Checks the registration form and shows the result. */
function register(event) {
  event.preventDefault();
  const errors = validateRegistration(
    document.getElementById("email").value,
    document.getElementById("password").value
  );
  const out = document.getElementById("register-result");
  out.className = errors.length ? "error" : "ok";
  out.innerHTML = errors.length
    ? errors.map((e) => `<li>${e}</li>`).join("")
    : "<li>Account details are valid. Welcome to Leipomo Lumo!</li>";
}

renderProducts();
updateCart();
document.getElementById("products").addEventListener("change", updateCart);
document.getElementById("register-form").addEventListener("submit", register);
document.getElementById("version").textContent = document.body.dataset.version || "local";
