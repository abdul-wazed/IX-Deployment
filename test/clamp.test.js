// Priority: MUST — limits the quantity of a product in the cart
// to the range [1, stock] (or [1, max per order]).
import { describe, it, expect } from "vitest";
import { clamp } from "../src/logic/rangeUtils.js";

describe("clamp(value, min, max)", () => {
  it("returns the value unchanged when inside the range", () => {
    expect(clamp(5, 1, 10)).toBe(5);
    expect(clamp(2, 1, 10)).toBe(2);
    expect(clamp(9, 1, 10)).toBe(9);
  });

  it("returns min when the value is below the range", () => {
    expect(clamp(0, 1, 10)).toBe(1);
    expect(clamp(-5, 1, 10)).toBe(1);
    expect(clamp(-Infinity, 1, 10)).toBe(1);
  });

  it("returns max when the value is above the range", () => {
    expect(clamp(11, 1, 10)).toBe(10);
    expect(clamp(1000, 1, 10)).toBe(10);
    expect(clamp(Infinity, 1, 10)).toBe(10);
  });

  it("returns the boundary when the value equals a boundary", () => {
    expect(clamp(1, 1, 10)).toBe(1);
    expect(clamp(10, 1, 10)).toBe(10);
  });

  it("works with negative ranges", () => {
    expect(clamp(-20, -10, -1)).toBe(-10);
    expect(clamp(0, -10, -1)).toBe(-1);
    expect(clamp(-5, -10, -1)).toBe(-5);
  });

  it("works with decimal values", () => {
    expect(clamp(0.5, 0, 1)).toBe(0.5);
    expect(clamp(1.5, 0, 1)).toBe(1);
    expect(clamp(-0.1, 0, 1)).toBe(0);
  });

  it("returns that value when min equals max", () => {
    expect(clamp(0, 5, 5)).toBe(5);
    expect(clamp(9, 5, 5)).toBe(5);
    expect(clamp(5, 5, 5)).toBe(5);
  });

  it("keeps a customer's quantity within the stock limit", () => {
    const stock = 12;
    expect(clamp(15, 1, stock)).toBe(12); // asked for too many
    expect(clamp(0, 1, stock)).toBe(1); // decreased below one
    expect(clamp(3, 1, stock)).toBe(3);
  });

  it("result is always within [min, max]", () => {
    for (let v = -50; v <= 50; v++) {
      const r = clamp(v, -10, 10);
      expect(r).toBeGreaterThanOrEqual(-10);
      expect(r).toBeLessThanOrEqual(10);
    }
  });
});
