'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
  color: string;
}

interface TimelineSection {
  title: string;
  items: TimelineItem[];
}

interface TimelineProps {
  sections: TimelineSection[];
}

const Timeline: React.FC<TimelineProps> = ({ sections }) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Flatten sections with header markers
  const flattenedItems = sections.flatMap((section, sectionIndex) => [
    { isHeader: true, sectionIndex, title: section.title, id: `header-${sectionIndex}` } as any,
    ...section.items.map((item, itemIndex) => ({ ...item, isHeader: false, sectionIndex, itemIndex, id: `item-${sectionIndex}-${itemIndex}` })),
  ]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the timeline spine
      gsap.fromTo(
        '.timeline-spine',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 2.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: 1,
          },
        }
      );

      // Animate section headers
      gsap.utils.toArray<HTMLElement>('.timeline-section-header').forEach((header) => {
        gsap.fromTo(
          header,
          {
            opacity: 0,
            y: -20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
            },
          }
        );
      });

      // Animate section separators
      gsap.utils.toArray<HTMLElement>('.timeline-separator-line').forEach((line) => {
        gsap.fromTo(
          line,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: line.closest('.timeline-separator'),
              start: 'top 85%',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.timeline-separator-diamond').forEach((diamond) => {
        gsap.fromTo(
          diamond,
          {
            opacity: 0,
            scale: 0,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: diamond.closest('.timeline-separator'),
              start: 'top 85%',
            },
          }
        );
      });

      // Animate timeline items
      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item, index) => {
        const isLeft = index % 2 === 0;
        
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: isLeft ? -60 : 60,
            scale: 0.9,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        );

        // Animate the node
        gsap.fromTo(
          item.querySelector('.timeline-node'),
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: item,
              start: 'top 75%',
            },
          }
        );
      });

      // Animate spine dots
      gsap.utils.toArray<HTMLElement>('.timeline-dot').forEach((dot, index) => {
        gsap.fromTo(
          dot,
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            delay: index * 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 50%',
            },
          }
        );
      });

      // Animate date badges
      gsap.utils.toArray<HTMLElement>('.timeline-date-badge').forEach((badge) => {
        gsap.fromTo(
          badge,
          {
            opacity: 0,
            y: 10,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: badge.closest('.timeline-item'),
              start: 'top 75%',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="timeline-container relative px-4 sm:px-6 py-12 sm:py-20">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-1/4 h-48 sm:h-64 w-48 sm:w-64 rounded-full bg-[#f6d8d5]/20 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-56 sm:h-72 w-56 sm:w-72 rounded-full bg-[#f1e3d3]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Timeline header */}
        <div className="mb-12 sm:mb-20 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light italic text-[#3d2f2b]">
            Our Timeline
          </h2>
          <div className="mx-auto mt-3 sm:mt-4 h-1 w-16 bg-[#e9b9b1]" />
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#9b7b6f]">
            A journey through our most cherished moments
          </p>
        </div>

        {/* Timeline content */}
        <div className="relative">
          {/* Central spine - hidden on mobile, visible on sm and up */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-[#e9b9b1]/30 via-[#e9b9b1] to-[#e9b9b1]/30">
            {/* Animated spine */}
            <div className="timeline-spine absolute inset-0 w-full origin-top bg-gradient-to-b from-[#e9b9b1] to-[#d4968b] shadow-lg" style={{ transformOrigin: 'top' }} />
          </div>

          {/* Timeline dots on spine - only for items, not headers */}
          {flattenedItems
            .filter((item) => !item.isHeader)
            .map((_, index) => {
              const totalItems = flattenedItems.filter((item) => !item.isHeader).length;
              return (
                <div
                  key={`dot-${index}`}
                  className="timeline-dot absolute left-1/2 h-4 w-4 -translate-x-1/2 transform rounded-full bg-white shadow-lg"
                  style={{
                    top: `${(index / (totalItems - 1)) * 100}%`,
                    border: '3px solid #e9b9b1',
                  }}
                />
              );
            })}

          {/* Timeline items with section headers */}
          <div className="relative space-y-24">
            {flattenedItems.map((item, globalIndex) => {
              if (item.isHeader) {
                return (
                  <div key={item.id} className="timeline-section-header-container">
                    {/* Section Header */}
                    <div className="timeline-section-header relative py-8 sm:py-12 text-center">
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-light italic text-[#3d2f2b]">
                        {item.title}
                      </h3>
                    </div>

                    {/* Decorative Separator */}
                    <div className="timeline-separator relative flex items-center justify-center py-6 sm:py-8">
                      <div className="timeline-separator-line absolute left-1/2 top-1/2 w-24 sm:w-32 h-0.5 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#e9b9b1] to-transparent" />
                      <div className="timeline-separator-diamond absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 bg-[#e9b9b1] rotate-45 shadow-md" style={{ opacity: 1 }} />
                    </div>
                  </div>
                );
              }

              const isLeft = item.itemIndex % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="timeline-item group"
                >
                  {/* Mobile: single column, Desktop: alternating two-column */}
                  <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 ${isLeft ? 'sm:flex-row-reverse' : ''}`}>
                    {/* Content side - full width on mobile, half width on desktop */}
                    <div className="w-full sm:w-5/12">
                      <div
                        className="relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
                        style={{
                          backgroundColor: item.color,
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                        }}
                      >
                        {/* Corner accent */}
                        <div
                          className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-20"
                          style={{ backgroundColor: '#e9b9b1' }}
                        />

                        {/* Date badge */}
                        <div className="timeline-date-badge mb-4 inline-block rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#e9b9b1] shadow-md">
                          {item.date}
                        </div>

                        {/* Content */}
                        <h3 className="relative z-10 text-xl sm:text-2xl font-semibold text-[#3d2f2b]">
                          {item.title}
                        </h3>
                        <p className="relative z-10 mt-3 sm:mt-4 text-sm sm:text-base text-[#6f5a52] leading-relaxed">
                          {item.description}
                        </p>

                        {/* Bottom accent line */}
                        <div className="absolute bottom-0 left-0 h-1 w-12 bg-gradient-to-r from-[#e9b9b1] to-transparent opacity-50" />
                      </div>
                    </div>

                    {/* Timeline node - centered on mobile, right position on desktop */}
                    <div className="hidden sm:flex sm:w-2/12 items-center justify-center">
                      <div className="timeline-node relative flex h-12 w-12 items-center justify-center">
                        {/* Outer glow */}
                        <div className="absolute inset-0 rounded-full bg-[#e9b9b1] opacity-20 blur-lg group-hover:opacity-40 transition-all duration-300" />

                        {/* Main node */}
                        <div
                          className="relative h-8 w-8 rounded-full shadow-lg border-4 border-white transition-all duration-300 group-hover:scale-125"
                          style={{ backgroundColor: item.color }}
                        />

                        {/* Center dot */}
                        <div className="absolute inset-2 rounded-full bg-[#e9b9b1]" />
                      </div>
                    </div>

                    {/* Empty space for alignment - hidden on mobile */}
                    <div className="hidden sm:block sm:w-5/12" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline footer */}
        <div className="mt-16 sm:mt-24 text-center">
          <p className="text-sm sm:text-base text-[#9b7b6f] italic">
            Each moment brings us closer to our forever
          </p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
