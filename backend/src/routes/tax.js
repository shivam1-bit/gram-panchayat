const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/check/:propertyNo', async (req, res) => {
  try {
    const record = await prisma.taxRecord.findUnique({ where: { propertyNo: req.params.propertyNo } });
    if (!record) return res.status(404).json({ error: 'Property not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tax record' });
  }
});

router.get('/', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
  try {
    const { isPaid } = req.query;
    const where = {};
    if (isPaid !== undefined) where.isPaid = isPaid === 'true';
    const records = await prisma.taxRecord.findMany({ where, orderBy: { propertyNo: 'asc' } });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

router.patch('/:id/pay', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
  try {
    const record = await prisma.taxRecord.update({
      where: { id: Number(req.params.id) },
      data: { isPaid: true, paidOn: new Date(), paidAmount: req.body.amount, dueAmount: 0 }
    });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

module.exports = router;
