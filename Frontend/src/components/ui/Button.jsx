import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Tag = 'button',
  ...props
}) => {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer select-none';

  const variants = {
    primary: 'bg-electric-400 text-navy-900 hover:bg-electric-300 shadow-glow-yellow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'border-2 border-electric-400 text-electric-400 hover:bg-electric-400 hover:text-navy-900 hover:-translate-y-0.5 active:translate-y-0',
    white: 'border-2 border-white text-white hover:bg-white hover:text-navy-900 hover:-translate-y-0.5',
    ghost: 'text-electric-400 hover:bg-electric-400/10 hover:-translate-y-0.5',
    danger: 'bg-red-500 text-white hover:bg-red-600 hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <Tag
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Button;

