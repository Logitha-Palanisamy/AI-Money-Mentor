import React from 'react';
import Navbar from '../components/layout/Navbar';
import HealthScore from '../components/dashboard/HealthScore';
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart';
import { ArrowUpRight, ArrowDownRight, IndianRupee } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const { user } = useAuth();
  // We use static Rahul data for the demo
  const mockData = {
    income: 30000,
    expenses: 20000,
    savings: 10000,
    score: 45 // Initially low to show the "From Confused Saver" state
  };

  return (
    <div className="min-h-screen bg-background pl-20 md:pl-64 flex flex-col">
      <Navbar />
      
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full animate-fade-in relative">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>

        <header className="mb-10 relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'Rahul'} 👋</h1>
          <p className="text-textMuted">Here's your financial snapshot for this month.</p>
        </header>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
          <StatCard title="Monthly Income" amount={mockData.income} trend="+2%" icon={<IndianRupee size={20} />} isPositive={true} />
          <StatCard title="Monthly Expenses" amount={mockData.expenses} trend="-5%" icon={<IndianRupee size={20} />} isPositive={false} />
          <StatCard title="Total Savings" amount={mockData.savings} trend="+12%" icon={<IndianRupee size={20} />} isPositive={true} highlight />
        </div>

        {/* Wow Factor: Health Score + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
          <div className="lg:col-span-1">
            <HealthScore initialScore={mockData.score} />
          </div>
          <div className="lg:col-span-2 glass-card p-6 h-[400px] flex flex-col">
            <h3 className="text-xl font-bold mb-6">Income vs Expenses</h3>
            <div className="flex-1 w-full min-h-0">
               <IncomeExpenseChart />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, amount, trend, icon, isPositive, highlight }) => (
  <div className={`glass-card p-6 border ${highlight ? 'border-primary/30 bg-primary/5' : 'border-white/5'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${highlight ? 'bg-primary/20 text-primary' : 'bg-surface text-textMuted'}`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? (highlight ? 'text-primary' : 'text-green-400') : 'text-danger'}`}>
        {trend}
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
      </div>
    </div>
    <p className="text-textMuted font-medium mb-1">{title}</p>
    <h3 className="text-3xl font-bold flex items-center">
      <span className="text-lg text-textMuted mr-1">₹</span>
      {amount.toLocaleString('en-IN')}
    </h3>
  </div>
);

export default DashboardPage;
