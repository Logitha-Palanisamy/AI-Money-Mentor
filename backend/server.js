import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import routes from './src/api/v1/routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1', routes);

// Root route (IMPORTANT)
app.get('/', (req, res) => {
  console.log("HOME HIT");
  res.send('AI Money Mentor API Running 🚀');
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});