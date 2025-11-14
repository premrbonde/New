const Book = require('../models/Book');

const getBooks = async (req, res) => {
  const keyword = req.query.keyword
    ? {
        $or: [
          { title: { $regex: req.query.keyword, $options: 'i' } },
          { author: { $regex: req.query.keyword, $options: 'i' } },
        ],
      }
    : {};

  try {
    const books = await Book.find({ ...keyword });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBook = async (req, res) => {
  const { title, author, isbn, price, description, imageUrl, stock, tags } = req.body;

  const book = new Book({
    title,
    author,
    isbn,
    price,
    description,
    imageUrl,
    stock,
    tags,
  });

  try {
    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  const { title, author, isbn, price, description, imageUrl, stock, tags } = req.body;

  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      book.title = title;
      book.author = author;
      book.isbn = isbn;
      book.price = price;
      book.description = description;
      book.imageUrl = imageUrl;
      book.stock = stock;
      book.tags = tags;

      const updatedBook = await book.save();
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      await book.remove();
      res.json({ message: 'Book removed' });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
