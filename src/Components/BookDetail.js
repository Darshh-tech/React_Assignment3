import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetch(`https://www.googleapis.com/books/v1/volumes/${id}`)
      .then(res => res.json())
      .then(data => {
        setBook(data);
        const favs = JSON.parse(localStorage.getItem('favBooks')) || [];
        setIsFavorite(favs.some(f => f.id === id));
      });
  }, [id]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem('favBooks')) || [];
    if (isFavorite) {
      favs = favs.filter(f => f.id !== id);
    } else {
      favs.push({ id: book.id, volumeInfo: book.volumeInfo });
    }
    localStorage.setItem('favBooks', JSON.stringify(favs));
    setIsFavorite(!isFavorite);
  };

  if (!book) return <div className="flex min-h-[60vh] items-center justify-center text-xl font-medium text-slate-700">Loading Details...</div>;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-6">
      <Link to="/" className="inline-block text-sm font-semibold text-violet-700 transition hover:text-violet-900">
        ← Back
      </Link>

      <div className="mt-6 flex flex-col gap-10 rounded-3xl bg-white p-8 shadow-lg md:flex-row">
        <img
          src={book.volumeInfo.imageLinks?.thumbnail}
          alt="cover"
          className="h-[320px] w-full max-w-sm rounded-3xl object-cover shadow-xl"
        />

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{book.volumeInfo.title}</h1>
            <h3 className="mt-2 text-lg text-slate-600">{book.volumeInfo.authors?.join(', ')}</h3>
          </div>

          <div className="space-y-4 text-base leading-7 text-slate-700">
            <p dangerouslySetInnerHTML={{ __html: book.volumeInfo.description || 'No description available.' }} />
          </div>

          <button
            onClick={toggleFavorite}
            className="rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
          >
            {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;