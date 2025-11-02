import React from "react";
import BookCard from "./BookCard";

const BookList = ({ books, onAdd }) => (
  <div>
    <h2>Book Listings</h2>
    {books.map(book => (
      <BookCard key={book.id} book={book} onAdd={onAdd} />
    ))}
  </div>
);

export default BookList;
