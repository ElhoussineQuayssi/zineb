import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Heart } from 'lucide-react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import InteractiveCard from './InteractiveCard';

interface CountdownSectionProps {
  countdown: {
    isPast: boolean;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  translations: Record<string, string>;
  weddingDate: Date;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  countdown,
  translations: t,
  weddingDate,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.countdown-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '#countdown-section',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const countdownItems = [
    { label: t.days, value: countdown.days },
    { label: t.hours, value: countdown.hours },
    { label: t.minutes, value: countdown.minutes },
    { label: t.seconds, value: countdown.seconds },
  ];

  return (
    <Section
      ref={sectionRef}
      id="countdown-section"
      backgroundGradient="light"
      className="py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto">
        <SectionTitle icon={Heart}>{t.countdownLabel}</SectionTitle>

        {/* Countdown cards grid */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
          {countdownItems.map((item) => (
            <InteractiveCard
              key={item.label}
              className="countdown-card flex flex-col items-center justify-center min-w-[100px] sm:min-w-[120px]"
              hover="lift"
            >
              <p className="text-3xl sm:text-4xl font-light text-[#3d2f2b]">
                {String(item.value).padStart(2, '0')}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#9b7b6f]">
                {item.label}
              </p>
            </InteractiveCard>
          ))}
        </div>

        {/* Wedding date display */}
        <div className="flex items-center justify-center gap-2 text-sm text-[#9b7b6f]">
          <Calendar className="w-4 h-4" />
          <span>{t.targetDate}</span>
          <span className="font-medium text-[#3d2f2b]">
            {weddingDate.toLocaleDateString(
              undefined,
              { year: 'numeric', month: 'long', day: 'numeric' }
            )}
          </span>
        </div>
      </div>
    </Section>
  );
};

export default CountdownSection;
