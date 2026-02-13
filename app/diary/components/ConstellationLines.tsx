'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DiaryStar, StarConnection, StarMapCamera } from '../types';

interface ConstellationLinesProps {
  stars: DiaryStar[];
  connections: StarConnection[];
  camera: StarMapCamera;
}

const ConstellationLines: React.FC<ConstellationLinesProps> = ({
  stars,
  connections,
  camera,
}) => {
  // Create a map of star positions for quick lookup
  const starPositions = new Map(
    stars.map(star => [
      star.id,
      {
        x: (star.x_position - 50) * camera.zoom + camera.x,
        y: (star.y_position - 50) * camera.zoom + camera.y,
      }
    ])
  );

  // Group connections by type for different styling
  const connectionsByType = connections.reduce((acc, conn) => {
    if (!acc[conn.connection_type]) {
      acc[conn.connection_type] = [];
    }
    acc[conn.connection_type].push(conn);
    return acc;
  }, {} as Record<string, StarConnection[]>);

  const getLineColor = (type: string) => {
    switch (type) {
      case 'date': return '#e9b9b1';
      case 'theme': return '#f1e3d3';
      case 'emotion': return '#dbe6d5';
      case 'related': return '#e0f7fa';
      default: return '#ffffff';
    }
  };

  const getLineOpacity = (type: string) => {
    switch (type) {
      case 'date': return 0.3;
      case 'theme': return 0.2;
      case 'emotion': return 0.25;
      case 'related': return 0.15;
      default: return 0.1;
    }
  };

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {Object.entries(connectionsByType).map(([type, typeConnections]) => (
        <g key={type}>
          {typeConnections.map((conn) => {
            const pos1 = starPositions.get(conn.star1_id);
            const pos2 = starPositions.get(conn.star2_id);
            
            if (!pos1 || !pos2) return null;

            const color = getLineColor(type);
            const opacity = getLineOpacity(type);
            const thickness = type === 'date' ? 2 : type === 'theme' ? 1.5 : 1;

            return (
              <motion.line
                key={conn.id}
                x1={`calc(50% + ${pos1.x}px)`}
                y1={`calc(50% + ${pos1.y}px)`}
                x2={`calc(50% + ${pos2.x}px)`}
                y2={`calc(50% + ${pos2.y}px)`}
                stroke={color}
                strokeWidth={thickness}
                opacity={opacity}
                style={{
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: opacity,
                  transition: { duration: 1, ease: 'easeOut' }
                }}
                whileHover={{
                  strokeWidth: thickness * 2,
                  opacity: opacity * 2,
                  transition: { duration: 0.3 }
                }}
                className="drop-shadow-[0_0_4px_rgba(233,185,177,0.3)]"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
};

export default ConstellationLines;