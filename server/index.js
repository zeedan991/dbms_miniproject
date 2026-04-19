const express  = require('express');
const cors     = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/members',      require('./routes/members'));
app.use('/api/trainers',     require('./routes/trainers'));
app.use('/api/plans',        require('./routes/plans'));
app.use('/api/enrollments',  require('./routes/enrollments'));
app.use('/api/payments',     require('./routes/payments'));
app.use('/api/attendance',   require('./routes/attendance'));
app.use('/api/equipment',    require('./routes/equipment'));
app.use('/api/workouts',     require('./routes/workouts'));
app.use('/api/dashboard',    require('./routes/dashboard'));

// Health check
app.get('/', (req, res) => res.json({ message: 'Gym Management API running ✅' }));

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
