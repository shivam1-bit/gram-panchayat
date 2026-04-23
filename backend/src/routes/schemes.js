const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const schemes = await prisma.scheme.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
    res.json(schemes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch schemes' });
  }
});

router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const scheme = await prisma.scheme.create({ data: req.body });
    res.status(201).json(scheme);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add scheme' });
  }
});

module.exports = router;
