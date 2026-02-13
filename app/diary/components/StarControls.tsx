'use client';

import React from 'react';
import { StarMapCamera } from '../types';

interface StarControlsProps {
  onFilter: (group: string | null) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  currentFilter: string | null;
  camera: StarMapCamera;
}

const StarControls: React.FC<StarControlsProps> = ({
  onFilter,
  onZoomIn,
  onZoomOut,
  onResetView,
  currentFilter,
  camera,
}) => {
  return (
    <div className="absolute top-6 left-6 space-y-4 z-40">
      {/* Filter Controls */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Filter Memories</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'All', value: null },
            { label: '2024', value: '2024' },
            { label: '2025', value: '2025' },
            { label: '2026', value: '2026' },
          ].map((filter) => (
            <button
              key={filter.value || 'all'}
              onClick={() => onFilter(filter.value)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                currentFilter === filter.value
                  ? 'bg-[#e9b9b1] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">View Controls</h3>
        <div className="flex gap-2">
          <button
            onClick={onZoomOut}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-full transition-colors"
            title="Zoom Out"
          >
            <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <button
            onClick={onZoomIn}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-full transition-colors"
            title="Zoom In"
          >
            <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          <button
            onClick={onResetView}
            className="flex-1 bg-[#e9b9b1] hover:bg-[#d4a39a] text-white py-2 px-3 rounded-full transition-colors"
            title="Reset View"
          >
            <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Camera Info */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Camera</h3>
        <div className="text-xs text-gray-600 space-y-1">
          <div>Zoom: {camera.zoom.toFixed(1)}x</div>
          <div>X: {camera.x.toFixed(0)}</div>
          <div>Y: {camera.y.toFixed(0)}</div>
        </div>
      </div>
    </div>
  );
};

export default StarControls;