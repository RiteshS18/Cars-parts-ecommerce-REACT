import React from "react";
import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home({ products }) {
  return (
    <main className="home-page">
      <section className="hero">
        <h1 className="hero-title">Welcome to AutoParts Store</h1>
        <p className="hero-subtitle">
          Find genuine spare parts for your vehicle — fast, reliable, and affordable.
        </p>
      </section>

      <section className="products-section">
        <h2 className="section-heading">All Products ({products.length})</h2>
        <div className="products-grid">
          {products.map(function (product) {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      </section>
    </main>
  );
}

export default Home;
