import React from "react";

function BookList({ books }) {
  if (books.length === 0) return <p>No books found. Try searching for something!</p>;

  return (
    <div className="book-list">
      {books.map((book) => {
        const coverId = book.cover_i;
        const coverUrl = coverId
          ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
          : "https://via.placeholder.com/150x200?text=No+Cover";

        return (
          <div key={book.key} className="book-card">
            <img src={coverUrl} alt={book.title} />
            <h3>{book.title}</h3>
            <p>{book.author_name ? book.author_name.join(", ") : "Unknown Author"}</p>
            <p>📅 {book.first_publish_year || "N/A"}</p>
          </div>
        );
      })}
    </div>
  );
}

export default BookList;
