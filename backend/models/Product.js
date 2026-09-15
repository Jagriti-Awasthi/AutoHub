const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: Number,
  name: String,
  category: String,
  price: Number,
  stock: Number,
  image: String,
  alt: String
});

module.exports = mongoose.model("Product", productSchema);