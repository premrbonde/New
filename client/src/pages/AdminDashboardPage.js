import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboardPage = () => {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    _id: '',
    title: '',
    author: '',
    isbn: '',
    price: '',
    description: '',
    imageUrl: '',
    stock: '',
    tags: '',
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const { data } = await axios.get('/api/books');
    setBooks(data);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()),
    };

    if (formData._id) {
      // Update book
      await axios.put(`/api/admin/books/${formData._id}`, bookData);
    } else {
      // Create book
      await axios.post('/api/admin/books', bookData);
    }
    fetchBooks();
    resetForm();
  };

  const handleEdit = (book) => {
    setFormData({
      ...book,
      tags: book.tags.join(', '),
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/admin/books/${id}`);
    fetchBooks();
  };

  const resetForm = () => {
    setFormData({
      _id: '',
      title: '',
      author: '',
      isbn: '',
      price: '',
      description: '',
      imageUrl: '',
      stock: '',
      tags: '',
    });
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <h2 className="text-2xl font-bold mb-4">{formData._id ? 'Edit Book' : 'Add Book'}</h2>
        <form onSubmit={handleSubmit}>
          {Object.keys(formData).filter(key => key !== '_id').map(key => (
            <div key={key} className="mb-4">
              <label className="block mb-1 capitalize">{key}</label>
              <input
                type={key === 'price' || key === 'stock' ? 'number' : 'text'}
                name={key}
                value={formData[key]}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          ))}
          <div className="flex space-x-2">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
              {formData._id ? 'Update' : 'Create'}
            </button>
            <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </form>
      </div>
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Book List</h2>
        <div className="space-y-4">
          {books.map((book) => (
            <div key={book._id} className="border p-4 rounded flex justify-between items-center">
              <div>
                <p className="font-semibold">{book.title}</p>
                <p className="text-sm text-gray-600">{book.author}</p>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => handleEdit(book)} className="bg-yellow-500 text-white px-2 py-1 rounded">
                  Edit
                </button>
                <button onClick={() => handleDelete(book._id)} className="bg-red-500 text-white px-2 py-1 rounded">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
