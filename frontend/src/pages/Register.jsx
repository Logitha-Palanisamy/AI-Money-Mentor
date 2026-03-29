import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md p-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Join Waitlist</h2>
        <p className="text-textMuted mb-8">We are rolling out invites in batches. Drop your email to get early access.</p>
        <div className="flex flex-col gap-4">
          <input 
            type="email" 
            className="w-full bg-surface border border-white/10 rounded-lg p-3 text-text focus:outline-none focus:border-primary/50 transition" 
            placeholder="Enter your email" 
          />
          <button className="w-full bg-primary text-background font-bold py-3 rounded-lg hover:bg-primaryHover transition">
            Join Now
          </button>
        </div>
        <button onClick={() => navigate('/login')} className="mt-6 text-sm text-primary hover:underline">
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default Register;
