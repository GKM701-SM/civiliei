const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const app = express();

// Middleware
// CORS — allow localhost in dev, restrict to production frontend URL
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.FRONTEND_URL,   // Set this in Render env vars to your Vercel URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (curl, Postman, server-to-server)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('CORS policy violation: origin not allowed'));
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
const dbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/iei_db';
mongoose.connect(dbUri)
  .then(() => {
    console.log('MongoDB Connected...');
    seedAdmin();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Seed default administrator if not present
async function seedAdmin() {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const username = process.env.ADMIN_USERNAME || 'admin';
      const password = process.env.ADMIN_PASSWORD || 'Admin@123';
      
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      const defaultAdmin = new Admin({
        username,
        password: hashedPassword
      });
      
      await defaultAdmin.save();
      console.log(`Default administrator created: Username: ${username}, Password: ${password}`);
    }
  } catch (err) {
    console.error('Error seeding admin user:', err);
  }
}

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/announcements', require('./routes/announcements'));
app.use('/api/events', require('./routes/events'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/awards', require('./routes/awards'));
app.use('/api/panel', require('./routes/panel'));
app.use('/api/join', require('./routes/join'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'IE(I) Portal API is running' });
});

// Port configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
