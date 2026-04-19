import React from "react";
import Product from "./components/Product";
import Cart from "./components/Cart";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛒 Shopping Cart</h1>

      <Product />
      <hr />
      <Cart />
    </div>
  );
}

export default App;