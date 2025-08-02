const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const authMiddleware = require('../middleware/auth');


// POST /api/books
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, author, tags, status } = req.body;

    if (!title || !author) {
      return res.status(400).json({ message: 'Title and author are required' });
    }

    const book = new Book({
      title,
      author,
      tags,
      status,
      // user: req.user.id,
    });

    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error('Error adding book:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/books
router.get('/', authMiddleware, async (req, res) => {
  const { tag, status } = req.query;
  const filter = { userId: req.user.id };
  if (tag) filter.tags = tag;
  if (status) filter.status = status;

  try {
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching books' });
  }
});

// 📝 Edit book
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const updated = await Book.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Error updating book' });
  }
});

// 🗑️ Delete book
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Book.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting book' });
  }
});

module.exports = router;
