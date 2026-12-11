Title: add() subtracts instead of adding
Labels: bug, priority: must

**File / function:** `src/math/basicMathUtils.js` → `add(a, b)`

**Description**
`add` returns `a - b`.

**Steps to reproduce**
```js
add(2, 3);       // -1 (expected 5)
add(24.9, 5.9);  // 19 (expected 30.8)
```

**Impact:** adding shipping to the subtotal gives a wrong order total. Critical.

**Failing tests:** `test/cartMath.test.js` – 9 tests, plus the cart total integration test

**Resolution:** Fixed: changed to `a + b`.
