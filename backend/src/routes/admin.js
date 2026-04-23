const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/dashboard', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
  try {
    const [totalUsers, totalComplaints, totalCertificates, totalNotices,
      pendingComplaints, pendingCertificates, resolvedComplaints,
      complaintsByCategory, recentComplaints, recentCertificates] = await Promise.all([
      prisma.user.count(),
      prisma.complaint.count(),
      prisma.certificateRequest.count(),
      prisma.notice.count({ where: { isActive: true } }),
      prisma.complaint.count({ where: { status: 'PENDING' } }),
      prisma.certificateRequest.count({ where: { status: 'PENDING' } }),
      prisma.complaint.count({ where: { status: 'RESOLVED' } }),
      prisma.complaint.groupBy({ by: ['category'], _count: { id: true } }),
      prisma.complaint.findMany({ include: { user: { select: { name: true } } }, orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.certificateRequest.findMany({ include: { user: { select: { name: true } } }, orderBy: { createdAt: 'desc' }, take: 5 })
    ]);

    res.json({
      stats: { totalUsers, totalComplaints, totalCertificates, totalNotices, pendingComplaints, pendingCertificates, resolvedComplaints },
      complaintsByCategory,
      recentComplaints,
      recentCertificates
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

router.get('/users', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        select: { id: true, name: true, email: true, phone: true, role: true, isActive: true, createdAt: true },
        orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: Number(limit)
      }),
      prisma.user.count()
    ]);
    res.json({ users, total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.patch('/users/:id/role', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { role: req.body.role },
      select: { id: true, name: true, role: true }
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

router.get('/audit-logs', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }, take: 100
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

module.exports = router;
