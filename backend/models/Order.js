const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  orderId: String,
  items: [{ name: String, price: Number, quantity: Number }],
  customer: String,
  amount: Number,
  phone: String,
email: String,
address: String,
city: String,
pinCode: String,
paymentMethod: String,
  status: {
    type: String,
    default: "Pending"
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
