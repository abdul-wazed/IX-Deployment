Title: clamp() returns max for values below min and min for values above max
Labels: bug, priority: must

**File / function:** `src/logic/rangeUtils.js` → `clamp(value, min, max)`

**Description**
The return values in the two `if` branches are swapped.

**Steps to reproduce**
```js
clamp(0, 1, 10);  // 10 (expected 1)
clamp(11, 1, 10); // 1  (expected 10)
```

**Impact:** a customer who lowers the quantity to 0 gets the maximum quantity in the cart, and a customer who asks for too many gets 1.

**Failing tests:** `test/clamp.test.js` – 5 tests

**Resolution:** Fixed: the branches now return `min` and `max` the right way round.
