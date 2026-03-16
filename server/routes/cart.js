const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

/* =========================
   SAVE OR UPDATE CART
========================= */
router.post("/save", async (req, res) => {
  try {
    const { userId, items } = req.body;

    let cart = await Cart.findOne({ userId });

    if (cart) {
      cart.items = items;
    } else {
      cart = new Cart({ userId, items });
    }

    await cart.save();

    res.json({ message: "Cart saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving cart" });
  }
});

/* =========================
   GET USER CART
========================= */
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart" });
  }
});

module.exports = router;