import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ShieldCheck, TrendingUp, Brain, ArrowRight } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleDemoClick = () => {
    // Fake login as Rahul
    login({
      id: "rahul_123",
      name: "Rahul",
      email: "demo@aimoneymentor.com",
      role: "demo"
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse-slow" style={{animationDelay: '1.5s'}}></div>

      {/* Navbar placeholder */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-background">
            <TrendingUp size={20} />
          </div>
          AI Money Mentor
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/login')} className="px-5 py-2 rounded-full font-medium hover:bg-white/5 transition">
            Login
          </button>
          <button className="px-5 py-2 rounded-full bg-primary text-background font-bold hover:bg-primaryHover transition">
            Join Waitlist
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-24 pb-16 px-4 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-slide-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Unstop ET GEN Hackathon Submission
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up" style={{animationDelay: '0.1s'}}>
          From Confused Saver <br />
          <span className="text-gradient">To Confident Investor.</span>
        </h1>
        
        <p className="text-xl text-textMuted mb-12 max-w-2xl animate-slide-up" style={{animationDelay: '0.2s'}}>
          Your personal AI-powered financial advisor designed specifically for Indians. We analyze, optimize, and grow your wealth automatically.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{animationDelay: '0.3s'}}>
          <button 
            onClick={handleDemoClick}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-background font-bold text-lg hover:bg-primaryHover transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,208,132,0.3)]"
          >
            Try Demo as Rahul <ArrowRight size={20} />
          </button>
        </div>
      </main>

      {/* Features Showcase */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 pb-32 grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Brain className="text-primary" size={32} />}
          title="AI Intelligent Planner"
          desc="Trained on Indian finance rules (50-30-20, SIPs, ELSS). Gets you exact numbers, not generic advice."
        />
        <FeatureCard 
          icon={<TrendingUp className="text-secondary" size={32} />}
          title="Money Health Score"
          desc="Instantly know where you stand. Watch your score rise as you follow our step-by-step guidance."
          delay="0.1s"
        />
        <FeatureCard 
          icon={<ShieldCheck className="text-purple-400" size={32} />}
          title="Bank-Level Security"
          desc="Your financial data is encrypted and never shared. We make money when you make money."
          delay="0.2s"
        />
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, delay = '0s' }) => (
  <div 
    className="glass-card p-8 flex flex-col items-start text-left animate-slide-up"
    style={{ animationDelay: delay }}
  >
    <div className="w-14 h-14 rounded-xl bg-surface/80 flex items-center justify-center mb-6 border border-white/5">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-textMuted leading-relaxed">{desc}</p>
  </div>
);

export default Home;
