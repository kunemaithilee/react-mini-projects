import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div>
      <h2>Cart Items</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Quantity: {item.quantity}</p>

          <button
            onClick={() =>
              dispatch({
                type: "UPDATE_QUANTITY",
                payload: { id: item.id, quantity: item.quantity + 1 }
              })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({
                type: "UPDATE_QUANTITY",
                payload: { id: item.id, quantity: item.quantity - 1 }
              })
            }
          >
            -
          </button>

          <button
            onClick={() =>
              dispatch({ type: "REMOVE_ITEM", payload: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;