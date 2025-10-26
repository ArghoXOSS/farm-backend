const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const authRoutes = require('./routes/auth');
const cropRoutes = require('./routes/crops');
const livestockRoutes = require('./routes/livestock');
const inventoryRoutes = require('./routes/inventory');
const financeRoutes = require('./routes/finance');
const authenticateToken = require('./middleware/authMiddleware');


const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Public routes
app.use('/auth', authRoutes);

// Protected test route
app.get('/test', authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.name}, you are authenticated!` });
});

// Protected API routes
app.use('/crops', authenticateToken, cropRoutes);
app.use('/livestock', authenticateToken, livestockRoutes);
app.use('/inventory', authenticateToken, inventoryRoutes);
app.use('/finance', authenticateToken, financeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
