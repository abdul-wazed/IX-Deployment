Title: sum() throws TypeError for an empty array
Labels: bug, priority: must

**File / function:** `src/math/statisticsUtils.js` → `sum(arr)`

**Description**
`arr.reduce(...)` is called without an initial value, so an empty array throws `TypeError: Reduce of empty array with no initial value`.

**Steps to reproduce**
```js
sum([]); // TypeError (expected 0)
```

**Impact:** the cart page crashes when the cart is empty.

**Failing tests:** `test/cartMath.test.js` – 1 test

**Resolution:** Fixed: initial value `0` added to `reduce`.
