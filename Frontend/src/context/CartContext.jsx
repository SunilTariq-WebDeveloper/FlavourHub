import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedCart = localStorage.getItem("flavourhub_cart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error("Error loading cart:", error);
        setCartItems([]);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("flavourhub_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, loading]);

  const addToCart = (item, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (i) => i.id === item.id || i._id === item._id,
      );

      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id || i._id === item._id
            ? { ...i, quantity: i.quantity + quantity }
            : i,
        );
      }
      const newItem = {
        id: item.id || item._id,
        _id: item._id || item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
        popular: item.popular || false,
        quantity: quantity,
      };

      return [...prevItems, newItem];
    });
  };
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id || item._id === id
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== id && item._id !== id),
    );
  };
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("flavourhub_cart");
  }; 
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
