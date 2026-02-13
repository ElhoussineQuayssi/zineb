import React from 'react';

interface SeparatorLineProps {
  withDiamond?: boolean;
  className?: string;
}

export const SeparatorLine: React.FC<SeparatorLineProps> = ({
  withDiamond = true,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-center gap-3 my-8 ${className}`}>
      <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-[#e9b9b1] to-transparent" />
      {withDiamond && (
        <div className="w-2 h-2 bg-[#e9b9b1] rotate-45 flex-shrink-0" />
      )}
      <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-[#e9b9b1] to-transparent" />
    </div>
  );
};

export default SeparatorLine;
