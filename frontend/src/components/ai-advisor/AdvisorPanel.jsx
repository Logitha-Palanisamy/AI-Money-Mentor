import React from 'react';
import { Target, TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';

const AdvisorPanel = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Step 1: Savings Division */}
      <div className="glass-card p-8 border-l-4 border-l-primary">
        <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black">1</div>
          Optimize your ₹10,000 Surplus
        </h3>
        <p className="text-textMuted mb-6">Currently, your ₹10k savings is sitting idle in a savings account losing value to 6% inflation. Here is the exact breakdown of where it should go starting this month:</p>
        
        <div className="grid md:grid-cols-3 gap-4">
          <PlanCard 
            title="Equity Mutual Funds (SIP)"
            amount={5000}
            desc="Invest in Nifty 50 Index Fund for long-term wealth creation. Expected return: ~12%."
            icon={<TrendingUp className="text-primary" />}
          />
          <PlanCard 
            title="Emergency Fund (RD/FD)"
            amount={3000}
            desc="Build a ₹1.2L safety net taking 40 months. Highly liquid, no risk."
            icon={<ShieldCheck className="text-secondary" />}
          />
          <PlanCard 
            title="Guilt-free Spending"
            amount={2000}
            desc="Reward yourself. Financial discipline requires sustainability."
            icon={<Target className="text-purple-400" />}
          />
        </div>
      </div>

      {/* Step 2: Actionable Plan */}
      <div className="glass-card p-8 border-l-4 border-l-secondary">
        <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-black">2</div>
          Action Checklist
        </h3>
        <ul className="space-y-4">
          <ActionItem text="Set up a standing instruction for ₹5,000 SIP on the 5th of every month." />
          <ActionItem text="Open a Recurring Deposit (RD) for ₹3,000 linked to your salary account." />
          <ActionItem text="Move your existing ₹50,000 savings into a liquid mutual fund to get 7% returns instead of 3%." />
          <ActionItem text="Audit your ₹20,000 expenses. The AI spotted high dining-out frequency. Cut by 10% to boost SIPs." />
        </ul>
      </div>

      {/* Step 3: FIRE Projection */}
      <div className="glass-card p-8 bg-gradient-to-br from-surface to-primary/5">
        <h3 className="text-2xl font-black text-white mb-2 text-center text-gradient">Your Wealth Projection</h3>
        <p className="text-textMuted text-center mb-8">If you follow this exact plan for 15 years.</p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center">
          <div>
            <p className="text-sm font-medium text-textMuted uppercase tracking-wider mb-2">Total Invested</p>
            <p className="text-3xl font-bold">₹9.00 L</p>
          </div>
          <div className="w-12 h-[2px] bg-white/10 hidden md:block"></div>
          <div>
            <p className="text-sm font-medium text-textMuted uppercase tracking-wider mb-2">Est. Returns</p>
            <p className="text-3xl font-bold text-primary">+ ₹16.22 L</p>
          </div>
          <div className="w-12 h-[2px] bg-white/10 hidden md:block"></div>
          <div>
            <p className="text-sm font-medium text-textMuted uppercase tracking-wider mb-2">Total Value</p>
            <p className="text-4xl font-black text-white">₹25.22 L</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PlanCard = ({ title, amount, desc, icon }) => (
  <div className="bg-surface border border-white/5 rounded-xl p-5 hover:border-white/20 transition cursor-default">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-background rounded-lg">{icon}</div>
      <h4 className="font-bold text-lg">₹{amount.toLocaleString('en-IN')}</h4>
    </div>
    <h5 className="font-semibold text-text mb-2">{title}</h5>
    <p className="text-sm text-textMuted leading-relaxed">{desc}</p>
  </div>
);

const ActionItem = ({ text }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 className="text-primary mt-0.5 flex-shrink-0" size={20} />
    <span className="text-text/90 leading-relaxed">{text}</span>
  </li>
);

export default AdvisorPanel;
