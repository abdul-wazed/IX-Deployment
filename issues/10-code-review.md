Title: Other defects found by code review in functions outside the test scope (not fixed)
Labels: bug, wontfix, priority: should/could/won't

These functions were **not** among the 10 prioritised functions and have no unit tests. The defects below were found when reading the code and were checked quickly in Node.js. They were **left unfixed** because they are outside the scope of this assignment. They must be fixed before the shop starts using the functions.

| Function | Observed | Expected |
|---|---|---|
| `math/basicMathUtils.js` `divide(10, 2)` | `1` (returns `a / a`) | `5` |
| `math/statisticsUtils.js` `min([3, 1, 2])` | `NaN` (missing spread) | `1` |
| `dates/compareDateUtils.js` `isBefore(1 Jan, 2 Jan)` | `false` (same code as `isAfter`) | `true` |
| `dates/compareDateUtils.js` `isSameDay(1 Jan, 8 Jan)` | `true` (compares weekday) | `false` |
| `dates/compareDateUtils.js` `differenceInDays(2 Jan, 1 Jan)` | `7464960000` (wrong operator precedence) | `1` |
| `misc/formatUtils.js` `bytesToKB(2048)` | `2097152` (multiplies) | `2` |
| `misc/formatUtils.js` `bytesToMB(1048576)` | `1024` | `1` |
| `misc/urlUtils.js` `getHostname("https://shop.example.com/cart?x=1")` | `"shop.example.com/cart?x=1"` | `"shop.example.com"` |
| `misc/urlUtils.js` `getPathname("https://shop.example.com/cart/items")` | `"shop.example.com"` | `"/cart/items"` |
| `misc/urlUtils.js` `isSecureUrl("http://shop.example.com")` | `true` | `false` |
| `conversion/numberConversionUtils.js` `toBinary(5)` | `"5"` | `"101"` |
| `conversion/stringConversionUtils.js` `toNumber("3.5")` | `3` (uses parseInt) | `3.5` |
| `conversion/stringConversionUtils.js` `toBoolean("false")` | `true` | `false` |
| `conversion/stringConversionUtils.js` `toArray("abc")` | `["abc"]` (splits on space) | `["a","b","c"]` |
| `validation/emailValidationUtils.js` `hasAtSymbol("@a.com")` | `0` (index, not boolean) | `true` |
| `dates/addDateUtils.js` `addHours/addMinutes/addSeconds` | modify the input date | return a new date |
| `logic/rangeUtils.js` `between(1, 1, 10)` | `false` (exclusive) | unclear from docs; inclusive expected by most users |

**Resolution:** Not fixed. Documented in the test report as a risk for production use.
