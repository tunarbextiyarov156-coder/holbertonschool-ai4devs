# AI Debug Log

**AI assistant**: Claude  
**Prompt used for each file** (with the snippet, plus the error or output shown):
> "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"

Each fix was tested on a copy, so the original snippets remain buggy.

## Bug 1 – bug1.py
**Error Observed**: `SyntaxError: '(' was never closed` (line 13)  
**AI Diagnosis**: The first `print` call is missing its closing parenthesis. Python cannot parse the file, so none of it runs.  
**Suggested Fix**: `print(f"Average score: {average}")`  
**Alternative Fixes Tested**: None.  
**Result**: Fix works. Prints `Average score: 85.0`, then `85.0`.  

## Bug 2 – bug2.js
**Error Observed**: No exception. Output includes `Age 18: registration denied`.  
**AI Diagnosis**: `age > 18` is false when the age is exactly 18.  
**Suggested Fix**: `if (age >= 18)`  
**Alternative Fixes Tested**: `if (age > 17)`.  
**Result**: Both work for these whole-number ages. `>= 18` is preferred because it matches the requirement and also handles values such as 17.5 correctly.  

## Bug 3 – bug3.py
**Error Observed**:
```text
File "bug3.py", line 21, in <module>
    display_product(term)
File "bug3.py", line 14, in display_product
    print("Product found: " + product.upper())
AttributeError: 'NoneType' object has no attribute 'upper'
```
**AI Diagnosis**: `products.get("camera")` returns `None` because the key is missing, and `None` has no `upper()` method.  
**Suggested Fix**: Before printing, add:
```python
if product is None:
    print(f"Sorry, '{product_name}' was not found.")
    return
```
**Alternative Fixes Tested**: (a) `try`/`except AttributeError` around the `print`. (b) `products.get(product_name, "Not found")`.  
**Result**: The `None` check works and is preferred. (a) also works but could hide unrelated `AttributeError`s. (b) stops the crash but prints `Product found: NOT FOUND`, so it does **not** meet the intended behavior.  

## Bug 4 – bug4.java
**Error Observed**:
```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5
    at Bug4.main(bug4.java:17)
```
**AI Diagnosis**: Valid indexes are 0 to 4, but `i <= items.length` also tries index 5.  
**Suggested Fix**: `i < items.length`  
**Alternative Fixes Tested**: Enhanced loop, `for (String item : items)`.  
**Result**: Both print all five items once. The enhanced loop removes the index altogether.  

## Bug 5 – bug5.js
**Error Observed**: No exception. Output is `Top three scores: 9, 80, 7`.  
**AI Diagnosis**: `sort()` without a compare function converts numbers to strings, so `"9"` ranks above `"80"` and `"100"`.  
**Suggested Fix**: `const ranked = [...scores].sort((a, b) => b - a);`  
**Alternative Fixes Tested**: (a) `sort((a, b) => a - b).reverse()`. (b) `Array.from(Int32Array.from(scores).sort().reverse())`.  
**Result**: All three print `100, 80, 25`. The first is preferred as the simplest. (b) is only safe for 32-bit integers.