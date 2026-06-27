import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails({ products, onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Quantity selected by the user
  const [quantity, setQuantity] = useState(1);

  // Whether this product has already been added to cart
  const [added, setAdded] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" });

  // Find the product whose id matches the URL param
  const product = products.find(function (p) {
    return p.id === parseInt(id);
  });

  // If product not found, show a message
  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found.</h2>
        <button className="btn-back" onClick={function () { navigate("/"); }}>
          ← Back to Home
        </button>
      </div>
    );
  }

  // Show a toast for 2.5 seconds
  function showToast(message, type) {
    setToast({ visible: true, message: message, type: type || "success" });
    setTimeout(function () {
      setToast({ visible: false, message: "", type: "success" });
    }, 2500);
  }

  // Decrease quantity (min 1)
  function handleDecrease() {
    setQuantity(function (prev) {
      return prev > 1 ? prev - 1 : 1;
    });
  }

  // Increase quantity (max = stock)
  function handleIncrease() {
    setQuantity(function (prev) {
      return prev < product.stock ? prev + 1 : prev;
    });
  }

  // Add selected quantity to cart — only works once per visit
  function handleAddToCart() {
    if (added) return;
    onAddToCart(product, quantity);
    setAdded(true);
    showToast(quantity + " × " + product.name + " added to cart!", "success");
  }

  // Stock status label
  function stockLabel(stock) {
    if (stock > 50) return { text: "In Stock", color: "#188038" };
    if (stock > 0) return { text: "Low Stock (" + stock + " left)", color: "#e37400" };
    return { text: "Out of Stock", color: "#d93025" };
  }

  const stockInfo = stockLabel(product.stock);

  return (
    <div className="product-details-page">

      {/* Toast Notification */}
      {toast.visible && (
        <div className={"toast-notification" + (toast.type === "info" ? " toast-info" : "")}>
          <span className="toast-icon">{toast.type === "info" ? "ℹ️" : "✅"}</span>
          <span className="toast-text">{toast.message}</span>
        </div>
      )}

      <div className="details-container">
        {/* Left: Image */}
        <div className="details-image-wrapper">
          <img
            src={product.image}
            alt={product.name}
            className="details-image"
          />
        </div>

        {/* Right: Info */}
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-name">{product.name}</h1>
          <p className="details-price">₹ {product.price.toLocaleString()}</p>

          <p className="details-stock" style={{ color: stockInfo.color }}>
            ● {stockInfo.text}
          </p>

          <p className="details-description">{product.description}</p>

          <div className="specs-box">
            <h3 className="specs-heading">Specifications</h3>
            <table className="specs-table">
              <tbody>
                {Object.entries(product.specifications).map(function ([key, value]) {
                  return (
                    <tr key={key}>
                      <td className="spec-key">{key}</td>
                      <td className="spec-value">{value}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Quantity Selector */}
          <div className="quantity-row">
            <span className="qty-label">Quantity:</span>
            <div className="qty-control">
              <button
                className="qty-btn"
                onClick={handleDecrease}
                disabled={quantity <= 1}
                id={"qty-decrease-" + product.id}
              >
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                className="qty-btn"
                onClick={handleIncrease}
                disabled={quantity >= product.stock}
                id={"qty-increase-" + product.id}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="details-actions">
            <button
              className={"btn-add-cart" + (added ? " btn-added" : "")}
              onClick={handleAddToCart}
              disabled={product.stock === 0 || added}
              id={"add-to-cart-" + product.id}
            >
              {added
                ? "✓ Added to Cart"
                : "🛒 Add to Cart — ₹ " + (product.price * quantity).toLocaleString()}
            </button>
            <button
              className="btn-back"
              onClick={function () { navigate(-1); }}
              id="btn-back"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
