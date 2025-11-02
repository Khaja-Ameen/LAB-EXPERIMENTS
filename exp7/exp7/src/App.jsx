import React, { useState } from "react";
import { books } from "./data/books";
import BookList from "./components/BookList";
import Cart from "./components/Cart";
import "./styles/App.css";

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    setCart(prev => [...prev, book]);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="container">
      <h1>Online Bookstore</h1>
      <BookList books={books} onAdd={addToCart} />
      <Cart cart={cart} onRemove={removeFromCart} />
    </div>
  );
};

export default App;
