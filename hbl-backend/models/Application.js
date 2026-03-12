import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  coverLetter:    { type: String, default: '' },
  expectedSalary: { type: Number },
  noticePeriod:   { type: String, default: '1 Month' },
  status: {
    type: String,
    enum: ['pending', 'reviewing', 'shortlisted', 'rejected', 'hired'],
    default: 'pending',
  },
  notes: { type: String, default: '' },
}, { timestamps: true });

// One application per user per job
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

const Application = mongoose.models.Application || mongoose.model('Application', applicationSchema);
export default Application;