const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const info = await prisma.villageInfo.findMany({ orderBy: { category: 'asc' } });
    res.json(info);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch village info' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [complaints, certificates, notices] = await Promise.all([
      prisma.complaint.count({ where: { status: 'PENDING' } }),
      prisma.certificateRequest.count({ where: { status: 'PENDING' } }),
      prisma.notice.count({ where: { isActive: true } })
    ]);
    res.json({ pendingComplaints: complaints, pendingCertificates: certificates, activeNotices: notices });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.put('/:key', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const { value } = req.body;
    const info = await prisma.villageInfo.update({
      where: { key: req.params.key },
      data: { value }
    });
    res.json(info);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

module.exports = router;
