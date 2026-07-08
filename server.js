const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const projectRoutes = require('./routes/projects');
const contactRoutes = require('./routes/contact');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Backend API Routes
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// Explicitly serve frontend files to keep backend source files secure
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});
app.get('/script.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'script.js'));
});
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Handle 404
app.use((req, res, next) => {
  if (req.accepts('html')) {
    res.status(404).sendFile(path.join(__dirname, 'index.html')); // Fallback to index.html for SPAs
    return;
  }
  res.status(404).json({ error: 'Not Found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\x1b[36m%s\x1b[0m`, `🚀 Server running on port ${PORT}`);
  console.log(`\x1b[36m%s\x1b[0m`, `💻 Frontend: http://localhost:${PORT}`);
  console.log(`\x1b[36m%s\x1b[0m`, `📡 Backend API: http://localhost:${PORT}/api`);
});
