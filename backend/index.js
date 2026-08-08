import express from 'express';
import cors from 'cors';
import connectDB from './db.js';

const app = express();
const port = 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// Import routes
import AuthRoutes from './Routhes/Auth.js';
app.use('/api/auth', AuthRoutes);

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
