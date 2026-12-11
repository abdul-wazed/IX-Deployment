Title: addDays() modifies the Date object passed to it
Labels: bug, priority: must

**File / function:** `src/dates/addDateUtils.js` → `addDays(date, days)`

**Description**
The function calls `date.setDate(...)` on the argument and returns the same object. The caller's original date is changed. (`addHours`, `addMinutes` and `addSeconds` have the same design, see the code review issue.)

**Steps to reproduce**
```js
const orderDate = new Date(2026, 4, 10);
const delivery = addDays(orderDate, 3);
orderDate; // 13 May 2026 (expected 10 May 2026)
delivery === orderDate; // true
```

**Impact:** the stored order date silently becomes the delivery date. Calling the function twice (earliest and latest delivery) gives wrong results.

**Failing tests:** `test/addDays.test.js` – 3 tests

**Resolution:** Fixed: the function copies the date (`new Date(date.getTime())`) and modifies the copy.
