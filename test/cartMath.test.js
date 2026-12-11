// Priority: MUST — shopping cart and order total calculations.
import { describe, it, expect } from "vitest";
import { add, multiply } from "../src/math/basicMathUtils.js";
import { sum } from "../src/math/statisticsUtils.js";
import { roundTo } from "../src/math/roundingUtils.js";

describe("add(a, b)", () => {
  it.each([
    [2, 3, 5],
    [0, 0, 0],
    [10, 0, 10],
    [0, 10, 10],
    [-5, 3, -2],
    [-5, -5, -10],
    [100, -100, 0],
  ])("add(%d, %d) === %d", (a, b, expected) => {
    expect(add(a, b)).toBe(expected);
  });

  it("is commutative", () => {
    expect(add(7, 12)).toBe(add(12, 7));
  });

  it("adds decimal prices", () => {
    expect(add(4.5, 2.25)).toBe(6.75);
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 10);
  });

  it("adds a shipping fee to a subtotal", () => {
    expect(add(24.9, 5.9)).toBeCloseTo(30.8, 10);
  });

  it("handles large safe integers (prices in cents)", () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER);
  });

  it("propagates NaN", () => {
    expect(add(NaN, 1)).toBeNaN();
  });
});

describe("multiply(a, b)", () => {
  it.each([
    [3, 4, 12],
    [1, 99, 99],
    [0, 15, 0],
    [-2, 3, -6],
    [-2, -3, 6],
  ])("multiply(%d, %d) === %d", (a, b, expected) => {
    expect(multiply(a, b)).toBe(expected);
  });

  it("calculates a line total: unit price × quantity", () => {
    expect(multiply(3.5, 4)).toBe(14);
    expect(multiply(19.99, 3)).toBeCloseTo(59.97, 10);
  });

  it("calculates a tax amount (25.5 %) from a net price", () => {
    expect(multiply(100, 0.255)).toBeCloseTo(25.5, 10);
  });

  it("is commutative", () => {
    expect(multiply(6, 7)).toBe(multiply(7, 6));
  });

  it("handles Infinity and NaN like JavaScript multiplication", () => {
    expect(multiply(Infinity, 2)).toBe(Infinity);
    expect(multiply(NaN, 2)).toBeNaN();
  });
});

describe("sum(arr)", () => {
  it("sums a list of line totals", () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(sum([10, 20, 30, 40])).toBe(100);
  });

  it("returns the single value for a one-item cart", () => {
    expect(sum([42])).toBe(42);
  });

  it("returns 0 for an empty cart instead of throwing", () => {
    expect(() => sum([])).not.toThrow();
    expect(sum([])).toBe(0);
  });

  it("handles negative values (discount lines)", () => {
    expect(sum([20, -5])).toBe(15);
    expect(sum([-1, -2, -3])).toBe(-6);
  });

  it("handles decimal prices", () => {
    expect(sum([0.1, 0.2])).toBeCloseTo(0.3, 10);
    expect(sum([4.9, 3.5, 2.2])).toBeCloseTo(10.6, 10);
  });

  it("handles zeros", () => {
    expect(sum([0, 0, 0])).toBe(0);
  });

  it("does not modify the input array", () => {
    const items = [3, 2, 1];
    sum(items);
    expect(items).toEqual([3, 2, 1]);
  });

  it("handles a large cart (1000 items)", () => {
    const items = Array.from({ length: 1000 }, () => 1);
    expect(sum(items)).toBe(1000);
  });
});

describe("roundTo(n, decimals)", () => {
  it("rounds to two decimals (euros and cents)", () => {
    expect(roundTo(1.234, 2)).toBe(1.23);
    expect(roundTo(1.236, 2)).toBe(1.24);
    expect(roundTo(59.970000000000006, 2)).toBe(59.97);
  });

  it("rounds a half cent up", () => {
    expect(roundTo(1.235, 2)).toBe(1.24);
    expect(roundTo(0.125, 2)).toBe(0.13);
  });

  it("rounds half cents correctly despite floating point representation", () => {
    // 1.005 * 100 === 100.49999999999999 in JavaScript
    expect(roundTo(1.005, 2)).toBe(1.01);
    expect(roundTo(2.675, 2)).toBe(2.68);
    expect(roundTo(8.345, 2)).toBe(8.35);
  });

  it("fixes the classic 0.1 + 0.2 problem", () => {
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
  });

  it("rounds to an integer with 0 decimals", () => {
    expect(roundTo(2.4, 0)).toBe(2);
    expect(roundTo(2.5, 0)).toBe(3);
    expect(roundTo(2.6, 0)).toBe(3);
  });

  it("rounds to one and three decimals", () => {
    expect(roundTo(123.456, 1)).toBe(123.5);
    expect(roundTo(1.23456, 3)).toBe(1.235);
  });

  it("leaves numbers that are already rounded unchanged", () => {
    expect(roundTo(10, 2)).toBe(10);
    expect(roundTo(4.5, 2)).toBe(4.5);
    expect(roundTo(0, 2)).toBe(0);
  });

  it("rounds negative numbers (refunds)", () => {
    expect(roundTo(-1.234, 2)).toBe(-1.23);
    expect(roundTo(-1.236, 2)).toBe(-1.24);
  });

  it("handles very small numbers", () => {
    expect(roundTo(0.0000001, 2)).toBe(0);
  });

  it("handles large prices", () => {
    expect(roundTo(123456.789, 2)).toBe(123456.79);
  });
});

describe("cart total calculation (integration)", () => {
  it("computes the rounded order total from lines, discount and shipping", () => {
    const lines = [multiply(3.95, 2), multiply(1.15, 3), multiply(12.9, 1)];
    const subtotal = sum(lines); // 7.9 + 3.45 + 12.9 = 24.25
    const withShipping = add(subtotal, 5.9);
    expect(roundTo(withShipping, 2)).toBe(30.15);
  });
});
