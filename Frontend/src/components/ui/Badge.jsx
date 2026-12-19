import React from 'react';

const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-navy-700 text-gray-200 border border-navy-600',
    brand: 'bg-electric-400/15 text-electric-400 border border-electric-400/35',
    category: 'bg-blue-500/15 text-blue-300 border border-blue-500/35',
    combo: 'bg-crimson-500/20 text-red-200 border border-crimson-500/40',
    success: 'bg-green-500/15 text-green-300 border border-green-500/35',
    warning: 'bg-amber-500/15 text-amber-300 border border-amber-500/35',
    price: 'bg-crimson-500 text-white border border-crimson-400/60',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
