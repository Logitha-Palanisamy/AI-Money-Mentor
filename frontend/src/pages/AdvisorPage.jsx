import React from 'react';
import Navbar from '../components/layout/Navbar';
import AdvisorPanel from '../components/ai-advisor/AdvisorPanel';

const AdvisorPage = () => {
  return (
    <div className="min-h-screen bg-background pl-20 md:pl-64 flex flex-col">
      <Navbar />
      
      <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full animate-fade-in relative">
        <header className="mb-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-blue-400 font-medium text-sm mb-4">
            AI Intelligent Planner
          </div>
          <h1 className="text-4xl font-bold mb-4">Your Personalized Wealth Plan</h1>
          <p className="text-textMuted max-w-xl mx-auto">
            Our AI has analyzed your 30k income and 20k expenses. Here is your mathematically perfect roadmap to financial freedom based on Indian tax laws and inflation.
          </p>
        </header>

        <AdvisorPanel />
      </main>
    </div>
  );
};

export default AdvisorPage;
