import React from "react";

const BookCard = ({ book, onAdd }) => (
  <div className="book-card">
    <h3>{book.title}</h3>
    <p>Author: {book.author}</p>
    <p>Price: ${book.price}</p>
    <p>{book.available ? "In Stock" : "Out of Stock"}</p>
    <button disabled={!book.available} onClick={() => onAdd(book)}>Add to Cart</button>
  </div>
);

export default BookCard;
