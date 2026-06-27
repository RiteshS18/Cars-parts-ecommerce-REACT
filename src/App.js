import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import products from "./data/products";
import "./App.css";

function App() {
  // cartItems: array of { ...product, quantity }
  const [cartItems, setCartItems] = useState([]);

  // Add product to cart with selected qty.
  // If already in cart, do NOT change quantity — one click only.
  function handleAddToCart(product, qty) {
    var addQty = qty && qty > 0 ? qty : 1;
    setCartItems(function (prevItems) {
      var alreadyInCart = prevItems.find(function (item) {
        return item.id === product.id;
      });
      if (alreadyInCart) {
        // Item already added — do nothing
        return prevItems;
      }
      return [...prevItems, { ...product, quantity: addQty }];
    });
  }

  // Remove a product from cart by id
  function handleRemoveFromCart(productId) {
    setCartItems(function (prevItems) {
      return prevItems.filter(function (item) {
        return item.id !== productId;
      });
    });
  }

  // Change quantity; if quantity drops to 0, remove the item
  function handleQuantityChange(productId, newQuantity) {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(function (prevItems) {
      return prevItems.map(function (item) {
        if (item.id === productId) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
    });
  }

  // Clear all items from cart (used after successful payment)
  function handleClearCart() {
    setCartItems([]);
  }

  // Total number of items in cart (sum of quantities)
  var totalCartCount = cartItems.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);

  return (
    <BrowserRouter>
      <Header cartCount={totalCartCount} />
      <Routes>
        <Route
          path="/"
          element={<Home products={products} />}
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemove={handleRemoveFromCart}
              onQuantityChange={handleQuantityChange}
            />
          }
        />
        <Route
          path="/payment"
          element={
            <Payment
              cartItems={cartItems}
              onClearCart={handleClearCart}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
