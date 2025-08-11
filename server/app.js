// server/app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// ✅ Manual Test Route — Remove later
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

// ✅ Mount Applications Route
const applicationRoutes = require('./routes/applications');
app.use('/api/applications', applicationRoutes);

// ✅ Fallback to index.html (for SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`🔧 Test API: http://localhost:${PORT}/api/test`);
});