import React, { useEffect, useState } from 'react';
import { Target } from 'lucide-react';

const HealthScore = ({ initialScore }) => {
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Animate the score counting up on mount
    let startTime;
    const duration = 1500; // 1.5s animation

    const animate = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setScore(Math.floor(easeProgress * initialScore));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [initialScore]);

  // Determine color and emoji based on score
  const getStatusInfo = (s) => {
    if (s >= 80) return { color: '#00d084', text: 'Excellent', emoji: '🌟', glow: 'rgba(0, 208, 132, 0.4)' }; // primary
    if (s >= 50) return { color: '#fbbf24', text: 'Needs Work', emoji: '📉', glow: 'rgba(251, 191, 36, 0.4)' }; // amber-400
    return { color: '#ef4444', text: 'Critical', emoji: '🚨', glow: 'rgba(239, 68, 68, 0.4)' }; // danger
  };

  const { color, text, emoji, glow } = getStatusInfo(score);
  
  // SVG Circle Mathematics
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="glass-card p-6 h-[400px] flex flex-col items-center justify-center relative overflow-hidden group">
      {/* Background ambient glow matching the score */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[60px] transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: glow }}
      ></div>

      <div className="absolute top-4 left-4 flex items-center gap-2 text-textMuted text-sm font-semibold uppercase tracking-wider">
        <Target size={16} className="text-primary" /> Health Score
      </div>

      <div className="relative flex items-center justify-center z-10 scale-110 mt-4 group-hover:scale-110 transition-transform duration-500">
        <svg 
          className="transform -rotate-90 w-56 h-56"
        >
          {/* Background Track */}
          <circle
            cx="112"
            cy="112"
            r={radius}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="16"
            fill="none"
          />
          {/* Animated Progress */}
          <circle
            cx="112"
            cy="112"
            r={radius}
            stroke={color}
            strokeWidth="16"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
            style={{ 
              filter: `drop-shadow(0 0 10px ${color})` 
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute flex flex-col items-center justify-center bg-surface/50 backdrop-blur-sm rounded-full w-36 h-36 border border-white/5 shadow-inner">
          <span className="text-5xl font-black tabular-nums tracking-tighter" style={{ color: color }}>
            {score}
          </span>
          <span className="text-2xl mt-1 animate-bounce" style={{animationDuration: '2s'}}>
            {emoji}
          </span>
        </div>
      </div>

      <div className="mt-8 relative z-10 text-center flex flex-col items-center animate-fade-in" style={{animationDelay: '1s', animationFillMode: 'both'}}>
        <h3 className="text-xl font-bold mb-1" style={{ color: color }}>{text}</h3>
        <p className="text-sm text-textMuted px-4 max-w-[250px]">
          {score < 50 
            ? "Your expenses are eating your income. Let's fix this." 
            : score < 80 
            ? "You are saving, but money is sitting idle. Let's invest it."
            : "Perfect! Your money is working hard for you."}
        </p>
      </div>
    </div>
  );
};

export default HealthScore;
