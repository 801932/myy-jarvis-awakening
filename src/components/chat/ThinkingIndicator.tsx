
import React from 'react';

interface ThinkingIndicatorProps {
  isProcessing: boolean;
}

const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({ isProcessing }) => {
  if (!isProcessing) return null;

  return (
    <div className="px-4 py-2 bg-jarvis-dark-light rounded-full self-start ml-4 mb-4 flex items-center">
      <span className="text-jarvis-blue mr-2">JARVIS is thinking</span>
      <div className="flex space-x-1">
        <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
        <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
        <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
};

export default ThinkingIndicator;
