'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useDiaryStore } from './hooks/useDiaryStore';
import { useDiaryRealtime } from './hooks/useDiaryRealtime';
import StarMap from './components/StarMap';
import { DiaryEntry, DiaryStar } from './types';

const DiaryPage: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { loadDiaryData, entries, stars } = useDiaryStore();

  useEffect(() => {
    // Load diary data on mount
    const loadInitialData = async () => {
      try {
        // For now, we'll use a mock space ID. In a real app, this would come from auth
        const mockSpaceId = 'mock-space-id';
        await loadDiaryData(mockSpaceId);
        setIsLoaded(true);
      } catch (error) {
        console.error('Failed to load diary data:', error);
      }
    };

    loadInitialData();
  }, [loadDiaryData]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8f5] to-[#fff8f5]">
      {/* Header */}
      <motion.header
        className="relative py-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/4 top-10 h-48 w-48 rounded-full bg-[#f6d8d5]/40 blur-3xl" />
          <div className="absolute right-1/4 top-20 h-36 w-36 rounded-full bg-[#f1e3d3]/50 blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <h1 className="text-5xl font-light italic text-[#3d2f2b] mb-4">
            Memory Vault
          </h1>
          <p className="text-lg text-[#7a6259] max-w-2xl mx-auto">
            A constellation of our love story. Each star represents a memory we've shared, 
            connected by the threads of time, emotion, and our journey together.
          </p>
          
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-[#9b7b6f]">
            <span>✨ {entries.length} Memories</span>
            <span>⭐ {stars.length} Stars</span>
            <span>🔗 {stars.length > 1 ? stars.length - 1 : 0} Connections</span>
          </div>
        </div>
      </motion.header>

      {/* Star Map */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      >
        <StarMap />
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="relative py-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      >
        <div className="relative z-10">
          <p className="text-lg italic text-[#9b7b6f]">
            "Our love story is written in the stars, 
            and every memory is a constellation that guides us home."
          </p>
          <div className="mt-8 text-sm text-[#b08e80] uppercase tracking-widest">
            Elhoussine & Zineb
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default DiaryPage;