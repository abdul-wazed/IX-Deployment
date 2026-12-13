/**
 * Leipomo Lumo web shop - application logic.
 *
 * Pure functions (no DOM access), so they can be unit tested in Node.js
 * and reused by the browser page (web/app.js). All calculations use the
 * tested functions of the utility library.
 */
import { isEmail } from "../src/validation/emailValidationUtils.js";
import {
  hasMinimumLength,
  hasUppercase,
  hasNumber,
} from "../src/validation/passwordValidationUtils.js";
import { add, multiply } from "../src/math/basicMathUtils.js";
import { sum } from "../src/math/statisticsUtils.js";
import { roundTo } from "../src/math/roundingUtils.js";
import { clamp } from "../src/logic/rangeUtils.js";
import { addDays } from "../src/dates/addDateUtils.js";

/** Products sold in the shop. Prices in euros. */
export const PRODUCTS = [
  { id: "ruisleipa", name: "Ruisleipä (rye bread)", price: 4.9, stock: 12 },
  { id: "pulla", name: "Korvapuusti (cinnamon bun)", price: 2.35, stock: 30 },
  { id: "karjalanpiirakka", name: "Karjalanpiirakka (Karelian pie)", price: 1.15, stock: 40 },
  { id: "kakku", name: "Mansikkakakku (strawberry cake)", price: 24.9, stock: 3 },
];

/** Flat shipping fee in euros. Free pick-up is not modelled. */
export const SHIPPING_FEE = 5.9;

/** Days needed to bake and pack an order. */
export const PREPARATION_DAYS = 2;

/**
 * Validates the registration form.
 * @param {string} email
 * @param {string} password
 * @returns {string[]} List of error messages; empty when the input is valid.
 */
export function validateRegistration(email, password) {
  const errors = [];
  if (!isEmail(email)) errors.push("Enter a valid e-mail address.");
  if (!hasMinimumLength(password ?? "", 8)) errors.push("Password must have at least 8 characters.");
  if (!hasUppercase(password ?? "")) errors.push("Password must contain an uppercase letter.");
  if (!hasNumber(password ?? "")) errors.push("Password must contain a number.");
  return errors;
}

/**
 * Limits a requested quantity to the range 1 ... stock.
 * Non-numeric input is treated as 1.
 * @param {number|string} requested
 * @param {number} stock
 * @returns {number}
 */
export function allowedQuantity(requested, stock) {
  const n = Math.trunc(Number(requested));
  return clamp(Number.isFinite(n) ? n : 1, 1, stock);
}

/**
 * Calculates the order totals.
 * @param {{price: number, quantity: number}[]} lines - Cart lines.
 * @returns {{subtotal: number, shipping: number, total: number}} Amounts rounded to cents.
 */
export function cartTotals(lines) {
  const subtotal = roundTo(sum(lines.map((l) => multiply(l.price, l.quantity))), 2);
  const shipping = lines.length === 0 ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: roundTo(add(subtotal, shipping), 2) };
}

/**
 * Calculates the earliest delivery date. Does not modify the order date.
 * @param {Date} orderDate
 * @returns {Date}
 */
export function deliveryDate(orderDate) {
  return addDays(orderDate, PREPARATION_DAYS);
}
