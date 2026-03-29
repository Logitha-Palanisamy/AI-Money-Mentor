import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    login({
      id: "rahul_123",
      name: "Rahul",
      email: email || "demo@aimoneymentor.com",
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md p-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-[40px]"></div>
        <h2 className="text-3xl font-bold mb-6">Welcome Back</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4 relative z-10">
          <div>
            <label className="block text-sm font-medium text-textMuted mb-2">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface border border-white/10 rounded-lg p-3 text-text focus:outline-none focus:border-primary/50 transition" 
              placeholder="demo@aimoneymentor.com" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textMuted mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface border border-white/10 rounded-lg p-3 text-text focus:outline-none focus:border-primary/50 transition" 
              placeholder="••••••••" 
            />
          </div>
          <button type="submit" className="w-full bg-primary text-background font-bold py-3 rounded-lg hover:bg-primaryHover transition mt-4">
            Sign In
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-textMuted">
          <p>Don't have an account? <span className="text-primary cursor-pointer hover:underline" onClick={() => navigate('/register')}>Sign up</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
