# Fix Validation

All fixed files run with exit code 0. Functions were tested with assertions (`assert` in Python and Node.js); the Java output was compared with `diff`.

## Bug 1 – bug1_fixed.py
**Manual Tweaks**: None.

| Input | Expected Output | Actual Output |
|---|---|---|
| `[70, 85, 90, 95]` | `85.0` | `85.0` ✅ |
| `[100]` | `100.0` | `100.0` ✅ |
| `[1, 2]` | `1.5` | `1.5` ✅ |
| `[]` | `0` | `0` ✅ |

## Bug 2 – bug2_fixed.js
**Manual Tweaks**: None.

| Input | Expected Output | Actual Output |
|---|---|---|
| `17` | `false` | `false` ✅ |
| `18` | `true` | `true` ✅ |
| `19` | `true` | `true` ✅ |
| `17.5` | `false` | `false` ✅ |
| `0` | `false` | `false` ✅ |

## Bug 3 – bug3_fixed.py
**Manual Tweaks**: None. Used the `None` check from the AI's suggestions.

| Input | Expected Output | Actual Output |
|---|---|---|
| `"laptop"` | `Product found: THINKPAD` | `Product found: THINKPAD` ✅ |
| `"tablet"` | `Product found: IPAD` | `Product found: IPAD` ✅ |
| `"camera"` | `Sorry, 'camera' was not found.` | `Sorry, 'camera' was not found.` ✅ |
| `""` | `Sorry, '' was not found.` | `Sorry, '' was not found.` ✅ |

## Bug 4 – bug4_fixed.java
**Manual Tweaks**: None.

| Input | Expected Output | Actual Output |
|---|---|---|
| Built-in list of 5 items | Heading, then Bread, Milk, Eggs, Cheese, Butter once each, no exception | Same as expected ✅ |

## Bug 5 – bug5_fixed.js
**Manual Tweaks**: None.

| Input | Expected Output | Actual Output |
|---|---|---|
| `[9, 80, 100, 25, 7]` | `[100, 80, 25]` | `[100, 80, 25]` ✅ |
| `[5, 40]` | `[40, 5]` | `[40, 5]` ✅ |
| `[]` | `[]` | `[]` ✅ |
| `[10, 10, 2, 1]` | `[10, 10, 2]` | `[10, 10, 2]` ✅ |
| `[-5, -1, -20, 0]` | `[0, -1, -5]` | `[0, -1, -5]` ✅ |

The input array was also confirmed to be unchanged after the call.