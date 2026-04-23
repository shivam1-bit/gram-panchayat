const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const where = { isActive: true };
    if (category) where.category = category;
    const images = await prisma.galleryImage.findMany({ where, orderBy: { sortOrder: 'asc' } });
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const image = await prisma.galleryImage.create({ data: req.body });
    res.status(201).json(image);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add image' });
  }
});

module.exports = router;
