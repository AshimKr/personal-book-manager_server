const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('./models/Book');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const bookRoutes = require('./routes/books');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('Mongo error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

module.exports = app;
