import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('novels'); // Default search
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`);
        if (!response.ok) throw new Error("Failed to fetch books");
        const data = await response.json();
        setBooks(data.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <div className="mb-10 space-y-3 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Book Search</h1>
        <p className="text-slate-600">Find books by title, author, or topic.</p>

        <input
          className="mx-auto block w-full max-w-2xl rounded-3xl border border-slate-300 bg-white px-5 py-3 text-slate-900 shadow-sm transition focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-100"
          type="text"
          placeholder="Search by title or author..."
          onKeyDown={(e) => e.key === 'Enter' && setQuery(e.target.value)}
        />
        <p className="text-sm text-slate-500">Press Enter to search</p>
      </div>

      {loading && <div className="text-center text-xl font-medium text-slate-700">Loading books...</div>}
      {error && <div className="text-center text-red-600">{error}</div>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};

export default BookList;