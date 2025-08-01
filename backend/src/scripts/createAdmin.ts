import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User from '../models/User'; 

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);

    const password = 'admin123';
    const passwordHash = await bcrypt.hash(password, 10);

    const admin = new User({
      email: 'admin@example.com',
      passwordHash,
      role: 'Admin'
    });

    await admin.save();
    console.log('✅ Admin user created!');
    process.exit();
  } catch (err) {
    console.error('❌ Error creating admin:', err);
    process.exit(1);
  }
};

createAdmin();
