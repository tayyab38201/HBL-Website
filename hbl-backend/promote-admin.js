// promote-admin.js
// Usage: node promote-admin.js admin@hbl.com
// Make sure .env is present in the same folder and contains MONGODB_URI

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const emailArg = process.argv[2];
if (!emailArg) {
  console.error('Usage: node promote-admin.js <email>');
  process.exit(1);
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI not set in .env');
  process.exit(1);
}

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: 'user' },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function run() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const result = await User.findOneAndUpdate(
      { email: emailArg },
      { $set: { role: 'admin' } },
      { new: true }
    );

    if (!result) {
      console.log(`No user found with email: ${emailArg}`);
    } else {
      console.log('User promoted to admin:', {
        id: result._id.toString(),
        email: result.email,
        role: result.role,
      });
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();