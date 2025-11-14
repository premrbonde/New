const Order = require('../models/Order');
const Book = require('../models/Book');
const mongoose = require('mongoose');

const createOrder = async (req, res) => {
  const { orderItems, totalPrice } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400).json({ message: 'No order items' });
    return;
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const createdOrderItems = [];

    for (const item of orderItems) {
      const book = await Book.findById(item.bookId).session(session);

      if (!book) {
        throw new Error(`Book with id ${item.bookId} not found`);
      }

      if (book.stock < item.quantity) {
        throw new Error(`Not enough stock for ${book.title}`);
      }

      book.stock -= item.quantity;
      await book.save({ session });

      createdOrderItems.push({
        book: book._id,
        quantity: item.quantity,
        price: book.price
      });
    }

    const order = new Order({
      user: req.user._id,
      items: createdOrderItems,
      total: totalPrice,
    });

    const createdOrder = await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json(createdOrder);
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.book', 'title author');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { createOrder, getMyOrders, getAllOrders };
