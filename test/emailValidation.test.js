// Priority: MUST — customer registration and order confirmation e-mails.
import { describe, it, expect } from "vitest";
import { isEmail } from "../src/validation/emailValidationUtils.js";

describe("isEmail(str)", () => {
  describe("accepts valid e-mail addresses", () => {
    it.each([
      "matti.meikalainen@example.com",
      "user@example.fi",
      "a@b.co",
      "first.last+orders@sub.domain.org",
      "user_name-1@my-shop.example",
      "UPPER@EXAMPLE.COM",
      "1234@numbers.net",
    ])("returns true for %s", (email) => {
      expect(isEmail(email)).toBe(true);
    });
  });

  describe("rejects invalid e-mail addresses", () => {
    it.each([
      ["empty string", ""],
      ["only whitespace", "   "],
      ["missing @", "userexample.com"],
      ["missing local part", "@example.com"],
      ["missing domain", "user@"],
      ["domain without dot / TLD", "user@example"],
      ["two @ symbols", "user@@example.com"],
      ["two separate @ parts", "user@shop@example.com"],
      ["space inside", "matti meikalainen@example.com"],
      ["leading space", " user@example.com"],
      ["trailing space", "user@example.com "],
      ["domain ends with dot", "user@example."],
      ["only @", "@"],
      ["plain word", "hello"],
    ])("returns false for %s (%j)", (_label, email) => {
      expect(isEmail(email)).toBe(false);
    });
  });

  it("always returns a boolean", () => {
    expect(typeof isEmail("user@example.com")).toBe("boolean");
    expect(typeof isEmail("nope")).toBe("boolean");
  });

  describe("handles non-string input from forms without crashing", () => {
    it.each([
      ["undefined", undefined],
      ["null", null],
      ["number", 12345],
      ["object", {}],
      ["array", ["user@example.com"]],
    ])("returns false for %s", (_label, value) => {
      expect(() => isEmail(value)).not.toThrow();
      expect(isEmail(value)).toBe(false);
    });
  });
});
