import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Images } from 'lucide-react';
import Section from './Section';
import SectionTitle from './SectionTitle';
import InteractiveCard from './InteractiveCard';

interface GalleryPhoto {
  id: number;
  title: string;
}

interface GallerySectionProps {
  photos: GalleryPhoto[];
  translations: Record<string, string>;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  photos,
  translations: t,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#gallery-section',
              start: 'top 70%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section
      ref={sectionRef}
      id="gallery-section"
      backgroundGradient="gradient"
      className="py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle icon={Images}>{t.gallery}</SectionTitle>

        {/* Gallery grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <InteractiveCard
              key={photo.id}
              className="gallery-item overflow-hidden p-0 flex flex-col"
              hover="lift"
            >
              {/* Image placeholder */}
              <div className="aspect-[4/5] bg-gradient-to-br from-[#f6d8d5] to-[#f1e3d3] flex items-center justify-center overflow-hidden">
                <div className="flex flex-col items-center justify-center gap-2">
                  <Images className="w-8 h-8 text-[#c9a9a1] opacity-60" />
                  <span className="text-xs text-[#9b7b6f]">{t.yourPhoto}</span>
                </div>
              </div>

              {/* Photo title */}
              <div className="p-4 flex-1 flex items-center justify-center bg-white">
                <p className="text-sm sm:text-base font-medium text-center text-[#3d2f2b]">
                  {photo.title}
                </p>
              </div>
            </InteractiveCard>
          ))}
        </div>

        {/* Gallery info message */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#9b7b6f] italic">
            {t.gallery} • {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
          </p>
        </div>
      </div>
    </Section>
  );
};

export default GallerySection;
