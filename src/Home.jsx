// Home.jsx
import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";
import { AuthContext } from "./AuthContext";

const foods = [
  {
    id: 1,
    name: "Smoky Beef Burger",
    desc: "Double smash patty, aged cheddar, caramelised onions",
    price: 990,
    tag: "Best Seller",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Creamy Alfredo Pasta",
    desc: "House-made fettuccine, parmesan cream, fresh herbs",
    price: 1250,
    tag: "Chef's Pick",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Grilled Chicken Platter",
    desc: "Herb-marinated breast, garlic butter, seasonal slaw",
    price: 1490,
    tag: "Protein",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Veggie Supreme Pizza",
    desc: "Stone-baked base, truffle oil, roasted bell peppers",
    price: 1150,
    tag: "Veggie",
    img: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Korean BBQ Wings",
    desc: "Crispy wings, gochujang glaze, sesame, spring onion",
    price: 850,
    tag: "Spicy",
    img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Truffle Mushroom Risotto",
    desc: "Arborio rice, wild mushrooms, truffle oil, parmesan",
    price: 1390,
    tag: "Gourmet",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&auto=format&fit=crop",
  },
];

const categories = [
  { emoji: "🍽️", label: "All Items" },
  { emoji: "🍔", label: "Burgers" },
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍝", label: "Pasta" },
  { emoji: "🍗", label: "Chicken" },
  { emoji: "🥗", label: "Veggie" },
];

const Home = () => {
  const { addToCart, cart, updateQuantity, totalPrice } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [activeCategory, setActiveCategory] = useState("All Items");

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <div className="home-page">
      {/* Hero Bar */}
      <div className="menu-hero">
        <div className="menu-hero-inner">
          <div className="hero-text">
            <div className="hero-eyebrow">Today's Menu</div>
            <h1 className="hero-title">
              Chef's <em>Special</em> Picks
            </h1>
            <p className="hero-sub">
              Fresh ingredients · Made to order · Delivered in 25 min
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat-block">
              <div className="stat-n">25</div>
              <div className="stat-l">Min Delivery</div>
            </div>
            <div className="stat-block">
              <div className="stat-n">4.9</div>
              <div className="stat-l">Rating</div>
            </div>
            <div className="stat-block">
              <div className="stat-n">{foods.length}</div>
              <div className="stat-l">Dishes</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Body */}
      <div className="menu-columns">
        {/* Category Sidebar */}
        <aside className="cat-sidebar">
          <div className="sidebar-section-label">Browse</div>
          {categories.map((c) => (
            <button
              key={c.label}
              className={`cat-btn ${activeCategory === c.label ? "active" : ""}`}
              onClick={() => setActiveCategory(c.label)}
            >
              <span className="cat-emoji">{c.emoji}</span>
              {c.label}
            </button>
          ))}
        </aside>

        {/* Food Grid */}
        <main className="menu-center">
          <div className="grid-label">{activeCategory}</div>
          <div className="food-grid">
            {foods.map((item) => (
              <div className="food-card" key={item.id}>
                <div className="card-img-wrap">
                  <img src={item.img} alt={item.name} />
                  {item.tag && <span className="card-tag">{item.tag}</span>}
                  <div className="card-fav" title="Favourite">♡</div>
                </div>
                <div className="card-body">
                  <div className="card-name">{item.name}</div>
                  <div className="card-desc">{item.desc}</div>
                  <div className="card-footer">
                    <div className="card-price">
                      Rs {item.price.toLocaleString()}
                      <sub> /plate</sub>
                    </div>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(item)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Right Cart Panel */}
        <aside className="cart-sidebar">
          <div className="cart-sidebar-head">
            <div className="cart-sidebar-title">Your Order</div>
            <div className="cart-sidebar-count">
              {totalItems > 0
                ? `${totalItems} item${totalItems > 1 ? "s" : ""} selected`
                : "Nothing added yet"}
            </div>
          </div>

          <div className="sidebar-divider" />

          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>Your cart is empty.<br />Add something delicious!</p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="mini-item" key={item.id}>
                  <div className="mini-item-info">
                    <div className="mini-item-name">{item.name}</div>
                    <div className="mini-item-price">
                      Rs {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                  <div className="mini-qty">
                    <button
                      className="q-btn"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span className="q-num">{item.quantity}</span>
                    <button
                      className="q-btn"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {cart.length > 0 && (
            <div className="cart-sidebar-foot">
              <div className="s-row">
                <span>Subtotal</span>
                <span>Rs {totalPrice.toLocaleString()}</span>
              </div>
              <div className="s-row">
                <span>Delivery</span>
                <span>Rs 150</span>
              </div>
              <div className="s-row grand">
                <span>Total</span>
                <span>Rs {(totalPrice + 150).toLocaleString()}</span>
              </div>
              <button className="sidebar-checkout-btn">Checkout →</button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default Home;