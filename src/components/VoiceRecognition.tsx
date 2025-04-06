
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, RefreshCw } from 'lucide-react';

interface VoiceRecognitionProps {
  onResult: (text: string) => void;
  onListening: (isListening: boolean) => void;
}

// Add TypeScript declarations for the Web Speech API
interface Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}

const VoiceRecognition: React.FC<VoiceRecognitionProps> = ({ onResult, onListening }) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check if browser supports SpeechRecognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setError("Your browser doesn't support speech recognition. Try using Chrome.");
      return;
    }

    // Initialize speech recognition
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      console.log('Recognition result:', transcript);
      onResult(transcript);
      setIsListening(false);
      onListening(false);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setError(`Error: ${event.error}`);
      setIsListening(false);
      onListening(false);
    };

    recognitionRef.current.onend = () => {
      if (isListening) {
        setIsListening(false);
        onListening(false);
      }
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onResult, onListening, isListening]);

  const toggleListening = () => {
    if (error && error.includes("browser doesn't support")) {
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      onListening(false);
    } else {
      setError(null);
      try {
        recognitionRef.current?.start();
        setIsListening(true);
        onListening(true);
      } catch (err) {
        console.error("Failed to start recognition:", err);
        setError("Failed to start speech recognition");
        setIsListening(false);
        onListening(false);
      }
    }
  };

  const resetError = () => {
    setError(null);
  };

  return (
    <div className="flex flex-col items-center">
      <button 
        onClick={toggleListening}
        disabled={!!error && error.includes("browser doesn't support")}
        className={`relative h-16 w-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          isListening 
            ? 'bg-jarvis-blue animate-circle-pulse' 
            : 'bg-jarvis-dark-light hover:bg-jarvis-dark-light/80'
        } ${
          error && error.includes("browser doesn't support") ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        {isListening ? (
          <Mic className="h-8 w-8 text-white" />
        ) : (
          <MicOff className="h-8 w-8 text-jarvis-blue" />
        )}
      </button>
      
      {isListening && (
        <div className="visualizer mt-4">
          <div className="visualizer-bar h-6"></div>
          <div className="visualizer-bar h-8"></div>
          <div className="visualizer-bar h-10"></div>
          <div className="visualizer-bar h-8"></div>
          <div className="visualizer-bar h-6"></div>
        </div>
      )}
      
      {error && (
        <div className="flex items-center mt-2 text-red-400 text-sm">
          <span>{error}</span>
          {!error.includes("browser doesn't support") && (
            <button onClick={resetError} className="ml-2 text-jarvis-blue hover:text-jarvis-blue-light">
              <RefreshCw size={14} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default VoiceRecognition;
