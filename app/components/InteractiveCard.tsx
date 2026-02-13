import React from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: 'scale' | 'shadow' | 'lift' | 'none';
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  hover = 'scale',
}) => {
  const hoverClasses = {
    scale: 'hover:scale-105 hover:shadow-xl',
    shadow: 'hover:shadow-2xl',
    lift: 'hover:-translate-y-1 hover:shadow-xl',
    none: '',
  };

  return (
    <div
      className={`
        rounded-2xl bg-white p-6 sm:p-8 shadow-lg
        transition-all duration-300 ease-out
        ${hoverClasses[hover]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default InteractiveCard;
