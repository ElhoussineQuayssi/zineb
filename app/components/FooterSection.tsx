import React from 'react';
import { Heart } from 'lucide-react';

interface FooterSectionProps {
  translations: Record<string, string>;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  translations: t,
}) => {
  return (
    <footer className="relative px-4 sm:px-6 py-12 sm:py-16 text-center bg-gradient-to-t from-[#faf8f5] to-transparent">
      <div className="max-w-4xl mx-auto">
        <p className="text-base sm:text-lg italic text-[#9b7b6f] mb-3">
          {t.footer}
        </p>
        <div className="flex items-center justify-center gap-2 text-sm sm:text-base uppercase tracking-widest text-[#b08e80]">
          <span>Elhoussine</span>
          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#e9b9b1] fill-[#e9b9b1]" />
          <span>Zineb</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
