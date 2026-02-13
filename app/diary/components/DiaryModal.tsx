'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DiaryEntry } from '../types';

interface DiaryModalProps {
  entry: DiaryEntry;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isOwner: boolean;
}

const DiaryModal: React.FC<DiaryModalProps> = ({
  entry,
  onClose,
  onEdit,
  onDelete,
  isOwner,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSentimentEmoji = (score: number) => {
    if (score > 50) return '💖';
    if (score > 0) return '😊';
    if (score > -50) return '😢';
    return '💭';
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 border-b border-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{getSentimentEmoji(entry.sentiment_score)}</span>
                  <h2 className="text-2xl font-light text-gray-800">{entry.title}</h2>
                </div>
                <p className="text-sm text-gray-600">{formatDate(entry.created_at)}</p>
              </div>
              {isOwner && (
                <div className="flex gap-2">
                  <button
                    onClick={onEdit}
                    className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
                    title="Edit"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={onDelete}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors"
                    title="Delete"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {entry.content}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                {getSentimentEmoji(entry.sentiment_score)} 
                <span className="ml-1">
                  {entry.sentiment_score > 0 ? 'Happy' : entry.sentiment_score < 0 ? 'Deep' : 'Neutral'}
                </span>
              </span>
              <span>Memory #{entry.id.substring(0, 8)}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DiaryModal;