const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

/* =========================
   SEED FOOD ITEMS (FULL LIST)
========================= */
router.post("/seed", async (req, res) => {
  try {
    const foods = [
      // 🍕 PIZZAS
      { name: "Margherita Pizza", price: 199, description: "Classic cheese pizza", category: "Pizza" },
      { name: "Farmhouse Pizza", price: 249, description: "Loaded with vegetables", category: "Pizza" },
      { name: "Pepperoni Pizza", price: 299, description: "Pepperoni with cheese", category: "Pizza" },
      { name: "Veg Supreme Pizza", price: 269, description: "Mixed vegetables pizza", category: "Pizza" },
      { name: "Paneer Tikka Pizza", price: 279, description: "Spicy paneer topping", category: "Pizza" },
      { name: "BBQ Chicken Pizza", price: 329, description: "Grilled chicken pizza", category: "Pizza" },

      // ☕ CAFE
      { name: "Cappuccino", price: 120, description: "Hot creamy cappuccino", category: "Cafe" },
      { name: "Latte", price: 130, description: "Fresh brewed latte", category: "Cafe" },
      { name: "Cold Coffee", price: 150, description: "Chilled coffee drink", category: "Cafe" },
      { name: "Mocha", price: 140, description: "Chocolate flavored coffee", category: "Cafe" },
      { name: "Chocolate Brownie", price: 110, description: "Rich chocolate brownie", category: "Cafe" },
      { name: "Chicken Sandwich", price: 160, description: "Grilled chicken sandwich", category: "Cafe" },

      // 🍔 FAST FOOD
      { name: "Chicken Burger", price: 140, description: "Juicy chicken burger", category: "Fast Food" },
      { name: "Veg Burger", price: 120, description: "Crispy veg burger", category: "Fast Food" },
      { name: "French Fries", price: 90, description: "Crispy golden fries", category: "Fast Food" },
      { name: "Cheese Garlic Bread", price: 110, description: "Cheesy garlic bread", category: "Fast Food" },
      { name: "Chicken Nuggets", price: 150, description: "Crunchy nuggets", category: "Fast Food" },
      { name: "Veg Wrap", price: 130, description: "Healthy veg wrap", category: "Fast Food" },

      // 🥤 BEVERAGES
      { name: "Coca Cola", price: 60, description: "Chilled coke", category: "Beverages" },
      { name: "Pepsi", price: 60, description: "Refreshing pepsi", category: "Beverages" },
      { name: "Chocolate Milkshake", price: 140, description: "Creamy chocolate shake", category: "Beverages" },
      { name: "Strawberry Milkshake", price: 140, description: "Sweet strawberry shake", category: "Beverages" },
      { name: "Fresh Lime Soda", price: 80, description: "Refreshing lime soda", category: "Beverages" },
      { name: "Iced Tea", price: 100, description: "Cool iced tea", category: "Beverages" }
    ];

    console.log("Seeding food data...");

    await Food.deleteMany(); // clear old data
    await Food.insertMany(foods);

    res.json({ message: "24 Food items added successfully!" });

  } catch (error) {
    console.log("SEED ERROR:", error);
    res.status(500).json({ message: "Error adding foods" });
  }
});

/* =========================
   GET ALL FOOD ITEMS
========================= */
router.get("/", async (req, res) => {
  try {
    console.log("Fetching foods...");

    const foods = await Food.find();

    res.json(foods);
  } catch (error) {
    console.log("GET ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;