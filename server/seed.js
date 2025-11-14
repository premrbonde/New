require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Book = require('./models/Book');

connectDB();

const books = [
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '9780547928227',
    price: 10.99,
    description: 'A great book about a hobbit.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/91b0C2YNSrL.jpg',
    stock: 10,
    tags: ['fantasy', 'adventure'],
  },
  {
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    isbn: '9780618640157',
    price: 22.99,
    description: 'The sequel to The Hobbit.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/71jLBXtWJWL.jpg',
    stock: 5,
    tags: ['fantasy', 'adventure'],
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '9780316769488',
    price: 8.99,
    description: 'A classic novel about teenage angst.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/91HPG31dIOL.jpg',
    stock: 15,
    tags: ['fiction', 'classic'],
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '9780061120084',
    price: 12.99,
    description: 'A novel about the seriousness of racism and the innocence of childhood.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/81gepf1e9%2BL.jpg',
    stock: 8,
    tags: ['fiction', 'classic'],
  },
  {
    title: '1984',
    author: 'George Orwell',
    isbn: '9780451524935',
    price: 9.99,
    description: 'A dystopian novel.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/819js3EQwbL.jpg',
    stock: 12,
    tags: ['dystopian', 'classic'],
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '9780743273565',
    price: 10.99,
    description: 'A novel about the American dream.',
    imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/811%2B%2B%2B-d%2B%2BL.jpg',
    stock: 20,
    tags: ['fiction', 'classic'],
  },
];

const importData = async () => {
  try {
    await Book.deleteMany();
    await Book.insertMany(books);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
