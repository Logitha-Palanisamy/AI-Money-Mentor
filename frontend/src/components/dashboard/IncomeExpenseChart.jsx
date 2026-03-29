import React, { PureComponent } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', income: 30000, expenses: 18000 },
  { name: 'Feb', income: 30000, expenses: 19500 },
  { name: 'Mar', income: 30000, expenses: 22000 },
  { name: 'Apr', income: 30000, expenses: 20000 },
  { name: 'May', income: 30000, expenses: 21000 },
  { name: 'Jun', income: 30000, expenses: 25000 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-white/10 text-sm">
        <p className="font-bold mb-2">{label}</p>
        <p className="text-primary mb-1">Income: ₹{payload[0].value.toLocaleString('en-IN')}</p>
        <p className="text-danger">Expenses: ₹{payload[1].value.toLocaleString('en-IN')}</p>
      </div>
    );
  }
  return null;
};

const IncomeExpenseChart = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00d084" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#00d084" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis 
          dataKey="name" 
          stroke="#9ca3af" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
          dy={10}
        />
        <YAxis 
          stroke="#9ca3af" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
          tickFormatter={(value) => `₹${value/1000}k`}
          dx={-10}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area 
          type="monotone" 
          dataKey="income" 
          stroke="#00d084" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorIncome)" 
          activeDot={{ r: 6, fill: '#00d084', stroke: '#fff', strokeWidth: 2 }}
        />
        <Area 
          type="monotone" 
          dataKey="expenses" 
          stroke="#ef4444" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorExpenses)" 
          activeDot={{ r: 6, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default IncomeExpenseChart;
