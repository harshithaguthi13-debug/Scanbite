const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

/* =========================
   CREATE ORDER
========================= */
router.post("/create", async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const newOrder = new Order({
      userId,
      items,
      totalAmount
    });

    await newOrder.save();

    res.json({ message: "Order placed successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error creating order" });
  }
});

/* =========================
   GET USER ORDERS
========================= */
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = router;