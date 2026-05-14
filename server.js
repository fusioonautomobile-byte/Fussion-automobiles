const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const Admin = require('./models/Admin');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fussion-automobiles')
  .then(async () => {
    console.log('MongoDB Connected');

    const existingAdmin = await Admin.findOne();
    if (!existingAdmin) {
      const admin = new Admin({
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        businessName: process.env.BUSINESS_NAME || 'Fussion Automobiles',
        contact: {
          phone: process.env.CONTACT_PHONE || '+91 8368857101',
          whatsapp: process.env.WHATSAPP_NUMBER || '+91 9097037368',
          email: process.env.CONTACT_EMAIL || 'fussionautomobiles@gmail.com',
          address: process.env.CONTACT_ADDRESS || 'Parol Restaurant, Nayasarai Ring Road'
        }
      });

      await admin.save();
      console.log('Default admin account created');
    }
  })
  .catch(err => console.log('MongoDB Connection Error:', err));

// Routes
app.use('/api/cars', require('./routes/cars'));
app.use('/api/inquiries', require('./routes/inquiries'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/analytics', require('./routes/analytics'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
