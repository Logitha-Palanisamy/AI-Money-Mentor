import express from 'express';
import { generatePlan } from '../../controllers/planController.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'API v1 working ✅' });
});

router.post('/plan', generatePlan);

export default router;