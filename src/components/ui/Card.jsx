import React from 'react';

export function Card({ children, className = '', hover = true, ...props }) {
  const hoverStyles = hover ? "transition-all duration-300 hover:shadow-xl hover:shadow-brand-primary/10 hover:-translate-y-1" : "";
  
  return (
    <div 
      className={`glass-card p-6 ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
