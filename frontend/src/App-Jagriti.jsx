import React from "react";
import "./App.css";

function App() {
  const [cart, setCart] = React.useState([]);
  const [showCheckout, setShowCheckout] = React.useState(false);
  const [showCart, setShowCart] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("All Categories");
const [cartMessage, setCartMessage] = React.useState("");
  const products = [
    {
      name: "Premium Brake Pads",
      category: "Brakes",
      price: "₹1,499",
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f",
      alt: "Brake Pads"
    },
    {
      name: "Engine Air Filter",
      category: "Engine",
      price: "₹899",
      image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e",
      alt: "Engine Air Filter"
    },
    {
      name: "Car Battery",
      category: "Electrical",
      price: "₹5,499",
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5",
      alt: "Car Battery"
    },
    {
      name: "LED Headlights",
      category: "Lighting",
      price: "₹2,499",
      image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f",
      alt: "LED Headlights"
    }
  ];

  function addToCart(name, price) {

  setCart((prevCart) => {
    const existingItem = prevCart.find(
      (item) => item.name === name
    );

    if (existingItem) {
      return prevCart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevCart, { name, price, quantity: 1 }];
  });

  setCartMessage("Added to cart!");

  setTimeout(() => {
    setCartMessage("");
  }, 2000);
}

  function increaseQuantity(index) {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(index) {
    setCart((prevCart) => {
      const item = prevCart[index];

      if (item.quantity > 1) {
        return prevCart.map((it, i) =>
          i === index
            ? { ...it, quantity: it.quantity - 1 }
            : it
        );
      }

      return prevCart.filter((_, i) => i !== index);
    });
  }

  function removeItem(index) {
    setCart((prevCart) =>
      prevCart.filter((_, i) => i !== index)
    );
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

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
      <nav className="navbar">
        <div className="logo">
          AUTO<span>HUB</span>
        </div>

        <div className="nav-links">
          <button>Home</button>
          <button>Parts</button>
          <button>Find Parts</button>
          <button>About</button>
        </div>

        <div className="nav-right">
          <button
            className="cart"
            onClick={() => setShowCart((v) => !v)}
          >
            🛒 Cart <span>{cartCount}</span>
          </button>

          <button className="login">Login</button>
        </div>
      </nav>
{cartMessage && (
  <div className="cart-toast">
    <span>✓</span>
    <div>
      <strong>Added to cart!</strong>
      <p>Item has been added successfully.</p>
    </div>
  </div>
)}
      {showCart && (
        <div className="cart-box">
          <h2>🛒 Your Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={item.name}>
                <div>
                  <strong>{item.name}</strong>

                  <p>
                    ₹{item.price.toLocaleString()} × {item.quantity}
                  </p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(index)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(index)}>
                      +
                    </button>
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

          <div className="cart-total">
            Total: ₹{cartTotal.toLocaleString()}
          </div>

          <button
            className="checkout-btn"
            onClick={() => setShowCheckout(true)}
          >
            Proceed to Checkout
          </button>
        </div>
      )}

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

                <textarea
                  placeholder="Delivery Address"
                  rows="4"
                ></textarea>

                <input type="text" placeholder="City" />
                <input type="text" placeholder="PIN Code" />
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>

                {cart.map((item, index) => (
                  <div className="summary-item" key={index}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </strong>
                  </div>
                ))}

                <div className="summary-total">
                  <span>Total</span>
                  <strong>₹{cartTotal.toLocaleString()}</strong>
                </div>

                <button className="place-order-btn">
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

      <section className="hero">
        <div className="hero-content">
          <p className="welcome">
            INDIA'S AUTOMOTIVE PARTS STORE
          </p>

          <h1>
            Everything Your
            <span> Car Needs.</span>
          </h1>

          <p className="description">
            Find genuine automotive parts, accessories and essentials
            for your vehicle — all in one place.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Shop Parts →
            </button>

            <button className="secondary-btn">
              Find My Car
            </button>
          </div>
        </div>
      </section>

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
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div className="product-card" key={index}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.alt}
                />
              </div>

              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <strong>{product.price}</strong>

              <button
                onClick={() =>
                  addToCart(
                    product.name,
                    parseInt(
                      product.price.replace(/[₹,]/g, "")
                    )
                  )
                }
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;