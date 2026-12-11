# Utility library unit tests: Leipomo Lumo web shop

[![Unit tests and coverage](https://github.com/abdul-wazed/VIII-Deployment/actions/workflows/test.yml/badge.svg)](https://github.com/abdul-wazed/VIII-Deployment/actions/workflows/test.yml)
[![Coverage Status](https://coveralls.io/repos/github/abdul-wazed/VIII-Deployment/badge.svg?branch=main)](https://coveralls.io/github/abdul-wazed/VIII-Deployment?branch=main)

Unit tests for the [AT00CK37-3004 JavaScript utility library](https://github.com/petri-rantanen/AT00CK37-3004)
(course assignment, LAB University of Applied Sciences).

## Application

**Leipomo Lumo** is an imaginary online shop for a small Finnish bakery. Customers can:

1. **register** an account with an e-mail address and a password (min. 8 characters, one uppercase letter, one digit),
2. **add products to a cart** and change the quantities (1 to the amount in stock),
3. **see the order total**: line totals, subtotal and shipping, rounded to cents,
4. **choose a pick-up/delivery date** a given number of days after the order date.

The application is not implemented. Only the library functions it would use are tested.

## MoSCoW prioritisation (summary)

| Priority | Functions / files | Reason |
|---|---|---|
| **Must** (tested) | `isEmail`, `hasMinimumLength`, `hasUppercase`, `hasNumber`, `add`, `multiply`, `sum`, `roundTo`, `clamp`, `addDays` | Registration, cart total and delivery date cannot work without them. An error here means lost orders or wrong charges. |
| **Should** | `formatDate`, `getWeekday`, `isBefore`, `isAfter`, `subtract`, `toPercent`, `isPositive`, `isInteger`, `toNumber`, `parseInteger`, `trim`, `isEmptyString`, `isSecureUrl`, `generateUUIDLike` | Important for usability and display, but a workaround exists or the failure is visible and not harmful. |
| **Could** | `capitalize`, `removeExtraSpaces`, `groupBy`, `average`, `max`, `min`, `formatTime`, `differenceInDays`, `isNumeric`, `padStart`, `hasLowercase`, `getExtension`, `bytesToKB`, `hasAtSymbol`, `hasDomain`, `hasValidLength` | Nice to have (product listings, review stars, image uploads). |
| **Won't** | `conversion/temperatureUtils.js`, `conversion/timeConversionUtils.js`, `logic/booleanUtils.js`, `logic/truthTableUtils.js`, `math/advancedMathUtils.js`, `misc/colorUtils.js`, `collections/setCollectionUtils.js`, `collections/mapCollectionUtils.js`, most of `arrays/*`, `objects/*`, `strings/splitUtils.js` | Not needed by the shop. |

The full justification is in the test report.

## Tests

| Test file | Functions | Library file |
|---|---|---|
| `test/emailValidation.test.js` | `isEmail` | `src/validation/emailValidationUtils.js` |
| `test/passwordValidation.test.js` | `hasMinimumLength`, `hasUppercase`, `hasNumber` | `src/validation/passwordValidationUtils.js` |
| `test/cartMath.test.js` | `add`, `multiply`, `sum`, `roundTo` | `src/math/basicMathUtils.js`, `statisticsUtils.js`, `roundingUtils.js` |
| `test/clamp.test.js` | `clamp` | `src/logic/rangeUtils.js` |
| `test/addDays.test.js` | `addDays` | `src/dates/addDateUtils.js` |

129 test cases in total. Against the original library, 56 of them fail and expose 9 defects. See the [issues](../../issues).

## Tools and configuration

* **Node.js** 22.12+ / 24 (Vitest 5 requires `^22.12.0 || ^24.0.0`)
* **Vitest** test runner, native ES module support
* **@vitest/coverage-v8** coverage (`text` to the console, `lcov` for Coveralls, `html` locally)
* **GitHub Actions** (`.github/workflows/test.yml`) runs on every push to any branch, on pull requests to `main`, and manually. It tests on Node 22 and 24 and uploads `coverage/lcov.info` from the Node 24 job to Coveralls.
* **Coveralls** coverage history and badge
* Tests run in time zone `Europe/Helsinki` (set in `vitest.config.js`), so the date tests give the same result locally and on the UTC runner.
* Coverage is measured for the seven library files that contain the tested functions.

## Running locally

```bash
npm install
npm test           # run the tests
npm run coverage   # tests + coverage report (coverage/index.html)
```

## Handling of defects

Bugs in the 10 tested functions were **fixed** in the copy of the library in `src/` (commit
"Fix defects found by unit tests", closes #1–#9). Defects noticed in untested functions were
reported in #19 and **not fixed**.
