import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';

const socket = io('http://localhost:5000');

const BookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchBook = async () => {
      const { data } = await axios.get(`/api/books/${id}`);
      setBook(data);
    };
    fetchBook();

    socket.on('stock:update', (data) => {
      if (data.bookId === id) {
        setBook((prevBook) => ({ ...prevBook, stock: data.newStock }));
      }
    });

    return () => {
      socket.off('stock:update');
    };
  }, [id]);

  const addToCartHandler = () => {
    addToCart({
      book: {
        _id: book._id,
        title: book.title,
        imageUrl: book.imageUrl,
        price: book.price,
      },
      qty: Number(qty),
    });
    navigate('/cart');
  };

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <img src={book.imageUrl} alt={book.title} className="w-full rounded" />
      </div>
      <div>
        <h1 className="text-3xl font-bold">{book.title}</h1>
        <p className="text-gray-600 text-xl my-2">{book.author}</p>
        <p className="text-lg">{book.description}</p>
        <p className="text-2xl font-semibold my-4">${book.price}</p>
        <div className="flex items-center">
          <p className="text-lg mr-4">Stock:</p>
          <motion.div
            key={book.stock}
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5 }}
            className={`px-3 py-1 rounded-full text-white ${
              book.stock > 0 ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {book.stock > 0 ? 'In Stock' : 'Out of Stock'} ({book.stock})
          </motion.div>
        </div>
        {book.stock > 0 && (
          <div className="flex items-center my-4">
            <p className="mr-4">Qty:</p>
            <select
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="p-2 border rounded"
            >
              {[...Array(book.stock).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>
        )}
        <button
          onClick={addToCartHandler}
          disabled={book.stock === 0}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-4 disabled:bg-gray-400"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default BookPage;
