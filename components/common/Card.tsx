
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-slate-800/60 backdrop-blur-lg rounded-xl border border-slate-700/50 shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
