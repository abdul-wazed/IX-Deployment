// Priority: MUST — calculates the estimated delivery / pick-up date.
// Tests run with TZ=Europe/Helsinki (set in vitest.config.js).
import { describe, it, expect } from "vitest";
import { addDays } from "../src/dates/addDateUtils.js";

const ymd = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()];

describe("addDays(date, days)", () => {
  it("returns a Date object", () => {
    expect(addDays(new Date(2026, 0, 1), 1)).toBeInstanceOf(Date);
  });

  it("adds days within the same month", () => {
    expect(ymd(addDays(new Date(2026, 0, 10), 5))).toEqual([2026, 1, 15]);
  });

  it("adds one day", () => {
    expect(ymd(addDays(new Date(2026, 5, 1), 1))).toEqual([2026, 6, 2]);
  });

  it("returns the same day when adding 0 days", () => {
    expect(ymd(addDays(new Date(2026, 5, 15), 0))).toEqual([2026, 6, 15]);
  });

  it("rolls over to the next month", () => {
    expect(ymd(addDays(new Date(2026, 0, 30), 5))).toEqual([2026, 2, 4]);
  });

  it("rolls over to the next year", () => {
    expect(ymd(addDays(new Date(2026, 11, 30), 3))).toEqual([2027, 1, 2]);
  });

  it("handles a leap year (29 February 2028)", () => {
    expect(ymd(addDays(new Date(2028, 1, 28), 1))).toEqual([2028, 2, 29]);
    expect(ymd(addDays(new Date(2028, 1, 28), 2))).toEqual([2028, 3, 1]);
  });

  it("handles a non-leap year (no 29 February 2026)", () => {
    expect(ymd(addDays(new Date(2026, 1, 28), 1))).toEqual([2026, 3, 1]);
  });

  it("subtracts days when the number is negative", () => {
    expect(ymd(addDays(new Date(2026, 2, 1), -1))).toEqual([2026, 2, 28]);
    expect(ymd(addDays(new Date(2027, 0, 1), -1))).toEqual([2026, 12, 31]);
  });

  it("adds a large number of days (365)", () => {
    expect(ymd(addDays(new Date(2026, 0, 1), 365))).toEqual([2027, 1, 1]);
  });

  it("keeps the local time of day across a daylight saving change", () => {
    // Finland moves to summer time on 29 March 2026.
    const result = addDays(new Date(2026, 2, 28, 12, 0, 0), 1);
    expect(ymd(result)).toEqual([2026, 3, 29]);
    expect(result.getHours()).toBe(12);
    expect(result.getMinutes()).toBe(0);
  });

  it("does not modify the original date (order date must stay intact)", () => {
    const orderDate = new Date(2026, 4, 10, 9, 30);
    const original = orderDate.getTime();
    addDays(orderDate, 3);
    expect(orderDate.getTime()).toBe(original);
  });

  it("returns a new Date object, not the same reference", () => {
    const orderDate = new Date(2026, 4, 10);
    expect(addDays(orderDate, 3)).not.toBe(orderDate);
  });

  it("can be called twice on the same date with consistent results", () => {
    const orderDate = new Date(2026, 4, 10);
    const delivery = addDays(orderDate, 2);
    const latest = addDays(orderDate, 5);
    expect(ymd(delivery)).toEqual([2026, 5, 12]);
    expect(ymd(latest)).toEqual([2026, 5, 15]);
  });
});
