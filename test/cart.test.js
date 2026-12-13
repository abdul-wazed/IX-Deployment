// Tests for the web shop application logic (web/cart.js), which is deployed
// to GitHub Pages only if these and the library tests pass.
import { describe, it, expect } from "vitest";
import {
  PRODUCTS,
  SHIPPING_FEE,
  validateRegistration,
  allowedQuantity,
  cartTotals,
  deliveryDate,
} from "../web/cart.js";

describe("validateRegistration(email, password)", () => {
  it("accepts valid details", () => {
    expect(validateRegistration("matti@example.fi", "Leipomo2026")).toEqual([]);
  });

  it("reports an invalid e-mail", () => {
    expect(validateRegistration("matti.example.fi", "Leipomo2026")).toEqual([
      "Enter a valid e-mail address.",
    ]);
  });

  it("reports every broken password rule", () => {
    expect(validateRegistration("matti@example.fi", "abc")).toHaveLength(3);
  });

  it("handles missing values without crashing", () => {
    expect(validateRegistration(undefined, undefined)).toHaveLength(4);
  });
});

describe("allowedQuantity(requested, stock)", () => {
  it.each([
    [3, 12, 3],
    [0, 12, 1],
    [-4, 12, 1],
    [50, 12, 12],
    ["5", 12, 5],
    ["abc", 12, 1],
    [2.7, 12, 2],
  ])("allowedQuantity(%j, %d) === %d", (requested, stock, expected) => {
    expect(allowedQuantity(requested, stock)).toBe(expected);
  });
});

describe("cartTotals(lines)", () => {
  it("returns zeros for an empty cart", () => {
    expect(cartTotals([])).toEqual({ subtotal: 0, shipping: 0, total: 0 });
  });

  it("adds line totals, shipping, and rounds to cents", () => {
    const lines = [
      { price: 4.9, quantity: 2 },
      { price: 1.15, quantity: 3 },
    ];
    expect(cartTotals(lines)).toEqual({ subtotal: 13.25, shipping: SHIPPING_FEE, total: 18.15 });
  });

  it("works with every product in the catalogue", () => {
    const lines = PRODUCTS.map((p) => ({ price: p.price, quantity: 1 }));
    expect(cartTotals(lines).subtotal).toBe(33.3);
  });
});

describe("deliveryDate(orderDate)", () => {
  it("is two days after the order date", () => {
    const d = deliveryDate(new Date(2026, 11, 30));
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2027, 0, 1]);
  });

  it("does not change the order date", () => {
    const order = new Date(2026, 11, 13);
    deliveryDate(order);
    expect(order.getDate()).toBe(13);
  });
});
