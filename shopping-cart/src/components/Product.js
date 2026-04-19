import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Product() {
  const { dispatch } = useContext(CartContext);

  const product = {
    id: 1,
    name: "Laptop",
    price: 50000,
    quantity: 1
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <p>Price: ₹{product.price}</p>

      <button
        onClick={() =>
          dispatch({ type: "ADD_ITEM", payload: product })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Product;