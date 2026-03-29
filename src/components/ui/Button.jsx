import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 ring-offset-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-primary to-brand-purple text-white hover:shadow-lg hover:shadow-brand-primary/25 border border-transparent",
    secondary: "glass text-white hover:bg-white/10",
    outline: "border border-brand-primary/50 text-white hover:bg-brand-primary/10",
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
