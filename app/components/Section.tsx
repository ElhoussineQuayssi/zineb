import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  backgroundGradient?: 'light' | 'gradient' | 'none';
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  id,
  backgroundGradient = 'none',
}) => {
  const bgClasses = {
    light: 'bg-gradient-to-b from-[#faf8f5] via-[#f7f1ed] to-[#fff8f5]',
    gradient: 'bg-gradient-to-t from-[#faf8f5] to-transparent',
    none: '',
  };

  return (
    <section
      id={id}
      className={`relative px-4 sm:px-6 py-16 sm:py-24 ${bgClasses[backgroundGradient]} ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {children}
      </div>
    </section>
  );
};

export default Section;
