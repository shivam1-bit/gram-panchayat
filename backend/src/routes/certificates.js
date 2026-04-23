const express = require('express');
const { body, validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

const CERT_TYPES = ['BIRTH','DEATH','MARRIAGE','RESIDENCE','INCOME','CASTE','NO_DUES','BPL','NIRADHAR','FORM8'];

router.get('/track/:trackingId', async (req, res) => {
  try {
    const cert = await prisma.certificateRequest.findUnique({ where: { trackingId: req.params.trackingId } });
    if (!cert) return res.status(404).json({ error: 'Request not found' });
    res.json(cert);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

router.get('/my', authenticate, async (req, res) => {
  try {
    const certs = await prisma.certificateRequest.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

router.post('/', authenticate, [
  body('type').isIn(CERT_TYPES),
  body('applicantName').trim().notEmpty(),
  body('address').trim().notEmpty(),
  body('purpose').optional().trim()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { type, applicantName, applicantNameMr, fatherName, address, purpose } = req.body;
    const cert = await prisma.certificateRequest.create({
      data: { userId: req.user.id, type, applicantName, applicantNameMr, fatherName, address, purpose }
    });
    res.status(201).json(cert);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit request' });
  }
});

router.get('/', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const where = {};
    if (status) where.status = status;
    if (type) where.type = type;

    const [certs, total] = await Promise.all([
      prisma.certificateRequest.findMany({
        where, include: { user: { select: { name: true, phone: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit, take: Number(limit)
      }),
      prisma.certificateRequest.count({ where })
    ]);
    res.json({ certificates: certs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

router.patch('/:id/status', authenticate, authorize('ADMIN', 'STAFF'), [
  body('status').isIn(['PENDING','UNDER_REVIEW','APPROVED','REJECTED','READY']),
  body('remarks').optional().trim()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { status, remarks } = req.body;
    const cert = await prisma.certificateRequest.update({
      where: { id: Number(req.params.id) },
      data: { status, remarks, ...(status === 'APPROVED' && { approvedBy: req.user.id }) }
    });
    res.json(cert);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

module.exports = router;
