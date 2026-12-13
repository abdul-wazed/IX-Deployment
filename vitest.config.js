import { defineConfig } from "vitest/config";

// Run all date tests in Finnish local time (the shop's time zone), so results
// are the same on a laptop and on the GitHub Actions runner (which uses UTC).
process.env.TZ = "Europe/Helsinki";

export default defineConfig({
  test: {
    include: ["test/**/*.test.js"],
    reporters: ["verbose"],
    coverage: {
      provider: "v8",
      // Coverage is measured for the files that contain the 10 tested functions
      // and for the web shop's application logic.
      include: [
        "web/cart.js",
        "src/validation/emailValidationUtils.js",
        "src/validation/passwordValidationUtils.js",
        "src/math/basicMathUtils.js",
        "src/math/statisticsUtils.js",
        "src/math/roundingUtils.js",
        "src/logic/rangeUtils.js",
        "src/dates/addDateUtils.js",
      ],
      reporter: ["text", "lcov", "html"],
      reportsDirectory: "./coverage",
      // Produce a coverage report even when some tests fail (bugs found).
      reportOnFailure: true,
    },
  },
});
