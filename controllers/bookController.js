const Book = require('../models/Book');

exports.getBooks = async (req, res) => {
  const books = await Book.find({ userId: req.user.userId });
  res.json(books);
};

exports.addBook = async (req, res) => {
  const book = new Book({ ...req.body, userId: req.user.userId });
  await book.save();
  res.status(201).json(book);
};

exports.updateBook = async (req, res) => {
  const { id } = req.params;
  const book = await Book.findOneAndUpdate({ _id: id, userId: req.user.userId }, req.body, { new: true });
  res.json(book);
};

exports.deleteBook = async (req, res) => {
  const { id } = req.params;
  await Book.findOneAndDelete({ _id: id, userId: req.user.userId });
  res.json({ message: 'Book deleted' });
};
