
import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { getCommandHandler } from '@/utils/commandHandler';

export const useVoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  
  const startListening = useCallback(() => {
    setIsListening(true);
  }, []);
  
  const stopListening = useCallback(() => {
    setIsListening(false);
  }, []);
  
  const processSpeechInput = useCallback((callback: (transcript: string) => void) => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in your browser.");
      stopListening();
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.start();
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      stopListening();
      callback(transcript);
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      toast.error(`Error: ${event.error}`);
      stopListening();
    };
    
    recognition.onend = () => {
      stopListening();
    };
    
  }, [stopListening]);
  
  const processTextInput = useCallback((text: string, callback: (response: string) => void) => {
    const commandHandler = getCommandHandler();
    const response = commandHandler.processCommand(text);
    callback(response);
  }, []);
  
  return {
    isListening,
    startListening,
    stopListening,
    processSpeechInput,
    processTextInput
  };
};
