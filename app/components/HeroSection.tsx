import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Timeline from './Timeline';

interface HeroSectionProps {
  lang: 'ar' | 'fr' | 'en';
  translations: Record<string, string>;
  storyMoments: any;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  translations: t,
  storyMoments,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-text', { opacity: 0, y: 50 });
      gsap.set('.hero-line', { scaleX: 0 });
      gsap.to('.hero-text', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
      });
      gsap.to('.hero-line', {
        scaleX: 1,
        duration: 1.5,
        ease: 'power2.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6 py-16 sm:py-20"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/4 -top-10 sm:top-20 h-60 sm:h-72 w-60 sm:w-72 rounded-full bg-[#f6d8d5]/40 blur-3xl" />
        <div className="absolute right-1/4 -top-5 sm:top-40 h-48 sm:h-60 w-48 sm:w-60 rounded-full bg-[#f1e3d3]/50 blur-3xl" />
        <div className="absolute bottom-20 left-1/3 h-64 sm:h-80 w-64 sm:w-80 rounded-full bg-[#dbe6d5]/40 blur-3xl" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 w-full max-w-4xl text-center">
        <p className="hero-text text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[#b08e80]">
          Elhoussine & Zineb
        </p>
        <h1 className="hero-text mt-4 text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-light italic leading-tight">
          {t.heroSubtitle}
        </h1>
        <div className="hero-line mx-auto mt-6 h-0.5 w-24 bg-[#e9b9b1]" />

        {/* Timeline - embedded here */}
        <div className="mt-16 sm:mt-20">
          <Timeline sections={storyMoments} />
        </div>

        {/* CTA Button */}
        <div className="hero-text mt-12 flex justify-center">
          <button
            onClick={() => {
              const countdownSection = document.getElementById('countdown-section');
              if (countdownSection) {
                countdownSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="group rounded-full bg-[#3d2f2b] px-6 sm:px-8 py-3 text-xs sm:text-sm font-medium text-white transition duration-300 hover:bg-[#4a3832] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#e9b9b1] focus:ring-offset-2"
            aria-label="Scroll to countdown section"
          >
            {t.heroCta} ↓
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-10 animate-bounce text-[#9b7b6f]">
        <span className="text-xs uppercase tracking-widest">{t.scrollDown}</span>
      </div>
    </section>
  );
};

export default HeroSection;
