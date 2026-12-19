
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 5000;

// Check environment variables
console.log('Environment loaded:', !!process.env.MONGO_URI);

console.log(
  'Mongo URI starts correctly:',
  process.env.MONGO_URI?.startsWith('mongodb+srv://')
);

connectDB()
  .then(() => {
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start:', err.message);
    process.exit(1);
  });
