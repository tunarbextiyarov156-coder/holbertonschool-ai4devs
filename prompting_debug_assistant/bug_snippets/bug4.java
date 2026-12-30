// Intended: Print all items in the shopping list exactly once.

public class Bug4 {
    public static void main(String[] args) {

        String[] items = {
            "Bread",
            "Milk",
            "Eggs",
            "Cheese",
            "Butter"
        };

        System.out.println("Shopping List:");

        for (int i = 0; i <= items.length; i++) {
            System.out.println(items[i]);
        }
    }
}
