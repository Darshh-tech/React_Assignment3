import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './Components/BookList';
import BookDetail from './Components/BookDetail';
import Favorites from './Components/Favorites';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <nav className="flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 p-5 text-white shadow-2xl">
            <Link to="/" className="rounded-full bg-white/10 px-4 py-2 font-semibold transition hover:bg-white/20">
              Home
            </Link>
            <Link to="/favorites" className="rounded-full bg-white/10 px-4 py-2 font-semibold transition hover:bg-white/20">
              Favorites ❤️
            </Link>
          </nav>

          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;