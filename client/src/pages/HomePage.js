import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      const { data } = await axios.get(`/api/books?keyword=${searchTerm}`);
      setBooks(data);
    };
    fetchBooks();
  }, [searchTerm]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Books</h1>
      <input
        type="text"
        placeholder="Search for books..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {books.map((book) => (
          <div key={book._id} className="border p-4 rounded">
            <Link to={`/book/${book._id}`}>
              <img src={book.imageUrl} alt={book.title} className="w-full h-64 object-cover mb-2" />
              <h2 className="text-xl font-bold">{book.title}</h2>
              <p className="text-gray-600">{book.author}</p>
              <p className="text-lg font-semibold">${book.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
