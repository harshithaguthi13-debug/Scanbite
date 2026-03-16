const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  category: String   // 👈 NEW FIELD
});

module.exports = mongoose.model("Food", foodSchema);