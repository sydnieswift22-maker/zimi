import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { ControlProps } from '../types';

const Controls: React.FC<ControlProps> = ({ isPlaying, onPlay, onPause, onReplay, disabled }) => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8 bg-gray-50 px-8 py-4 rounded-full shadow-lg border border-gray-100 z-50">
      {/* Play / Resume Button */}
      {!isPlaying ? (
        <button
          onClick={onPlay}
          disabled={disabled}
          className="flex flex-col items-center space-y-1 text-gray-600 hover:text-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md border border-gray-200">
            <Play size={24} fill="currentColor" />
          </div>
          <span className="text-xs font-medium font-sans">开始播放</span>
          <span className="text-[10px] text-gray-400 font-sans">Play</span>
        </button>
      ) : (
        /* Pause Button */
        <button
          onClick={onPause}
          disabled={disabled}
          className="flex flex-col items-center space-y-1 text-gray-600 hover:text-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md border border-gray-200">
            <Pause size={24} fill="currentColor" />
          </div>
          <span className="text-xs font-medium font-sans">开始暂停</span>
          <span className="text-[10px] text-gray-400 font-sans">Pause</span>
        </button>
      )}

      {/* Replay Button */}
      <button
        onClick={onReplay}
        className="flex flex-col items-center space-y-1 text-gray-600 hover:text-blue-600 transition-colors group"
      >
        <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md border border-gray-200">
          <RotateCcw size={24} />
        </div>
        <span className="text-xs font-medium font-sans">重新播放</span>
        <span className="text-[10px] text-gray-400 font-sans">Replay</span>
      </button>
    </div>
  );
};

export default Controls;