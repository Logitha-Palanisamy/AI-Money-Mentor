import { createFinancialPlan } from '../services/planService.js';

export const generatePlan = (req, res) => {
  try {
    const { salary, age, risk } = req.body;

    if (!salary) {
      return res.status(400).json({ error: 'Salary is required' });
    }

    const plan = createFinancialPlan({ salary, age, risk });

    res.json(plan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};