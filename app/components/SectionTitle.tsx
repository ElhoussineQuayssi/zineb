import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SectionTitleProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  subtitle?: string;
  center?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  icon: Icon,
  subtitle,
  center = true,
}) => {
  const containerClass = center ? 'text-center' : '';
  
  return (
    <div className={`mb-12 ${containerClass}`}>
      <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''} mb-3`}>
        {Icon && (
          <Icon className="w-6 h-6 text-[#e9b9b1]" strokeWidth={1.5} aria-hidden="true" />
        )}
        <h2 className="text-2xl sm:text-3xl font-light italic text-[#3d2f2b]">
          {children}
        </h2>
        {Icon && (
          <Icon className="w-6 h-6 text-[#e9b9b1]" strokeWidth={1.5} aria-hidden="true" />
        )}
      </div>
      {subtitle && (
        <p className="text-sm text-[#9b7b6f] mt-2">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionTitle;
