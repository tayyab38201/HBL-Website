import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title:           { type: String, required: true },
  department:      { type: String, default: '' },
  location:        { type: String, default: '' },
  type:            { type: String, default: 'Full-time' },
  experience:      { type: String, default: 'Entry Level' },
  salary: {
    min:      { type: Number, default: 0 },
    max:      { type: Number, default: 0 },
    currency: { type: String, default: 'PKR' },
  },
  description:      { type: String, default: '' },
  requirements:     { type: [String], default: [] },
  responsibilities: { type: [String], default: [] },
  benefits:         { type: [String], default: [] },
  skills:           { type: [String], default: [] },
  positions:        { type: Number, default: 1 },
  deadline:         { type: Date },
  isActive:         { type: Boolean, default: true },
  postedBy:         { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

const Job = mongoose.models.Job || mongoose.model('Job', jobSchema);
export default Job;