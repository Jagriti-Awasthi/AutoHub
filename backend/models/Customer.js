const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: String,
  email: String,
  orders: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: "Active"
  }
});

module.exports = mongoose.model("Customer", customerSchema);