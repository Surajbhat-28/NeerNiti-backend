const express = require('express');
const cors = require('cors');

const groundwaterRoutes = require('./routes/groundwater');
const alertRoutes = require('./routes/alerts');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'https://neer-nitifrontend.vercel.app']
}));
app.use(express.json());

// Routes
app.use('/api/groundwater', groundwaterRoutes);
app.use('/api/alerts', alertRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'NeerNiti API is running' });
});

app.listen(PORT, () => {
  console.log(`NeerNiti backend running on http://localhost:${PORT}`);
});
