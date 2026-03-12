// routes/jobs.js
import express from 'express';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// ─── GET /api/jobs/stats (admin) ──────────────────────────────────────────────
router.get('/stats', verifyToken, requireAdmin, async (req, res) => {
  try {
    const [totalJobs, activeJobs, totalApplications, appsByStatus] = await Promise.all([
      Job.countDocuments(),
      Job.countDocuments({ isActive: true }),
      Application.countDocuments(),
      Application.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
    ]);

    return res.json({
      totalJobs,
      activeJobs,
      closedJobs: totalJobs - activeJobs,
      totalApplications,
      applicationsByStatus: appsByStatus,
    });
  } catch (err) {
    console.error('Stats error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/jobs/departments ────────────────────────────────────────────────
router.get('/departments', async (req, res) => {
  try {
    const departments = await Job.distinct('department', {
      department: { $nin: ['', null] },
      isActive: true,
    });
    return res.json({ departments });
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/jobs (public) ───────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();

    // attach applicationsCount to each job
    const jobIds = jobs.map(j => j._id);
    const counts = await Application.aggregate([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$job', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(counts.map(c => [c._id.toString(), c.count]));
    const result = jobs.map(j => ({ ...j, applicationsCount: countMap[j._id.toString()] ?? 0 }));

    return res.json({ jobs: result });
  } catch (err) {
    console.error('Get jobs error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/jobs/:id (public) ───────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, isActive: true }).lean();
    if (!job) return res.status(404).json({ error: 'Job not found' });

    const applicationsCount = await Application.countDocuments({ job: job._id });
    return res.json({ job: { ...job, applicationsCount } });
  } catch (err) {
    console.error('Get job error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/jobs (admin) ───────────────────────────────────────────────────
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const {
      title, department, location, type, experience,
      salary, description, requirements, responsibilities,
      benefits, skills, positions, deadline, isActive,
    } = req.body;

    if (!title) return res.status(400).json({ error: 'title required' });

    const job = new Job({
      title,
      department:      department      ?? '',
      location:        location        ?? '',
      type:            type            ?? 'Full-time',
      experience:      experience      ?? 'Entry Level',
      salary:          salary          ?? { min: 0, max: 0, currency: 'PKR' },
      description:     description     ?? '',
      requirements:    requirements    ?? [],
      responsibilities:responsibilities ?? [],
      benefits:        benefits        ?? [],
      skills:          skills          ?? [],
      positions:       positions       ?? 1,
      deadline:        deadline        ? new Date(deadline) : undefined,
      isActive:        isActive !== undefined ? Boolean(isActive) : true,
      postedBy: req.user.id,
    });

    await job.save();
    return res.status(201).json({ message: 'Job created', job });
  } catch (err) {
    console.error('Create job error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── PUT /api/jobs/:id (admin) ────────────────────────────────────────────────
router.put('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const allowed = [
      'title','department','location','type','experience',
      'salary','description','requirements','responsibilities',
      'benefits','skills','positions','deadline','isActive',
    ];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const job = await Job.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    return res.json({ message: 'Job updated', job });
  } catch (err) {
    console.error('Update job error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── DELETE /api/jobs/:id (admin) ─────────────────────────────────────────────
router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    // also delete all applications for this job
    await Application.deleteMany({ job: req.params.id });
    return res.json({ message: 'Job deleted' });
  } catch (err) {
    console.error('Delete job error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

export default router;