import React, { createContext, useReducer } from "react";

// 1. Create Context
export const CartContext = createContext();

// 2. Initial State
const initialState = {
  cart: []
};

// 3. Reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      return {
        cart: [...state.cart, action.payload]
      };

    case "REMOVE_ITEM":
      return {
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case "UPDATE_QUANTITY":
      return {
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        )
      };

    default:
      return state;
  }
};

// 4. Provider
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};