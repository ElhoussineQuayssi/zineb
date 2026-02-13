import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import SeparatorLine from './SeparatorLine';
import InteractiveCard from './InteractiveCard';

interface LetterSectionProps {
  lang: 'ar' | 'fr' | 'en';
  letterText: string;
  translations: Record<string, string>;
}

export const LetterSection: React.FC<LetterSectionProps> = ({
  lang,
  letterText,
  translations: t,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.letter-line').forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const paragraphs = letterText.split('\n\n').filter((p) => p.trim());

  return (
    <Section
      ref={sectionRef}
      id="letter-section"
      className="py-16 sm:py-24"
    >
      <div className="max-w-3xl mx-auto">
        <SectionTitle icon={Heart}>{t.loveLetterTitle}</SectionTitle>

        <InteractiveCard hover="shadow" className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="letter-line text-base sm:text-lg leading-relaxed text-[#6f5a52] whitespace-pre-wrap"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </InteractiveCard>

        {/* Signature separator */}
        <SeparatorLine className="mt-10" />
      </div>
    </Section>
  );
};

export default LetterSection;
