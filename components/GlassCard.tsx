import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'panel' | 'card';
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', variant = 'card', onClick }) => {
  const baseStyles = "backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(17,212,131,0.05)] transition-all duration-300";
  
  const variants = {
    panel: "bg-white/65",
    card: "bg-gradient-to-br from-white/80 to-white/40"
  };

  return (
    <div 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className} ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}`}
    >
      {children}
    </div>
  );
};