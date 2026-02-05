import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  className?: string;
  onClick?: () => void;
};

const Button = ({ children, variant = 'primary', className = '', onClick }: ButtonProps) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer";
  const variants = {
    primary: `bg-transparent border border-[#00FFD1] text-[#00FFD1] hover:bg-[#00FFD1] hover:text-black hover:shadow-[0_0_20px_rgba(0,255,209,0.4)]`,
    secondary: `bg-zinc-800 text-white hover:bg-zinc-700`,
    text: `text-zinc-400 hover:text-[#00FFD1]`
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
