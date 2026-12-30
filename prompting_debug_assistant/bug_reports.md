# Bug Reports

All code fixes below were suggested by the AI assistant (Claude). No manual edits to the fix logic were needed.

## Bug Report – bug1.py
- **Summary**: Syntax error stops the average calculator from running.
- **Root Cause**: The first `print` call was missing its closing parenthesis.
- **Before**: `print(f"Average score: {average}"`
- **After**: `print(f"Average score: {average}")`
- **Resolution**: AI suggestion: add the parenthesis. Manual edits: none.
- **Lesson Learned**: Read the line and caret in a `SyntaxError`, and use an editor that highlights unmatched brackets.

## Bug Report – bug2.js
- **Summary**: Users aged exactly 18 were denied registration.
- **Root Cause**: A strict comparison excluded the boundary value.
- **Before**: `if (age > 18)`
- **After**: `if (age >= 18)`
- **Resolution**: AI suggestion: use `>=`. Manual edits: none.
- **Lesson Learned**: Test values just below, at and just above every boundary.

## Bug Report – bug3.py
- **Summary**: Searching for a missing product crashed with `AttributeError`.
- **Root Cause**: `products.get()` returned `None`, and the code called `.upper()` on it.
- **Before**:
```python
product = products.get(product_name)

print("Product found: " + product.upper())
```
- **After**:
```python
product = products.get(product_name)

if product is None:
    print(f"Sorry, '{product_name}' was not found.")
    return

print("Product found: " + product.upper())
```
- **Resolution**: AI suggestion: check for `None` before using the value. Manual edits: none.
- **Lesson Learned**: Handle the missing-value case. Preventing a crash is not enough if the message is wrong.

## Bug Report – bug4.java
- **Summary**: The program crashed after printing the shopping list.
- **Root Cause**: The loop ran to index `items.length`, one past the last valid index.
- **Before**: `for (int i = 0; i <= items.length; i++)`
- **After**: `for (int i = 0; i < items.length; i++)`
- **Resolution**: AI suggestion: use `<`. Manual edits: none.
- **Lesson Learned**: Array indexes end at `length - 1`. An enhanced `for` loop avoids index errors when the index isn't needed.

## Bug Report – bug5.js
- **Summary**: The wrong three scores were reported as the highest.
- **Root Cause**: `sort()` without a compare function orders numbers as strings.
- **Before**: `[...scores].sort().reverse()`
- **After**: `[...scores].sort((a, b) => b - a)`
- **Resolution**: AI suggestion: pass a numeric compare function. Manual edits: none.
- **Lesson Learned**: Check a library method's default behavior, and test with numbers that have different digit counts.