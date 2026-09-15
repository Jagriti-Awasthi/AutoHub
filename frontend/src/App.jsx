import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [cartMessage, setCartMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderId, setOrderId] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("autohubLoggedIn") === "true"
);
const [loginMessage, setLoginMessage] = useState("");
const [showAdmin, setShowAdmin] = useState(false);
const [showAddProduct, setShowAddProduct] = useState(false);
const [showInventory, setShowInventory] = useState(false);
const [showOrders, setShowOrders] = useState(false);
const [showCustomers, setShowCustomers] = useState(false);
const [showSalesReport, setShowSalesReport] = useState(false);
const [showNewArrivals, setShowNewArrivals] = useState(false);
const [showPromotions, setShowPromotions] = useState(false);
const [showUpdateStatus, setShowUpdateStatus] = useState(false);
const [orders, setOrders] = useState([]);
const [customers, setCustomers] = useState([]);
function updateOrderStatus(index, newStatus) {
  const updatedOrders = [...orders];
  updatedOrders[index].status = newStatus;
  setOrders(updatedOrders);
  setShowUpdateStatus(false);
}
  const [products, setProducts] = useState([
    {
      name: "Premium Brake Pads",
      category: "Brakes",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f",
      alt: "Brake Pads",
    },
    {
      name: "Engine Air Filter",
      category: "Engine",
      price: "₹899",
      image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e",
      alt: "Engine Air Filter",
    },
    {
      name: "Car Battery",
      category: "Electrical",
      price: "₹5,499",
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5",
      alt: "Car Battery",
    },
    {
      name: "LED Headlights",
      category: "Lighting",
      price: "₹2,499",
      image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f",
      alt: "LED Headlights",
    },
  ]);
useEffect(() => {
  fetch("http://localhost:5000/api/orders")
    .then((response) => response.json())
    .then((data) => {
      setOrders(data);
    })
    .catch((error) => {
      console.log("Failed to load orders:", error);
    });
}, []);
useEffect(() => {
  fetch("http://localhost:5000/api/customers")
    .then((response) => response.json())
    .then((data) => {
      setCustomers(data);
    })
    .catch((error) => {
      console.log("Failed to load customers:", error);
    });
}, []);
  function addToCart(name, price) {
    setCartMessage("Added to cart!");

    setTimeout(() => {
      setCartMessage("");
    }, 2000);

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === name);
      if (existingItem) {
        return prevCart.map((item) =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { name, price, quantity: 1 }];
    });
  }
useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then((response) => response.json())
    .then((data) => {
      const formattedProducts = data.map((product) => ({
        ...product,
        price: `₹${product.price}`,
        image:
          product.image ||
          (product.name === "Premium Brake Pads"
            ? "https://www.bing.com/th/id/OIP.meDpQ5VdV-2jJSVKzyQBygHaEJ?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2"
            : product.name === "Engine Air Filter"
            ? "https://tse3.mm.bing.net/th/id/OIP.MwMCwbqDhHRJ_ABFJ-abwAHaE6?r=0&pid=ImgDet&w=199&h=132&c=7&dpr=1.5&o=7&rm=3"
            : product.name === "Car Battery"
            ? "https://th.bing.com/th/id/OIP.EzGPu3vUTXeP00NfLCbY9wHaHa?w=162&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
             : product.name === "LED Headlights"
? "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80"
: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3"),
      }));

      setProducts(formattedProducts);
    })
    .catch((error) => {
      console.log("Failed to load products:", error);
    });
}, []);

  function increaseQuantity(index) {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(index) {
    setCart((prevCart) => {
      const item = prevCart[index];
      if (!item) return prevCart;
      if (item.quantity > 1) {
        return prevCart.map((it, i) =>
          i === index ? { ...it, quantity: it.quantity - 1 } : it
        );
      }
      return prevCart.filter((_, i) => i !== index);
    });
  }

  function removeItem(index) {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "All Categories" ||
      product.category.toLowerCase() ===
        categoryFilter.replace(" Parts", "").toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          AUTO<span>HUB</span>
        </div>

        {cartMessage && (
          <div className="cart-toast">
            <span>✓</span>
            <div>
              <strong>Added to cart!</strong>
              <p>Item has been added successfully.</p>
            </div>
          </div>
        )}

        <div className="nav-links">
          <button>Home</button>
          <button>Parts</button>
          <button>Find Parts</button>
          <button>About</button>
        </div>

        <div className="nav-right">
          <button className="cart" onClick={() => setShowCart((v) => !v)}>
            🛒 Cart <span>{cartCount}</span>
          </button>
          <button
  className="admin-btn"
  onClick={() => setShowAdmin(true)}
>
  ⚙️ Admin
</button>
<button
  className="login"
  onClick={() => {
    if (isLoggedIn) {
      localStorage.removeItem("autohubLoggedIn");
      setIsLoggedIn(false);
    } else {
      setShowLogin(true);
      setIsSignup(false);
    }
  }}
>
  {isLoggedIn ? "Logout" : "Login"}
</button>
        </div>
      </nav>
{/* ADMIN DASHBOARD */}
{showAdmin && (
  <section className="admin-dashboard">
    <div className="admin-container">

      <div className="admin-header">
        <div>
          <p>ADMIN PANEL</p>
          <h2>AutoHub Dashboard</h2>
        </div>

        <button
          className="admin-close-btn"
          onClick={() => setShowAdmin(false)}
        >
          ✕ Close
        </button>
      </div>
<div className="admin-stats">
  <div className="admin-stat-card">
    <span>📦</span>
    <h3>{products.length}</h3>
    <p>Total Products</p>
  </div>

  <div className="admin-stat-card">
    <span>🛒</span>
    <h3>{orders.length}</h3>
    <p>Total Orders</p>
  </div>

  <div className="admin-stat-card">
    <span>👥</span>
    <h3>{customers.length}</h3>
    <p>Customers</p>
  </div>

  <div className="admin-stat-card">
    <span>💰</span>
    <h3>
      ₹
      {orders
        .filter((order) => order.status !== "Cancelled")
        .reduce(
          (total, order) => total + Number(order.amount || 0),
          0
        )}
    </h3>
    <p>Total Sales</p>
  </div>
</div>
      <div className="admin-sections">

        <div className="admin-card">
          <h3>📦 Product & Inventory Management</h3>
          <p>Manage products, prices and stock availability.</p>

          <button onClick={() => setShowAddProduct(true)}>
            Add Product
          </button>

          <button onClick={() => setShowInventory(true)}>
            Manage Inventory
          </button>

        </div>

        <div className="admin-card">
          <h3>🛒 Order Processing</h3>
          <p>View and manage customer orders and delivery status.</p>

          <button onClick={() => setShowOrders(true)}>
  View Orders
</button>
          <button onClick={() => setShowUpdateStatus(true)}>
  Update Order Status
</button>
        </div>

        <div className="admin-card">
          <h3>👥 Customer Service</h3>
          <p>View customer information and assist with orders.</p>

          <button onClick={() => setShowCustomers(true)}>
  View Customers
</button>
        </div>

        <div className="admin-card">
          <h3>📊 Sales Reporting</h3>
          <p>Monitor sales performance and popular products.</p>

          <button onClick={() => setShowSalesReport(true)}>
  View Sales Report
</button>
        </div>

        <div className="admin-card">
          <h3>🆕 New Arrivals</h3>
          <p>Highlight newly added automotive parts.</p>

          <button onClick={() => setShowNewArrivals(true)}>
  Manage New Arrivals
</button>
        </div>

        <div className="admin-card">
          <h3>🎁 Promotions</h3>
          <p>Create offers and promotions to encourage repeat purchases.</p>

          <button onClick={() => setShowPromotions(true)}>
  Manage Promotions
</button>
        </div>

      </div>

    </div>
  </section>
)}
{/* ADD PRODUCT FORM */}
{showAddProduct && (
  <div className="admin-form-overlay">
    <div className="admin-form">

      <button
        className="admin-form-close"
        onClick={() => setShowAddProduct(false)}
      >
        ✕
      </button>

      <h2>Add New Product</h2>
      <p>Add a new automotive part to AutoHub.</p>

      <input
        type="text"
        placeholder="Product Name"
      />

      <input
        type="text"
        placeholder="Category"
      />

      <input
        type="number"
        placeholder="Price"
      />

      <input
        type="number"
        placeholder="Stock Quantity"
      />

      <input
        type="text"
        placeholder="Product Image URL"
      />

      <button
        className="admin-save-btn"
        onClick={async () => {
          const name = document.querySelector(
            '.admin-form input[placeholder="Product Name"]'
          ).value;

          const category = document.querySelector(
            '.admin-form input[placeholder="Category"]'
          ).value;

          const price = document.querySelector(
            '.admin-form input[placeholder="Price"]'
          ).value;

          const stock = document.querySelector(
            '.admin-form input[placeholder="Stock Quantity"]'
          ).value;

          const image = document.querySelector(
            '.admin-form input[placeholder="Product Image URL"]'
          ).value;

          if (!name || !category || !price || !stock) {
            alert("Please fill all product details.");
            return;
          }

          try {
            const response = await fetch("http://localhost:5000/api/products", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
             body: JSON.stringify({
  id: Date.now(),
  name: name,
  category: category,
  price: Number(price),
  stock: Number(stock),
  image: image,
  alt: name
})
            });

            if (!response.ok) {
              throw new Error("Failed to add product");
            }

            const savedProduct = await response.json();

            setProducts((prevProducts) => [
              ...prevProducts,
              {
                ...savedProduct,
                price: "₹" + Number(savedProduct.price).toLocaleString(),
                image:
                  image ||
                  "https://images.unsplash.com/photo-1486006920555-c77dcf18193c",
                alt: savedProduct.name
              }
            ]);

            alert("Product added successfully!");
            setShowAddProduct(false);
          } catch (error) {
            alert("Failed to add product. Please try again.");
            console.log(error);
          }
        }}
      >
        Add Product
      </button>

    </div>
  </div>
)}
{/* INVENTORY MANAGEMENT */}
{showInventory && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowInventory(false)}
      >
        ✕
      </button>

      <h2>Inventory Management</h2>
      <p>Update product stock and manage inventory.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Product</span>
          <span>Category</span>
          <span>Stock</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        {products.map((product) => (
          <div
            className="inventory-row"
            key={product._id || product.id}
          >

            <span>{product.name}</span>

            <span>{product.category}</span>

            <input
              type="number"
              min="0"
              value={product.stock || 0}
              onChange={(e) => {
                const newStock = Number(e.target.value);

                setProducts((prevProducts) =>
                  prevProducts.map((item) =>
                    (item._id || item.id) ===
                    (product._id || product.id)
                      ? { ...item, stock: newStock }
                      : item
                  )
                );
              }}
              style={{
                width: "70px",
                padding: "6px",
                border: "1px solid #ccc",
                borderRadius: "5px"
              }}
            />

            <span
              className={
                Number(product.stock) > 5
                  ? "stock-available"
                  : "stock-low"
              }
            >
              {Number(product.stock) > 5
                ? "Available"
                : "Low Stock"}
            </span>

            <div style={{ display: "flex", gap: "8px" }}>

  <button
    className="admin-save-btn"
    onClick={async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/products/${product._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              stock: Number(product.stock)
            })
          }
        );

        if (!response.ok) {
          throw new Error("Update failed");
        }

        alert("Stock updated successfully!");
      } catch (error) {
        console.log(error);
        alert("Failed to update stock");
      }
    }}
  >
    Update
  </button>

  <button
    className="admin-save-btn"
    style={{ background: "#333" }}
    onClick={async () => {
      if (!window.confirm("Are you sure you want to delete this product?")) {
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/products/${product._id}`,
          {
            method: "DELETE"
          }
        );

        if (!response.ok) {
          throw new Error("Delete failed");
        }

        setProducts((prevProducts) =>
          prevProducts.filter(
            (item) => item._id !== product._id
          )
        );

        alert("Product deleted successfully!");
      } catch (error) {
        console.log(error);
        alert("Failed to delete product");
      }
    }}
  >
    Delete
  </button>

</div>

          </div>
        ))}

      </div>

    </div>
  </div>
)}
{/* ORDER PROCESSING */}
{showOrders && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowOrders(false)}
      >
        ✕
      </button>

      <h2>Order Processing</h2>
      <p>View customer orders and manage delivery status.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Amount</span>
          <span>Status</span>
        </div>

        {orders.length === 0 ? (
  <div className="inventory-row">
    <span>No orders found</span>
    <span>-</span>
    <span>-</span>
    <span>-</span>
  </div>
) : (
  orders.map((order) => (
    <div className="inventory-row" key={order._id}>
      <span>{order.orderId}</span>
      <span>{order.customer}</span>
      <span>₹{order.amount}</span>
      <span
        className={
          order.status === "Cancelled"
            ? "stock-low"
            : "stock-available"
        }
      >
        {order.status}
      </span>
    </div>
  ))
)}
      </div>

    </div>
  </div>
)}
{/* UPDATE ORDER STATUS */}
{showUpdateStatus && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowUpdateStatus(false)}
      >
        ✕
      </button>

      <h2>🚚 Update Order Status</h2>
      <p>Update the delivery status of customer orders.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Current Status</span>
          <span>Update</span>
        </div>

        {orders.map((order) => (
          <div className="inventory-row" key={order._id}>

            <span>{order.orderId}</span>

            <span>{order.customer}</span>

            <span
              className={
                order.status === "Pending"
                  ? "stock-low"
                  : "stock-available"
              }
            >
              {order.status}
            </span>

            <select
              value={order.status}
              onChange={(e) => {
                const newStatus = e.target.value;

                setOrders((prevOrders) =>
                  prevOrders.map((item) =>
                    item._id === order._id
                      ? { ...item, status: newStatus }
                      : item
                  )
                );
              }}
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>

          </div>
        ))}

      </div>

      <button
        className="admin-save-btn"
        onClick={async () => {
          try {
            for (const order of orders) {
              await fetch(
                `http://localhost:5000/api/orders/${order._id}`,
                {
                  method: "PUT",
                  headers: {
                    "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                    status: order.status
                  })
                }
              );
            }

            setShowUpdateStatus(false);

          } catch (error) {
            console.log(error);
            alert("Failed to update order status");
          }
        }}
      >
        Save Changes
      </button>

    </div>
  </div>
)}
{/* CUSTOMER SERVICE */}
{showCustomers && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowCustomers(false)}
      >
        ✕
      </button>

      <h2>Customer Service</h2>
      <p>View customer information and assist with orders.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Customer</span>
          <span>Email</span>
          <span>Orders</span>
          <span>Status</span>
        </div>

       {customers.map((customer) => (
  <div className="inventory-row" key={customer._id}>
    <span>{customer.name}</span>
    <span>{customer.email}</span>
    <span>{customer.orders}</span>
    <span className="stock-available">
      {customer.status}
    </span>
  </div>
))}

      </div>

    </div>
  </div>
)}
{/* NEW ARRIVALS */}
{showNewArrivals && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowNewArrivals(false)}
      >
        ✕
      </button>

      <h2>🆕 New Arrivals</h2>
      <p>Manage newly added automotive parts.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Status</span>
        </div>

        <div className="inventory-row">
          <span>Premium Brake Pads</span>
          <span>Brakes</span>
          <span>₹1,499</span>
          <span className="stock-available">New</span>
        </div>

        <div className="inventory-row">
          <span>Engine Air Filter</span>
          <span>Engine</span>
          <span>₹899</span>
          <span className="stock-available">New</span>
        </div>

        <div className="inventory-row">
          <span>LED Headlights</span>
          <span>Lighting</span>
          <span>₹2,499</span>
          <span className="stock-available">New</span>
        </div>

      </div>

      <button
        className="admin-save-btn"
        onClick={() => setShowNewArrivals(false)}
      >
        Done
      </button>

    </div>
  </div>
)}
{/* PROMOTIONS */}
{showPromotions && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowPromotions(false)}
      >
        ✕
      </button>

      <h2>🎁 Promotions</h2>
      <p>Manage offers and promotional campaigns.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Offer</span>
          <span>Discount</span>
          <span>Valid For</span>
          <span>Status</span>
        </div>

        <div className="inventory-row">
          <span>Welcome Offer</span>
          <span>10% OFF</span>
          <span>New Customers</span>
          <span className="stock-available">Active</span>
        </div>

        <div className="inventory-row">
          <span>Brake Week</span>
          <span>15% OFF</span>
          <span>Brake Parts</span>
          <span className="stock-available">Active</span>
        </div>

        <div className="inventory-row">
          <span>Festive Sale</span>
          <span>20% OFF</span>
          <span>All Parts</span>
          <span className="stock-low">Upcoming</span>
        </div>

      </div>

      <button
        className="admin-save-btn"
        onClick={() => setShowPromotions(false)}
      >
        Done
      </button>

    </div>
  </div>
)}
{/* SALES REPORT */}
{showSalesReport && (
  <div className="admin-form-overlay">
    <div className="inventory-box">

      <button
        className="admin-form-close"
        onClick={() => setShowSalesReport(false)}
      >
        ✕
      </button>

      <h2>Sales Report</h2>
      <p>Monitor AutoHub sales performance.</p>

      <div className="inventory-table">

        <div className="inventory-row inventory-heading">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Amount</span>
          <span>Status</span>
        </div>

        {orders.map((order) => (
          <div className="inventory-row" key={order._id}>
            <span>{order.orderId}</span>
            <span>{order.customer}</span>
            <span>₹{order.amount}</span>
            <span
              className={
                order.status === "Cancelled"
                  ? "stock-low"
                  : "stock-available"
              }
            >
              {order.status}
            </span>
          </div>
        ))}

      </div>

      <div className="sales-total">
        <strong>Total Revenue</strong>
        <strong>
          ₹
          {orders
            .filter((order) => order.status !== "Cancelled")
            .reduce(
              (total, order) => total + Number(order.amount || 0),
              0
            )}
        </strong>
      </div>

    </div>
  </div>
)}
      {/* CART BOX */}
      {showCart && (
        <div className="cart-box">
          <h2>🛒 Your Cart</h2>

          <div>
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item, index) => (
                <div className="cart-item" key={`${item.name}-${index}`}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      ₹{item.price.toLocaleString()} × {item.quantity}
                    </p>
                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(index)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(index)}>+</button>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="cart-total">Total: ₹{cartTotal.toLocaleString()}</div>

          <button
            className="checkout-btn"
            onClick={() => setShowCheckout(true)}
          >
            Proceed to Checkout
          </button>
        </div>
      )}

      {/* CHECKOUT */}
      {showCheckout && (
        <section className="checkout-section">
          <div className="checkout-container">
            <h2>Checkout</h2>
            <p className="checkout-subtitle">
              Complete your details to place your order.
            </p>

            <div className="checkout-content">
              <div className="customer-details">
                <h3>Customer Details</h3>
                <input type="text" placeholder="Full Name" />
                <input type="tel" placeholder="Phone Number" />
                <input type="email" placeholder="Email Address" />
                <textarea placeholder="Delivery Address" rows="4"></textarea>
                <input type="text" placeholder="City" />
                <input type="text" placeholder="PIN Code" />
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>

                <div className="payment-methods">
                  <h3>Payment Method</h3>

                  <label
                    className={`payment-option ${
                      paymentMethod === "COD" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>💵</span>
                    <div>
                      <strong>Cash on Delivery</strong>
                      <small>Pay when your order arrives</small>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === "UPI" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="UPI"
                      checked={paymentMethod === "UPI"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>📱</span>
                    <div>
                      <strong>UPI</strong>
                      <small>Google Pay, PhonePe, Paytm etc.</small>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === "Card" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="Card"
                      checked={paymentMethod === "Card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>💳</span>
                    <div>
                      <strong>Credit / Debit Card</strong>
                      <small>Secure card payment</small>
                    </div>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === "Net Banking" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="Net Banking"
                      checked={paymentMethod === "Net Banking"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>🏦</span>
                    <div>
                      <strong>Net Banking</strong>
                      <small>Pay using your bank account</small>
                    </div>
                  </label>
                </div>

                {paymentMethod === "UPI" && (
                  <div className="payment-details">
                    <h4>UPI Payment</h4>
                    <input type="text" placeholder="Enter UPI ID (e.g. name@upi)" />
                  </div>
                )}

                {paymentMethod === "Card" && (
                  <div className="payment-details">
                    <h4>Card Details</h4>

                    <input type="text" placeholder="Card Number" maxLength="16" />

                    <div className="card-row">
                      <input type="text" placeholder="MM/YY" maxLength="5" />
                      <input type="password" placeholder="CVV" maxLength="3" />
                    </div>
                  </div>
                )}

                {paymentMethod === "Net Banking" && (
                  <div className="payment-details">
                    <h4>Select Your Bank</h4>

                    <select>
                      <option>Select Bank</option>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Punjab National Bank</option>
                    </select>
                  </div>
                )}

                {paymentMethod === "COD" && (
                  <div className="cod-message">
                    ✓ You will pay when your order is delivered.
                  </div>
                )}

                {cart.map((item, index) => (
                  <div className="summary-item" key={`${item.name}-${index}`}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>₹{(item.price * item.quantity).toLocaleString()}</strong>
                  </div>
                ))}

                <div className="summary-total">
                  <span>Total</span>
                  <strong>₹{cartTotal.toLocaleString()}</strong>
                </div>

                <button
  className="place-order-btn"
  onClick={async () => {
    if (!paymentMethod) {
  alert("Please select a payment method.");
  return;
}
    const newOrderId =
      "AH" + Math.floor(100000 + Math.random() * 900000);

    const totalAmount = cart.reduce(
      (total, item) =>
        total +
        Number(String(item.price).replace("₹", "")) *
          item.quantity,
      0
    );

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
  orderId: newOrderId,
  customer:
    JSON.parse(localStorage.getItem("autohubUser"))?.fullName ||
    "Customer",
  amount: totalAmount,
  status: "Pending",
  phone: document.querySelector('input[placeholder="Phone Number"]')?.value || "",
  email: document.querySelector('input[placeholder="Email Address"]')?.value || "",
  address: document.querySelector('textarea[placeholder="Delivery Address"]')?.value || "",
  city: document.querySelector('input[placeholder="City"]')?.value || "",
  pinCode: document.querySelector('input[placeholder="PIN Code"]')?.value || "",
  paymentMethod: paymentMethod
})
        }
      );

      if (!response.ok) {
        throw new Error("Order could not be saved");
      }
const loggedInUser = JSON.parse(
  localStorage.getItem("autohubUser")
);

if (loggedInUser?.email) {
  await fetch("http://localhost:5000/api/customers", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: loggedInUser.email,
      incrementOrders: true
    })
  });
}
      setOrderId(newOrderId);
      setOrderPlaced(true);
      fetch("http://localhost:5000/api/customers")
  .then((response) => response.json())
  .then((data) => {
    setCustomers(data);
  })
  .catch((error) => {
    console.log("Failed to refresh customers:", error);
  });

      setCart([]);
      setShowCheckout(false);
      setShowCart(false);

    } catch (error) {
      console.log(error);
      alert("Order could not be placed. Please try again.");
    }
  }}
>
  Place Order
</button>

                <button
                  className="back-cart-btn"
                  onClick={() => setShowCheckout(false)}
                >
                  ← Back to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {orderPlaced && (
        <div className="order-success">
          <div className="success-icon">✓</div>

          <h2>Order Placed Successfully!</h2>

          <p>Thank you for shopping with AutoHub.</p>

          <div className="order-info">
            <p>
              <strong>Order ID:</strong> {orderId}
            </p>

            <p>
              <strong>Payment:</strong> {paymentMethod}
            </p>

            <p>
              <strong>Status:</strong> Confirmed ✓
            </p>
          </div>

          <button onClick={() => setOrderPlaced(false)}>Continue Shopping</button>
        </div>
      )}

      {/* LOGIN / SIGNUP MODAL */}
      {showLogin && (
        <div className="login-overlay">
          <div className="login-modal">
            <button className="close-login" onClick={() => setShowLogin(false)}>
              ×
            </button>

            <div className="login-header">
              <div className="login-logo">
                AUTO<span>HUB</span>
              </div>

              <h2>{isSignup ? "Create Account" : "Welcome Back!"}</h2>

              <p>
                {isSignup
                  ? "Create your AutoHub account"
                  : "Login to continue shopping"}
              </p>
            </div>

            {isSignup && (
  <input
    type="text"
    placeholder="Full Name"
    id="fullName"
  />
)}


            <input
  type="email"
  placeholder="Email Address"
  id="email"
/>

<input
  type="password"
  placeholder="Password"
  id="password"
/>
{isSignup && (
  <input
    type="password"
    placeholder="Confirm Password"
    id="confirmPassword"
  />
)}
   <button
  className="login-submit-btn"
  onClick={async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      setLoginMessage("Please enter email and password.");
      return;
    }

    if (isSignup) {
      const fullName = document.getElementById("fullName").value;
      const confirmPassword =
        document.getElementById("confirmPassword").value;

      if (!fullName || !confirmPassword) {
        setLoginMessage("Please fill all fields.");
        return;
      }

      if (password !== confirmPassword) {
        setLoginMessage("Passwords do not match.");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/customers",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: fullName,
              email: email,
              orders: 0,
              status: "Active"
            })
          }
        );

        if (!response.ok) {
          throw new Error("Customer could not be saved");
        }

        localStorage.setItem(
          "autohubUser",
          JSON.stringify({
            fullName,
            email,
            password
          })
        );

        localStorage.setItem("autohubLoggedIn", "true");

        setIsLoggedIn(true);
        setLoginMessage("Account created successfully! 🎉");

      } catch (error) {
        console.log(error);
        setLoginMessage("Account could not be created.");
        return;
      }

    } else {
      const savedUser = JSON.parse(
        localStorage.getItem("autohubUser")
      );

      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {
        localStorage.setItem("autohubLoggedIn", "true");
        setIsLoggedIn(true);
        setLoginMessage("Login successful! Welcome to AutoHub.");
      } else {
        setLoginMessage("Invalid email or password.");
        return;
      }
    }

    setTimeout(() => {
      setShowLogin(false);
      setLoginMessage("");
    }, 1500);
  }}
>
  {isSignup ? "Create Account" : "Login"}
</button>
            <div className="login-switch">
              {isSignup ? "Already have an account?" : "Don't have an account?"}

              <button onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? " Login" : " Sign Up"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="welcome">INDIA'S AUTOMOTIVE PARTS STORE</p>
          <h1>
            Everything Your
            <span> Car Needs.</span>
          </h1>
          <p className="description">
            Find genuine automotive parts, accessories and essentials for your
            vehicle — all in one place.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn">Shop Parts →</button>
            <button className="secondary-btn">Find My Car</button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <div className="section-heading">
          <p>SHOP BY CATEGORY</p>
          <h2>Find What Your Car Needs</h2>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-icon">🔧</div>
            <h3>Engine Parts</h3>
            <p>Filters, belts & more</p>
          </div>
          <div className="category-card">
            <div className="category-icon">🛞</div>
            <h3>Brakes</h3>
            <p>Brake pads & discs</p>
          </div>
          <div className="category-card">
            <div className="category-icon">🔋</div>
            <h3>Electrical</h3>
            <p>Batteries & electronics</p>
          </div>
          <div className="category-card">
            <div className="category-icon">💡</div>
            <h3>Lighting</h3>
            <p>Headlights & LEDs</p>
          </div>
        </div>
      </section>

      {/* WHY AUTO HUB */}
      <section className="why">
        <div>
          <span>✓</span>
          <h3>Genuine Parts</h3>
          <p>Quality products from trusted brands.</p>
        </div>
        <div>
          <span>⚡</span>
          <h3>Fast Delivery</h3>
          <p>Get your parts delivered quickly.</p>
        </div>
        <div>
          <span>🛠</span>
          <h3>Expert Support</h3>
          <p>Help choosing the right part.</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products">
        <div className="section-heading">
          <p>OUR PRODUCTS</p>
          <h2>Popular Automotive Parts</h2>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search automotive parts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option>All Categories</option>
              <option>Engine Parts</option>
              <option>Brakes</option>
              <option>Electrical</option>
              <option>Lighting</option>
            </select>
          </div>

          {selectedProduct && (
            <section className="product-details-section">
              <div className="product-details-container">
                <button
                  className="back-products-btn"
                  onClick={() => setSelectedProduct(null)}
                >
                  ← Back to Products
                </button>

                <div className="product-details-content">
                  <div className="product-details-image">
                    <img src={selectedProduct.image} alt={selectedProduct.alt} />
                  </div>

                  <div className="product-details-info">
                    <p className="product-category">{selectedProduct.category}</p>

                    <h1>{selectedProduct.name}</h1>

                    <div className="product-details-price">
                      {selectedProduct.price}
                    </div>

                    <p className="product-description">
                      High-quality {selectedProduct.name.toLowerCase()} designed
                      for reliable performance and long-lasting use. Perfect for
                      your vehicle and made with quality materials.
                    </p>

                    <div className="product-features">
                      <div>✓ Genuine Quality</div>
                      <div>✓ Reliable Performance</div>
                      <div>✓ Fast Delivery</div>
                      <div>✓ Easy Installation</div>
                    </div>

                    <button
                      className="details-add-cart-btn"
                      onClick={() =>
                        addToCart(
                          selectedProduct.name,
                          parseInt(selectedProduct.price.replace(/[₹,]/g, ""))
                        )
                      }
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div className="product-card" key={`${product.name}-${index}`}>
              <div className="product-image">
                <img src={product.image} alt={product.alt} />
              </div>
              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <strong>{product.price}</strong>
              <button
                onClick={() =>
                  addToCart(product.name, parseInt(product.price.replace(/[₹,]/g, "")))
                }
              >
                Add to Cart
              </button>

              <button
                className="view-details-btn"
                onClick={() => setSelectedProduct(product)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;