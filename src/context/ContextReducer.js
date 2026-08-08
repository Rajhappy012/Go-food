import React, { createContext, useReducer, useContext } from "react";

// Initial State
const initialState = {
  cart: []
};

// Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return [...state.cart, action.payload];
    case "REMOVE_FROM_CART":
      return state.cart.filter((_, index) => index !== action.index);
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

// Create Context
const CartContext = createContext();

// Provider
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { cart: [] });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook to use Cart
export const useCart = () => useContext(CartContext);
