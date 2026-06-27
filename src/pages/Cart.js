import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({ cartItems, onRemove, onQuantityChange }) {
  const navigate = useNavigate();
  // Calculate grand total
  var grandTotal = cartItems.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  // Empty cart message
  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty.</h2>
          <p>Go back and add some products to your cart.</p>
          <Link to="/" className="btn-shop-now">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-heading">Shopping Cart ({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})</h1>

        <div className="cart-layout">
          {/* Cart Items List */}
          <div className="cart-items">
            {cartItems.map(function (item) {
              return (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">
                      ₹ {item.price.toLocaleString()} each
                    </p>
                    <p className="cart-item-subtotal">
                      Subtotal:{" "}
                      <strong>₹ {(item.price * item.quantity).toLocaleString()}</strong>
                    </p>
                  </div>
                  <div className="cart-item-controls">
                    <div className="quantity-control">
                      <button
                        className="qty-btn"
                        onClick={function () { onQuantityChange(item.id, item.quantity - 1); }}
                        disabled={item.quantity <= 1}
                        id={"qty-decrease-" + item.id}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={function () { onQuantityChange(item.id, item.quantity + 1); }}
                        id={"qty-increase-" + item.id}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="btn-remove"
                      onClick={function () { onRemove(item.id); }}
                      id={"remove-" + item.id}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2 className="summary-heading">Order Summary</h2>
            <div className="summary-rows">
              {cartItems.map(function (item) {
                return (
                  <div className="summary-row" key={item.id}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹ {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Grand Total</span>
              <span>₹ {grandTotal.toLocaleString()}</span>
            </div>
            <button
              className="btn-checkout"
              id="btn-checkout"
              onClick={function () { navigate("/payment"); }}
            >
              Proceed to Pay
            </button>
            <Link to="/" className="btn-continue-shopping">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
