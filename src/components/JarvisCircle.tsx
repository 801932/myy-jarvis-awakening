
import React, { useState, useEffect } from 'react';

interface JarvisCircleProps {
  isActive: boolean;
  isPulsing?: boolean;
}

const JarvisCircle: React.FC<JarvisCircleProps> = ({ isActive, isPulsing = false }) => {
  const [intensity, setIntensity] = useState(0);
  
  useEffect(() => {
    if (isActive) {
      setIntensity(100);
    } else {
      setIntensity(0);
    }
  }, [isActive]);

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`absolute inset-0 rounded-full bg-jarvis-blue opacity-10 transition-all duration-500 ${
          isPulsing ? 'animate-pulse' : ''
        }`}
        style={{ transform: `scale(${intensity ? 1.5 : 0})`, opacity: intensity * 0.01 * 0.2 }}
      />
      <div
        className={`absolute inset-0 rounded-full bg-jarvis-blue opacity-20 transition-all duration-500 ${
          isPulsing ? 'animate-pulse' : ''
        }`}
        style={{ transform: `scale(${intensity ? 1.3 : 0})`, opacity: intensity * 0.01 * 0.3 }}
      />
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
          isActive ? 'bg-jarvis-blue' : 'bg-jarvis-dark-light'
        } ${isPulsing ? 'animate-pulse' : ''}`}
      >
        <div className="w-16 h-16 rounded-full bg-jarvis-dark flex items-center justify-center overflow-hidden">
          <div 
            className={`${isActive ? 'flex' : 'hidden'} space-x-1 items-center`}
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className="h-8 w-1 bg-jarvis-blue rounded-full animate-wave" 
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <div 
            className={`${!isActive ? 'block' : 'hidden'} w-10 h-10 text-2xl text-jarvis-blue font-bold flex items-center justify-center font-tech`}
          >
            J
          </div>
        </div>
      </div>
    </div>
  );
};

export default JarvisCircle;
