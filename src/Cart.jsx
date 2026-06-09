// Cart.jsx
import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { AuthContext } from "./AuthContext";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, placeOrder } =
    useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState(false);

  const delivery = 150;
  const tax = Math.round(totalPrice * 0.05);
  const grand = totalPrice + delivery + tax;

  const handleOrder = async () => {
    setOrdering(true);
    const ok = await placeOrder();
    setOrdering(false);
    if (ok) setSuccess(true);
  };

  if (success) {
    return (
      <div className="cart-page">
        <div className="cart-body">
          <div className="cart-empty-state">
            <div className="big-em">🎉</div>
            <h2>Order Placed!</h2>
            <p>
              Thanks, {user?.displayName || user?.email}! Your order has been saved.
              Check Order History to view it.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-body">
          <div className="cart-empty-state">
            <div className="big-em">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Head back to the menu and add something delicious.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-hd">
        <h1>Your Order</h1>
        <p>
          {cart.length} item{cart.length > 1 ? "s" : ""} in your cart
        </p>
      </div>

      <div className="cart-body">
        {/* Items */}
        <div>
          {cart.map((item) => (
            <div className="cart-item-row" key={item.id}>
              <img className="cart-item-img" src={item.img} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Rs {item.price.toLocaleString()} per plate</p>
              </div>

              <div className="cart-controls">
                <button
                  className="cc-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span className="cc-qty">{item.quantity}</span>
                <button
                  className="cc-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
                <button
                  className="rem-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <div className="cart-item-total">
                Rs {(item.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="order-box">
          <h2>Order Summary</h2>
          <div className="o-row">
            <span>Subtotal</span>
            <span>Rs {totalPrice.toLocaleString()}</span>
          </div>
          <div className="o-row">
            <span>Delivery Fee</span>
            <span>Rs {delivery.toLocaleString()}</span>
          </div>
          <div className="o-row">
            <span>Tax (5%)</span>
            <span>Rs {tax.toLocaleString()}</span>
          </div>
          <div className="o-row o-total">
            <span>Grand Total</span>
            <span>Rs {grand.toLocaleString()}</span>
          </div>
          <button className="final-btn" onClick={handleOrder} disabled={ordering}>
            {ordering ? "Placing Order..." : "Proceed to Checkout →"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;