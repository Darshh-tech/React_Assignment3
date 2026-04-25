import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  const { id, volumeInfo } = book;
  const thumbnail = volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/150";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img src={thumbnail} alt={volumeInfo.title} className="mx-auto mb-5 h-64 w-full max-w-full rounded-3xl object-cover" />
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{volumeInfo.title.substring(0, 40)}...</h3>
      <p className="mb-5 text-sm text-slate-500">{volumeInfo.authors?.[0] || 'Unknown author'}</p>
      <Link
        to={`/books/${id}`}
        className="inline-flex rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
      >
        View Details
      </Link>
    </div>
  );
};

export default BookCard;