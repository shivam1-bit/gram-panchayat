const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();
const prisma = new PrismaClient();

// Public: get active notices
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const where = { isActive: true };
    if (type) where.type = type;
    const notices = await prisma.notice.findMany({ where, orderBy: { publishedAt: 'desc' }, take: 50 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notices' });
  }
});

router.post('/', authenticate, authorize('ADMIN', 'STAFF'), [
  body('title').trim().notEmpty(),
  body('content').trim().notEmpty(),
  body('type').isIn(['GENERAL','TENDER','ELECTION','TAX','MEETING','EMERGENCY'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, titleMr, content, contentMr, type, expiresAt } = req.body;
    const notice = await prisma.notice.create({
      data: { title, titleMr, content, contentMr, type, expiresAt, createdBy: req.user.id }
    });
    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create notice' });
  }
});

router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    await prisma.notice.update({ where: { id: Number(req.params.id) }, data: { isActive: false } });
    res.json({ message: 'Notice archived' });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

module.exports = router;
