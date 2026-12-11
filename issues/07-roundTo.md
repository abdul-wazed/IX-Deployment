Title: roundTo() rounds some half-cent values down because of floating point error
Labels: bug, priority: must

**File / function:** `src/math/roundingUtils.js` → `roundTo(n, decimals)`

**Description**
`Math.round(n * 10 ** decimals) / 10 ** decimals` suffers from binary floating point representation: `1.005 * 100` is `100.49999999999999`.

**Steps to reproduce**
```js
roundTo(1.005, 2); // 1    (expected 1.01)
roundTo(2.675, 2); // 2.67 (expected 2.68)
roundTo(8.345, 2); // 8.34 (expected 8.35)
```

**Impact:** prices and totals can be one cent off.

**Failing tests:** `test/cartMath.test.js` – 1 test

**Resolution:** Fixed: the shifted value is normalised with `toPrecision(15)` before rounding, and rounding is done on the absolute value so negative numbers round symmetrically.
