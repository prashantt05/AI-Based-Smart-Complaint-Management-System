import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const importAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@smartresolve.com' });

    if (adminExists) {
      console.log('Admin already exists!');
      process.exit();
    }

    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@smartresolve.com',
      password: 'adminpassword123',
      role: 'admin',
    });

    console.log(`Admin Created Successfully!`);
    console.log(`Email: ${adminUser.email}`);
    console.log(`Password: adminpassword123`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importAdmin();
