import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment({ cartItems, onClearCart }) {
  const navigate = useNavigate();

  // Form field state
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Field-level error state
  const [errors, setErrors] = useState({});

  // Whether order was placed successfully
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Snapshot of the total BEFORE cart is cleared
  const [savedTotal, setSavedTotal] = useState(0);

  // Grand total (live, from props)
  var grandTotal = cartItems.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  // Handle input change
  function handleChange(e) {
    var field = e.target.name;
    var value = e.target.value;
    setForm(function (prev) {
      return { ...prev, [field]: value };
    });
    // Clear error for this field as user types
    setErrors(function (prev) {
      return { ...prev, [field]: "" };
    });
  }

  // Validate form
  function validate() {
    var newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!form.address.trim()) {
      newErrors.address = "Delivery address is required.";
    }
    return newErrors;
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();
    var validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Save total FIRST before clearing cart, then show confirmation
    setSavedTotal(grandTotal);
    onClearCart();
    setOrderPlaced(true);
  }

  // --- Order Confirmation Screen ---
  if (orderPlaced) {
    return (
      <div className="payment-page">
        <div className="order-success">
          <div className="success-icon">✅</div>
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-msg">
            Thank you, <strong>{form.name}</strong>! Your order worth{" "}
            <strong>₹ {savedTotal.toLocaleString()}</strong> has been confirmed.
          </p>
          <p className="success-delivery">
            📦 Delivery to: {form.address}
          </p>
          <p className="success-contact">
            📞 We will contact you at: {form.phone}
          </p>
          <button
            className="btn-go-home"
            id="btn-go-home"
            onClick={function () { navigate("/"); }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // --- Payment Form ---
  return (
    <div className="payment-page">
      <div className="payment-container">
        {/* Left: Form */}
        <div className="payment-form-section">
          <h1 className="payment-heading">Delivery &amp; Payment</h1>
          <p className="payment-sub">Fill in your details to place the order.</p>

          <form className="payment-form" onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Full Name
              </label>
              <input
                className={"form-input" + (errors.name ? " input-error" : "")}
                type="text"
                id="name"
                name="name"
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.name && (
                <span className="error-msg">{errors.name}</span>
              )}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="phone">
                Phone Number
              </label>
              <input
                className={"form-input" + (errors.phone ? " input-error" : "")}
                type="tel"
                id="phone"
                name="phone"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={handleChange}
                maxLength={10}
                autoComplete="tel"
              />
              {errors.phone && (
                <span className="error-msg">{errors.phone}</span>
              )}
            </div>

            {/* Address */}
            <div className="form-group">
              <label className="form-label" htmlFor="address">
                Delivery Address
              </label>
              <textarea
                className={"form-input form-textarea" + (errors.address ? " input-error" : "")}
                id="address"
                name="address"
                placeholder="House No., Street, City, State, PIN code"
                value={form.address}
                onChange={handleChange}
                rows={4}
                autoComplete="street-address"
              />
              {errors.address && (
                <span className="error-msg">{errors.address}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn-pay"
              id="btn-pay-now"
            >
              💳 Pay ₹ {grandTotal.toLocaleString()}
            </button>
          </form>

          <button
            className="btn-back-cart"
            id="btn-back-cart"
            onClick={function () { navigate("/cart"); }}
          >
            ← Back to Cart
          </button>
        </div>

        {/* Right: Order Summary */}
        <div className="payment-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-items">
            {cartItems.map(function (item) {
              return (
                <div className="summary-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="summary-item-img"
                  />
                  <div className="summary-item-info">
                    <span className="summary-item-name">{item.name}</span>
                    <span className="summary-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="summary-item-price">
                    ₹ {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="summary-divider"></div>
          <div className="summary-total-row">
            <span>Grand Total</span>
            <span>₹ {grandTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
