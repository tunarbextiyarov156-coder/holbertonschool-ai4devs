# Intended: Find a product by name and display its name in uppercase.
# If the product does not exist, display a friendly not-found message.

products = {
    "laptop": "ThinkPad",
    "phone": "Pixel",
    "tablet": "iPad"
}


def display_product(product_name):
    product = products.get(product_name)

    if product is None:
        print(f"Sorry, '{product_name}' was not found.")
        return

    print("Product found: " + product.upper())


search_terms = ["laptop", "phone", "camera"]

for term in search_terms:
    print(f"Searching for: {term}")
    display_product(term)
