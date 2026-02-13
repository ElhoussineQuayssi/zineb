'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDiaryStore } from '../hooks/useDiaryStore';
import { DiaryEntry, DiaryStar, StarMapCamera } from '../types';
import Star from './Star';
import ConstellationLines from './ConstellationLines';
import DiaryModal from './DiaryModal';
import DiaryEditor from './DiaryEditor';
import StarControls from './StarControls';

// Deterministic pseudo-random number generator for consistent SSR/CSR rendering
const createDeterministicRandom = (seed: number) => {
  let m_w = seed;
  let m_z = 987654321;
  let mask = 0xffffffff;

  return () => {
    m_z = (36969 * (m_z & 65535) + (m_z >> 16)) & mask;
    m_w = (18000 * (m_w & 65535) + (m_w >> 16)) & mask;
    let result = ((m_z << 16) + m_w) & mask;
    result /= 4294967296;
    return result + 0.5; // Return value between 0 and 1
  };
};

const StarMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [lastCamera, setLastCamera] = useState<StarMapCamera>({ x: 0, y: 0, zoom: 1 });

  const {
    stars,
    entries,
    connections,
    camera,
    selectedStar,
    isEditing,
    editorMode,
    isLoading,
    error,
    setSelectedStar,
    setEditorMode,
    setIsEditing,
    zoomToStar,
    loadDiaryData,
  } = useDiaryStore();

  // Load diary data on mount
  useEffect(() => {
    // For now, we'll use a mock space ID. In a real app, this would come from auth or props
    const mockSpaceId = 'mock-space-id';
    loadDiaryData(mockSpaceId);
  }, [loadDiaryData]);

  // Handle mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    const newZoom = e.deltaY > 0 
      ? Math.max(0.5, camera.zoom / zoomFactor)
      : Math.min(5, camera.zoom * zoomFactor);

    setLastCamera(camera);
    useDiaryStore.getState().setCamera({
      ...camera,
      zoom: newZoom,
    });
  };

  // Handle drag to pan
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    
    useDiaryStore.getState().setCamera({
      ...camera,
      x: lastCamera.x + deltaX / camera.zoom,
      y: lastCamera.y + deltaY / camera.zoom,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setLastCamera(camera);
  };

  // Get entry for selected star
  const selectedEntry = selectedStar 
    ? entries.find(e => stars.find(s => s.id === selectedStar)?.entry_id === e.id)
    : undefined;

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0f0f1a] via-[#1a1a2e] to-[#16213e]"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 100 }).map((_, i) => {
          // Use deterministic random values for consistent SSR/CSR rendering
          const random = createDeterministicRandom(12345 + i);
          const left = random() * 100;
          const top = random() * 100;
          const delay = random() * 2;
          const duration = 2 + random() * 3;
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${delay}s`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* Constellation Lines */}
      <ConstellationLines 
        stars={stars}
        connections={connections}
        camera={camera}
      />

      {/* Stars */}
      <div className="relative w-full h-full">
        {stars.map((star) => {
          const entry = entries.find(e => e.id === star.entry_id);
          if (!entry) return null;

          return (
            <Star
              key={star.id}
              star={star}
              entry={entry}
              isSelected={selectedStar === star.id}
              isHovered={false} // Will be managed by hover state
              onClick={() => {
                if (selectedStar === star.id) {
                  setSelectedStar(null);
                } else {
                  zoomToStar(star.id);
                }
              }}
              onHover={() => {}}
              onLeave={() => {}}
              camera={camera}
            />
          );
        })}
      </div>

      {/* Controls */}
      <StarControls
        onFilter={(group: string | null) => {
          // Filter implementation
        }}
        onZoomIn={() => {
          const newZoom = Math.min(5, camera.zoom * 1.2);
          useDiaryStore.getState().setCamera({ ...camera, zoom: newZoom });
        }}
        onZoomOut={() => {
          const newZoom = Math.max(0.5, camera.zoom / 1.2);
          useDiaryStore.getState().setCamera({ ...camera, zoom: newZoom });
        }}
        onResetView={() => {
          useDiaryStore.getState().setCamera({ x: 0, y: 0, zoom: 1 });
          setSelectedStar(null);
        }}
        currentFilter={null}
        camera={camera}
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="text-white text-lg">Loading your memories...</div>
        </div>
      )}

      {/* Error Overlay */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-500/20 z-50">
          <div className="text-white text-lg">Error: {error}</div>
        </div>
      )}

      {/* Diary Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <DiaryModal
            entry={selectedEntry}
            onClose={() => setSelectedStar(null)}
            onEdit={() => {
              setEditorMode('edit');
              setIsEditing(true);
            }}
            onDelete={() => {
              // Delete implementation
            }}
            isOwner={true} // Mock for now
          />
        )}
      </AnimatePresence>

      {/* Diary Editor */}
      <AnimatePresence>
        {isEditing && (
          <DiaryEditor
            entry={editorMode === 'edit' ? selectedEntry : undefined}
            onSave={async (data) => {
              if (editorMode === 'edit' && selectedEntry) {
                await useDiaryStore.getState().updateDiaryEntry(selectedEntry.id, data);
              } else {
                await useDiaryStore.getState().createDiaryEntry({
                  ...data,
                  created_by: 'mock-user-id',
                });
              }
              setIsEditing(false);
              setEditorMode('view');
            }}
            onCancel={() => {
              setIsEditing(false);
              setEditorMode('view');
            }}
            isLoading={isLoading}
          />
        )}
      </AnimatePresence>

      {/* Add New Entry Button */}
      <button
        onClick={() => {
          setEditorMode('create');
          setIsEditing(true);
        }}
        className="absolute bottom-6 right-6 bg-[#e9b9b1] hover:bg-[#d4a39a] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-40"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
};

export default StarMap;