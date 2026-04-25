import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';

const Favorites = () => {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('favBooks')) || [];
    setFavs(data);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <h2 className="mb-6 text-3xl font-bold text-slate-900">Your Favorites</h2>
      {favs.length === 0 ? (
        <p className="text-slate-600">No favorites added yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favs.map(book => <BookCard key={book.id} book={book} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;