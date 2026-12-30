## Bug 1 – bug1.py
**Intended Behavior**: Calculate the average of a list of scores.  
**Issue Type**: Syntax error (missing closing parenthesis).  
**Notes**: The `print(f"Average score: {average}"` line is missing its final `)`, so the script raises a `SyntaxError` and does not run at all.  

## Bug 2 – bug2.js
**Intended Behavior**: Allow users aged 18 or older to register.  
**Issue Type**: Logic error (wrong comparison operator).  
**Notes**: `age > 18` excludes users who are exactly 18, so age 18 is wrongly denied. The condition should be `age >= 18`.  

## Bug 3 – bug3.py
**Intended Behavior**: Find a product by name and display it in uppercase, or show a friendly not-found message.  
**Issue Type**: Unhandled missing value (`None`).  
**Notes**: Searching for `"camera"` makes `products.get()` return `None`, and calling `.upper()` on it raises an `AttributeError`. The function should check for `None` and print a not-found message.  

## Bug 4 – Bug4.java
**Intended Behavior**: Print every item in the shopping list exactly once.  
**Issue Type**: Off-by-one error.  
**Notes**: The loop condition `i <= items.length` goes one index past the end of the array. All five items print, then the program throws an `ArrayIndexOutOfBoundsException`. The condition should be `i < items.length`.