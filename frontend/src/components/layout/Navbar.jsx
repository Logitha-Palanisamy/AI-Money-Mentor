import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Target, TrendingUp, LogOut } from 'lucide-react';

const Navbar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed left-0 top-0 h-full w-20 md:w-64 bg-surface border-r border-white/5 flex flex-col justify-between py-8 transition-all z-50">
      <div>
        <div className="flex items-center gap-3 px-6 mb-12">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-background flex-shrink-0">
            <TrendingUp size={24} />
          </div>
          <span className="font-bold text-lg hidden md:block">MoneyMentor</span>
        </div>

        <div className="flex flex-col gap-2 px-4">
          <NavItem to="/dashboard" icon={<LayoutDashboard size={22} />} label="Overview" />
          <NavItem to="/advisor" icon={<Target size={22} />} label="AI Advisor" />
        </div>
      </div>

      <div className="px-4">
        <div className="mb-6 px-2 hidden md:flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-background uppercase">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-semibold text-sm truncate">{user?.name}</p>
            <p className="text-xs text-textMuted truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-textMuted hover:text-danger transition-colors">
          <LogOut size={22} className="flex-shrink-0" />
          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </nav>
  );
};

const NavItem = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({isActive}) => `flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-white/5 text-textMuted hover:text-text'}`}
  >
    <div className="flex-shrink-0">{icon}</div>
    <span className="hidden md:block">{label}</span>
  </NavLink>
);

export default Navbar;
