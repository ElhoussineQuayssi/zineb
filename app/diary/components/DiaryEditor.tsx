'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DiaryEditorProps {
  entry?: {
    title: string;
    content: string;
    sentiment_score: number;
  };
  onSave: (data: { title: string; content: string; sentiment_score: number; is_private: boolean }) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

const DiaryEditor: React.FC<DiaryEditorProps> = ({
  entry,
  onSave,
  onCancel,
  isLoading,
}) => {
  const [title, setTitle] = useState(entry?.title || '');
  const [content, setContent] = useState(entry?.content || '');
  const [sentiment, setSentiment] = useState(entry?.sentiment_score || 0);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;
    await onSave({ title, content, sentiment_score: sentiment, is_private: false });
  };

  const getSentimentColor = (score: number) => {
    if (score > 50) return 'text-pink-500';
    if (score > 0) return 'text-yellow-500';
    if (score > -50) return 'text-green-500';
    return 'text-blue-500';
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
      >
        <motion.div
          className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{getSentimentEmoji(sentiment)}</span>
                <div>
                  <h2 className="text-xl font-light text-gray-800">
                    {entry ? 'Edit Memory' : 'Create New Memory'}
                  </h2>
                  <p className="text-sm text-gray-600">Capture this moment forever</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={onCancel}
                  disabled={isLoading}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isLoading || !title.trim() || !content.trim()}
                  className="px-6 py-2 bg-[#e9b9b1] hover:bg-[#d4a39a] text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Saving...' : 'Save Memory'}
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Memory Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Our First Date, Wedding Day, etc."
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e9b9b1] focus:border-transparent transition-all"
                disabled={isLoading}
              />
            </div>

            {/* Sentiment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                How does this memory make you feel?
              </label>
              <div className="flex gap-3">
                {[
                  { value: 80, label: '💖 Deeply Happy', color: 'text-pink-500' },
                  { value: 30, label: '😊 Happy', color: 'text-yellow-500' },
                  { value: -20, label: '😢 Bittersweet', color: 'text-green-500' },
                  { value: -80, label: '💭 Deeply Emotional', color: 'text-blue-500' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSentiment(option.value)}
                    disabled={isLoading}
                    className={`flex items-center gap-2 px-4 py-2 border rounded-full transition-all ${
                      sentiment === option.value
                        ? 'border-[#e9b9b1] bg-[#f6d8d5]/50 text-gray-800'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600'
                    } disabled:opacity-50`}
                  >
                    <span className="text-lg">{option.label.split(' ')[0]}</span>
                    <span className="text-sm">{option.label.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Story
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write about this special moment... What happened? How did you feel? What made it special?"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e9b9b1] focus:border-transparent transition-all min-h-[200px] resize-none"
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500 mt-1">
                {content.length} characters
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className={`font-medium ${getSentimentColor(sentiment)}`}>
                {getSentimentEmoji(sentiment)} {sentiment > 0 ? 'Happy Memory' : sentiment < 0 ? 'Deep Memory' : 'Neutral Memory'}
              </span>
              <span>Your love story, one memory at a time</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DiaryEditor;