Title: isEmail() logic is inverted: valid addresses return false, invalid ones return true
Labels: bug, priority: must

**File / function:** `src/validation/emailValidationUtils.js` → `isEmail(str)`

**Description**
`isEmail` returns `!str.includes("@")`. Any string containing `@` is rejected and any string without `@` (even `""`) is accepted. The function also throws a `TypeError` for `undefined`/`null`, which an empty form field can produce.

**Steps to reproduce**
```js
isEmail("user@example.com"); // false  (expected true)
isEmail("hello");            // true   (expected false)
isEmail("");                 // true   (expected false)
isEmail(undefined);          // TypeError (expected false)
```

**Impact on the web shop:** customers cannot register and order confirmations cannot be sent. Critical.

**Failing tests:** `test/emailValidation.test.js` – 16 tests

**Resolution:** Fixed in commit "Fix defects found by unit tests". The function now returns `false` for non-strings and validates the format `local@domain.tld` (no spaces, exactly one `@`, at least one dot in the domain) with a regular expression.
