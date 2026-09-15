
require("dotenv").config();
const Order = require("./models/Order");
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const Product = require("./models/Product");
const app = express();
const Customer = require("./models/Customer");
app.use(cors());
app.use(express.json());

// Sample products
const products = [
  {
    id: 1,
    name: "Premium Brake Pads",
    category: "Brakes",
    price: 1499,
    stock: 25
  },
  {
    id: 2,
    name: "Engine Air Filter",
    category: "Engine",
    price: 899,
    stock: 18
  },
  {
    id: 3,
    name: "Car Battery",
    category: "Electrical",
    price: 5499,
    stock: 8
  },
  {
    id: 4,
    name: "LED Headlights",
    category: "Lighting",
    price: 2499,
    stock: 15
  }
];

// Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});
// UPDATE PRODUCT STOCK
app.put("/api/products/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { stock: req.body.stock },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Failed to update stock" });
  }
});
// GET ORDERS
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// ADD ORDER
app.post("/api/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Failed to create order" });
  }
});

// UPDATE ORDER STATUS
app.put("/api/orders/:id", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Failed to update order" });
  }
});

// DELETE PRODUCT
app.delete("/api/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});
// Add a new product
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);

    const savedProduct = await newProduct.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: "Failed to add product" });
  }
});
// GET ORDERS
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// ADD ORDER
app.post("/api/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Failed to create order" });
  }
});

// UPDATE ORDER STATUS
app.put("/api/orders/:id", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status" });
  }
});
// GET CUSTOMERS
app.get("/api/customers", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch customers" });
  }
});

// ADD CUSTOMER
app.post("/api/customers", async (req, res) => {
  try {
    const customer = new Customer(req.body);
    const savedCustomer = await customer.save();
    res.status(201).json(savedCustomer);
  } catch (error) {
    res.status(500).json({ message: "Failed to add customer" });
  }
});
app.put("/api/customers", async (req, res) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      { email: req.body.email },
      { $inc: { orders: 1 } },
      { new: true }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update customer orders"
    });
  }
});
const PORT = 5000;
console.log("MONGO_URI loaded:", !!process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected successfully");
    const existingProducts = await Product.countDocuments();

if (existingProducts === 0) {
  await Product.insertMany([
    {
      id: 1,
      name: "Premium Brake Pads",
      category: "Brakes",
      price: 1499,
      stock: 25
    },
    {
      id: 2,
      name: "Engine Air Filter",
      category: "Engine",
      price: 899,
      stock: 18
    },
    {
      id: 3,
      name: "Car Battery",
      category: "Electrical",
      price: 5499,
      stock: 8
    },
    {
      id: 4,
      name: "LED Headlights",
      category: "Lighting",
      price: 2499,
      stock: 15
    }
  ]);

  console.log("Products added to MongoDB");
}
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});