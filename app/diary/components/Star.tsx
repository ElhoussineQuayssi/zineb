'use client';

import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { DiaryEntry, DiaryStar, StarMapCamera } from '../types';

interface StarProps {
  star: DiaryStar;
  entry: DiaryEntry;
  isSelected: boolean;
  isHovered: boolean;
  onClick: () => void;
  onHover: () => void;
  onLeave: () => void;
  camera: StarMapCamera;
}

const Star: React.FC<StarProps> = ({
  star,
  entry,
  isSelected,
  isHovered,
  onClick,
  onHover,
  onLeave,
  camera,
}) => {
  const controls = useAnimation();

  // Calculate position based on camera
  const x = (star.x_position - 50) * camera.zoom + camera.x;
  const y = (star.y_position - 50) * camera.zoom + camera.y;

  // Star glow animation
  React.useEffect(() => {
    if (isHovered || isSelected) {
      controls.start({
        scale: [1, 1.5, 1],
        opacity: [0.8, 1, 0.8],
        filter: ['drop-shadow(0 0 4px rgba(233, 185, 177, 0.5))', 'drop-shadow(0 0 20px rgba(233, 185, 177, 0.8))', 'drop-shadow(0 0 4px rgba(233, 185, 177, 0.5))'],
      });
    } else {
      controls.start({
        scale: 1,
        opacity: 0.8,
        filter: 'drop-shadow(0 0 2px rgba(233, 185, 177, 0.3))',
      });
    }
  }, [controls, isHovered, isSelected]);

  // Sentiment-based color
  const getStarColor = (sentiment: number) => {
    if (sentiment > 50) return '#e9b9b1'; // Happy - Pink
    if (sentiment > 0) return '#f1e3d3'; // Neutral - Beige
    if (sentiment > -50) return '#dbe6d5'; // Sad - Green
    return '#e0f7fa'; // Deep emotion - Blue
  };

  const starColor = getStarColor(entry.sentiment_score);

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        x: '-50%',
        y: '-50%',
      }}
      animate={controls}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Star body */}
      <div
        className="relative"
        style={{
          width: `${Math.max(6, star.brightness * 4)}px`,
          height: `${Math.max(6, star.brightness * 4)}px`,
        }}
      >
        {/* Star shape using CSS */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
            backgroundColor: starColor,
            boxShadow: `0 0 ${star.brightness * 2}px ${starColor}`,
          }}
        />
        
        {/* Inner glow */}
        <div
          className="absolute inset-1 opacity-50"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Selection ring */}
      {isSelected && (
        <motion.div
          className="absolute inset-[-6px] border-2 border-white/60 rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Hover tooltip */}
      {(isHovered || isSelected) && (
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap backdrop-blur-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="font-semibold">{entry.title}</div>
          <div className="text-xs text-gray-300">
            {new Date(entry.created_at).toLocaleDateString()}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Star;