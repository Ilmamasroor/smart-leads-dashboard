import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';
import Lead from './models/Lead';

dotenv.config();

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI as string);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Lead.deleteMany({});

  // Create users
  const admin = await User.create({
    name: 'Ilma Masroor',
    email: 'ilma@test.com',
    password: '123456',
    role: 'admin',
  });

  const sales1 = await User.create({
    name: 'Rahul Sharma',
    email: 'rahul@test.com',
    password: '123456',
    role: 'sales',
  });

  const sales2 = await User.create({
    name: 'Priya Singh',
    email: 'priya@test.com',
    password: '123456',
    role: 'sales',
  });

  console.log('Users created');

  // Create leads
  const leads = [
    { name: 'Rahul Mehta', email: 'rahul.mehta@gmail.com', status: 'New', source: 'Website', createdBy: admin._id },
    { name: 'Priya Patel', email: 'priya.patel@gmail.com', status: 'Contacted', source: 'Instagram', createdBy: admin._id },
    { name: 'Amit Kumar', email: 'amit.kumar@gmail.com', status: 'Qualified', source: 'Referral', createdBy: sales1._id },
    { name: 'Sneha Joshi', email: 'sneha.joshi@gmail.com', status: 'Lost', source: 'Website', createdBy: sales1._id },
    { name: 'Vikram Singh', email: 'vikram.singh@gmail.com', status: 'New', source: 'Instagram', createdBy: sales2._id },
    { name: 'Anjali Gupta', email: 'anjali.gupta@gmail.com', status: 'Contacted', source: 'Referral', createdBy: admin._id },
    { name: 'Rohan Verma', email: 'rohan.verma@gmail.com', status: 'Qualified', source: 'Website', createdBy: sales2._id },
    { name: 'Pooja Sharma', email: 'pooja.sharma@gmail.com', status: 'New', source: 'Instagram', createdBy: sales1._id },
    { name: 'Karan Malhotra', email: 'karan.malhotra@gmail.com', status: 'Contacted', source: 'Website', createdBy: admin._id },
    { name: 'Deepa Nair', email: 'deepa.nair@gmail.com', status: 'Lost', source: 'Referral', createdBy: sales2._id },
    { name: 'Arjun Reddy', email: 'arjun.reddy@gmail.com', status: 'New', source: 'Instagram', createdBy: admin._id },
    { name: 'Meera Iyer', email: 'meera.iyer@gmail.com', status: 'Qualified', source: 'Website', createdBy: sales1._id },
    { name: 'Suresh Babu', email: 'suresh.babu@gmail.com', status: 'Contacted', source: 'Referral', createdBy: sales2._id },
    { name: 'Kavya Menon', email: 'kavya.menon@gmail.com', status: 'New', source: 'Website', createdBy: admin._id },
    { name: 'Nikhil Jain', email: 'nikhil.jain@gmail.com', status: 'Lost', source: 'Instagram', createdBy: sales1._id },
  ];

  await Lead.insertMany(leads);
  console.log('15 leads created');
  console.log('Seed completed!');
  console.log('Login with: ilma@test.com / 123456 (admin)');
  console.log('Login with: rahul@test.com / 123456 (sales)');

  process.exit(0);
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});