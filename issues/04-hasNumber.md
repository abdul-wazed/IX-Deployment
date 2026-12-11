Title: hasNumber() returns a match array or null instead of a boolean
Labels: bug, priority: must

**File / function:** `src/validation/passwordValidationUtils.js` → `hasNumber(str)`

**Description**
The function returns `str.match(/[0-9]/)`. According to the documentation it should return a `boolean`. It returns an array (`["1"]`) or `null`.

**Steps to reproduce**
```js
hasNumber("abc1"); // ["1", index: 3, ...] (expected true)
hasNumber("abc");  // null                 (expected false)
hasNumber("abc1") === true; // false
```

**Impact:** works by accident in `if` conditions, but strict comparisons, JSON serialisation of validation results and `&&` chains return the wrong type (`isStrong && hasNumber(pw)` returns `null` instead of `false`).

**Failing tests:** `test/passwordValidation.test.js` – 12 tests, plus 2 password-policy integration tests

**Resolution:** Fixed: changed to `/[0-9]/.test(str)`.
