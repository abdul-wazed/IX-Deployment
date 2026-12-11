// Priority: MUST — password policy for customer accounts
// (min. 8 characters, at least one uppercase letter and one digit).
import { describe, it, expect } from "vitest";
import {
  hasMinimumLength,
  hasUppercase,
  hasNumber,
} from "../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength(str, length)", () => {
  it("returns true when the string is exactly the minimum length", () => {
    expect(hasMinimumLength("abcdefgh", 8)).toBe(true);
  });

  it("returns true when the string is longer than the minimum", () => {
    expect(hasMinimumLength("abcdefghijkl", 8)).toBe(true);
  });

  it("returns false when the string is one character too short", () => {
    expect(hasMinimumLength("abcdefg", 8)).toBe(false);
  });

  it("returns false for an empty string when a length is required", () => {
    expect(hasMinimumLength("", 1)).toBe(false);
    expect(hasMinimumLength("", 8)).toBe(false);
  });

  it("returns true for any string when the minimum length is 0", () => {
    expect(hasMinimumLength("", 0)).toBe(true);
    expect(hasMinimumLength("a", 0)).toBe(true);
  });

  it("counts whitespace and special characters as characters", () => {
    expect(hasMinimumLength("a b c d ", 8)).toBe(true);
    expect(hasMinimumLength("!@#$%^&*", 8)).toBe(true);
  });

  it("works for a single-character requirement", () => {
    expect(hasMinimumLength("x", 1)).toBe(true);
  });

  it("counts Finnish letters (ä, ö, å) as one character each", () => {
    expect(hasMinimumLength("äöåäöåäö", 8)).toBe(true);
  });

  it("always returns a boolean", () => {
    expect(typeof hasMinimumLength("abc", 2)).toBe("boolean");
  });
});

describe("hasUppercase(str)", () => {
  it.each(["Password1", "PASSWORD", "passworD", "pass Word", "1A"])(
    "returns true for %j",
    (str) => {
      expect(hasUppercase(str)).toBe(true);
    }
  );

  it.each(["password1", "", "12345678", "!@#$%", "   "])(
    "returns false for %j",
    (str) => {
      expect(hasUppercase(str)).toBe(false);
    }
  );

  it("treats Finnish uppercase letters (Ä, Ö, Å) as uppercase", () => {
    expect(hasUppercase("Äiti1234")).toBe(true);
    expect(hasUppercase("salasanaÖ")).toBe(true);
    expect(hasUppercase("Åland99")).toBe(true);
  });

  it("does not treat Finnish lowercase letters as uppercase", () => {
    expect(hasUppercase("äöå")).toBe(false);
  });

  it("always returns a boolean", () => {
    expect(typeof hasUppercase("A")).toBe("boolean");
  });
});

describe("hasNumber(str)", () => {
  it.each(["password1", "1password", "pass1word", "0", "abc9", "12345678"])(
    "returns true for %j",
    (str) => {
      expect(hasNumber(str)).toBe(true);
    }
  );

  it.each(["password", "", "PASSWORD", "!@#$%", "one two"])(
    "returns false for %j",
    (str) => {
      expect(hasNumber(str)).toBe(false);
    }
  );

  it("returns a boolean, not a match object or null", () => {
    expect(typeof hasNumber("abc1")).toBe("boolean");
    expect(typeof hasNumber("abc")).toBe("boolean");
  });
});

describe("password policy used by the shop (integration of the three checks)", () => {
  const isStrongPassword = (pw) =>
    hasMinimumLength(pw, 8) && hasUppercase(pw) && hasNumber(pw);

  it("accepts a password meeting all rules", () => {
    expect(isStrongPassword("Leipomo2026")).toBe(true);
    expect(isStrongPassword("Abcdefg1")).toBe(true); // exactly 8 chars
  });

  it.each([
    ["too short", "Abcde1"],
    ["no uppercase", "leipomo2026"],
    ["no digit", "Leipomoleipa"],
    ["empty", ""],
  ])("rejects a password that is %s", (_label, pw) => {
    expect(isStrongPassword(pw)).toBe(false);
  });
});
