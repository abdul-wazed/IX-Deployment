Title: hasMinimumLength() has an off-by-one error
Labels: bug, priority: must

**File / function:** `src/validation/passwordValidationUtils.js` → `hasMinimumLength(str, length)`

**Description**
The check is `str.length >= length + 1`, so a string must be one character *longer* than the minimum.

**Steps to reproduce**
```js
hasMinimumLength("abcdefgh", 8); // false (expected true)
hasMinimumLength("", 0);         // false (expected true)
```

**Impact:** a valid 8-character password is rejected during registration.

**Failing tests:** `test/passwordValidation.test.js` – 5 tests

**Resolution:** Fixed: changed to `str.length >= length`.
