Title: hasUppercase() does not recognise Finnish uppercase letters Ä, Ö, Å
Labels: bug, priority: must

**File / function:** `src/validation/passwordValidationUtils.js` → `hasUppercase(str)`

**Description**
The regular expression `/[A-Z]/` only covers ASCII letters. Uppercase letters such as `Ä`, `Ö` and `Å` are not detected.

**Steps to reproduce**
```js
hasUppercase("Äiti1234"); // false (expected true)
```

**Impact:** Finnish customers whose only uppercase letter is Ä/Ö/Å get a confusing "password must contain an uppercase letter" error. Minor severity, but the shop's users are Finnish.

**Failing tests:** `test/passwordValidation.test.js` – 1 test

**Resolution:** Fixed: changed to the Unicode property escape `/\p{Lu}/u`.
