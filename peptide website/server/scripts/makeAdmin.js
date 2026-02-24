const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function makeAdmin(email) {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const user = await User.findOneAndUpdate(
      { email },
      { role: 'admin' },
      { new: true }
    );

    if (!user) {
      console.log(`User with email ${email} not found`);
      process.exit(1);
    }

    console.log(`✓ User ${email} is now an admin!`);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

const email = process.argv[2];
if (!email) {
  console.log('Usage: node scripts/makeAdmin.js <email>');
  console.log('Example: node scripts/makeAdmin.js user@example.com');
  process.exit(1);
}

makeAdmin(email);
