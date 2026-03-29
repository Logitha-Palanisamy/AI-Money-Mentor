import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const createFinancialPlan = async ({ salary, age = 25, risk = 'medium' }) => {

  let sipRatio = 0.2;
  if (risk === 'high') sipRatio = 0.3;
  if (risk === 'low') sipRatio = 0.1;

  const plan = {
    income: salary,
    age,
    risk,
    allocation: {
      SIP: Math.round(salary * sipRatio),
      Savings: Math.round(salary * 0.2),
      Expenses: Math.round(salary * 0.5)
    }
  };

  // 🤖 AI Advice
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Give financial advice for salary ₹${salary}, age ${age}, risk ${risk}`
      }
    ]
  });

  plan.aiAdvice = response.choices[0].message.content;

  return plan;
};