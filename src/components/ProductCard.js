import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const navigate = useNavigate();

  function handleViewDetails() {
    navigate("/product/" + product.id);
  }

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card-image"
      />
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">₹ {product.price.toLocaleString()}</p>
        <button
          className="btn-primary"
          onClick={handleViewDetails}
          id={"view-details-" + product.id}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
