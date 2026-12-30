# Bug Snippet Descriptions

## Bug 1 – bug1.py

**Intended Behavior:**  
Calculate the average of a list of student scores and display the result.

**Language:** Python

**Issue Type:** Syntax Error

**Description:**  
The print statement is missing a closing parenthesis. This causes a syntax error and prevents the program from running.

**Expected Result:**  
The program should calculate and display the average score correctly.

---

## Bug 2 – bug2.js

**Intended Behavior:**  
Check whether a user is old enough to register. Users who are 18 years old or older should be allowed to register.

**Language:** JavaScript

**Issue Type:** Logical Error

**Description:**  
The age condition uses `age > 18` instead of `age >= 18`. As a result, users who are exactly 18 years old are incorrectly denied registration.

**Expected Result:**  
Users aged 18 or older should be allowed to register, while users younger than 18 should be denied.

---

## Bug 3 – bug3.py

**Intended Behavior:**  
Find a product by name and display its name in uppercase. If the product does not exist, display a friendly not-found message.

**Language:** Python

**Issue Type:** Runtime Exception

**Description:**  
The program uses `.upper()` on the result of `products.get()`. When a product is not found, the method returns `None`, and calling `.upper()` on `None` causes an AttributeError.

**Expected Result:**  
The program should display the product name in uppercase when it exists and show a friendly message when it cannot find the product.
---

## Bug 4 – bug4.java

**Intended Behavior:**  
Print all items in a shopping list exactly once.

**Language:** Java

**Issue Type:** Off-by-One Error (Loop Error)

**Description:**  
The for loop uses `i <= items.length` instead of `i < items.length`. This causes the program to access an array index that does not exist, resulting in an ArrayIndexOutOfBoundsException.

**Expected Result:**  
The program should print all five shopping list items without producing an exception.