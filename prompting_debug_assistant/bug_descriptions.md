## Bug 1 – bug1.py
**Intended Behavior**: Calculate the average of a list of scores.  
**Issue Type**: Syntax error.  
**Notes**: The first `print` call is missing its closing parenthesis, so the script raises a `SyntaxError` and does not run.  

## Bug 2 – bug2.js
**Intended Behavior**: Allow users aged 18 or older to register.  
**Issue Type**: Logic error.  
**Notes**: `age > 18` wrongly denies users who are exactly 18. It should be `age >= 18`.  

## Bug 3 – bug3.py
**Intended Behavior**: Display a product name in uppercase, or a friendly not-found message.  
**Issue Type**: Runtime exception.  
**Notes**: For `"camera"`, `products.get()` returns `None`, and calling `.upper()` on it raises an `AttributeError`.  

## Bug 4 – Bug4.java
**Intended Behavior**: Print every item in the shopping list exactly once.  
**Issue Type**: Off-by-one error.  
**Notes**: `i <= items.length` runs one step too far, so an `ArrayIndexOutOfBoundsException` is thrown after the last item. It should be `i < items.length`.  

## Bug 5 – bug5.js
**Intended Behavior**: Return the three highest scores, from highest to lowest.  
**Issue Type**: Misuse of data types and library methods.  
**Notes**: `sort()` without a compare function sorts numbers as strings, giving `9, 80, 7` instead of `100, 80, 25`. Use `sort((a, b) => b - a)` and remove `reverse()`.