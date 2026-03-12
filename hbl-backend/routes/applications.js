// routes/applications.js
import express from 'express';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// ─── POST /api/applications  (authenticated user applies) ─────────────────────
router.post('/', verifyToken, async (req, res) => {
  try {
    const { jobId, coverLetter, expectedSalary, noticePeriod } = req.body;
    if (!jobId) return res.status(400).json({ error: 'jobId required' });

    const job = await Job.findOne({ _id: jobId, isActive: true });
    if (!job) return res.status(404).json({ error: 'Job not found or inactive' });

    const existing = await Application.findOne({ job: jobId, applicant: req.user.id });
    if (existing) return res.status(409).json({ error: 'You have already applied to this job' });

    const application = new Application({
      job: jobId,
      applicant: req.user.id,
      coverLetter:    coverLetter    ?? '',
      expectedSalary: expectedSalary ? Number(expectedSalary) : undefined,
      noticePeriod:   noticePeriod   ?? '1 Month',
    });

    await application.save();
    return res.status(201).json({ message: 'Application received', application });
  } catch (err) {
    console.error('Apply error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/applications/my-applications  (current user's applications) ─────
router.get('/my-applications', verifyToken, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate('job', 'title department location type salary deadline isActive')
      .sort({ createdAt: -1 })
      .lean();

    return res.json(applications);
  } catch (err) {
    console.error('My applications error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/applications  (admin: all applications, filterable by status) ───
router.get('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const applications = await Application.find(filter)
      .populate('job',       'title department location')
      .populate('applicant', 'name email phone')
      .sort({ createdAt: -1 })
      .lean();

    return res.json(applications);
  } catch (err) {
    console.error('Get all applications error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── PUT /api/applications/:id/status  (admin: update status) ────────────────
router.put('/:id/status', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const allowed = ['pending', 'reviewing', 'shortlisted', 'rejected', 'hired'];
    if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid status' });

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, ...(notes !== undefined ? { notes } : {}) },
      { new: true }
    );
    if (!application) return res.status(404).json({ error: 'Application not found' });
    return res.json({ message: 'Status updated', application });
  } catch (err) {
    console.error('Update status error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── DELETE /api/applications/:id  (user withdraws their own application) ─────
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      applicant: req.user.id,
      status: 'pending',    // can only withdraw pending applications
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found or cannot be withdrawn' });
    }

    await application.deleteOne();
    return res.json({ message: 'Application withdrawn' });
  } catch (err) {
    console.error('Withdraw error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

export default router;