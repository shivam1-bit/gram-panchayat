const express = require('express');
const { body, validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Public: track by ID
router.get('/track/:trackingId', async (req, res) => {
  try {
    const complaint = await prisma.complaint.findUnique({
      where: { trackingId: req.params.trackingId },
      include: { updates: { orderBy: { createdAt: 'desc' } } }
    });
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch complaint' });
  }
});

// Citizen: list own complaints
router.get('/my', authenticate, async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      where: { userId: req.user.id },
      include: { updates: { orderBy: { createdAt: 'desc' }, take: 1 } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});

// Submit complaint
router.post('/', authenticate, [
  body('title').trim().notEmpty(),
  body('description').trim().isLength({ min: 20 }),
  body('category').isIn(['ROAD','WATER','SANITATION','ELECTRICITY','DRAINAGE','LAND','OTHER'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, description, category, address } = req.body;
    const complaint = await prisma.complaint.create({
      data: { userId: req.user.id, title, description, category, address }
    });
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit complaint' });
  }
});

// Admin: list all
router.get('/', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;
    const where = {};
    if (status) where.status = status;
    if (category) where.category = category;

    const [complaints, total] = await Promise.all([
      prisma.complaint.findMany({
        where, include: { user: { select: { name: true, phone: true } }, updates: { orderBy: { createdAt: 'desc' }, take: 1 } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit, take: Number(limit)
      }),
      prisma.complaint.count({ where })
    ]);
    res.json({ complaints, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});

// Admin: update status
router.patch('/:id/status', authenticate, authorize('ADMIN', 'STAFF'), [
  body('status').isIn(['PENDING','IN_PROGRESS','RESOLVED','REJECTED']),
  body('remark').trim().notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { status, remark } = req.body;
    const [complaint] = await prisma.$transaction([
      prisma.complaint.update({ where: { id: Number(req.params.id) }, data: { status } }),
      prisma.complaintUpdate.create({
        data: { complaintId: Number(req.params.id), status, remark, updatedBy: req.user.id }
      })
    ]);
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

module.exports = router;
