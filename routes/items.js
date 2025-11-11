import express from 'express';
import mongoose from 'mongoose';
import Item from '../models/item.mongo.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

// Підключення до Mongo при першому імпорті
const mongoUri = process.env.MONGO_URI;
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('Mongo connection error', err));

// GET /api/items
router.get('/', async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
});

// POST /api/items
router.post('/', async (req, res) => {
  const { title, description } = req.body;
  const item = new Item({ title, description });
  await item.save();
  res.json(item);
});

// DELETE /api/items/:id
router.delete('/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
