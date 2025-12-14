import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyle = "px-8 py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-neuro-teal text-white shadow-lg hover:bg-neuro-accent hover:shadow-neuro-teal/30",
    secondary: "bg-white text-neuro-dark shadow-md hover:bg-gray-50",
    outline: "border border-neuro-teal text-neuro-teal hover:bg-neuro-teal/5"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;