
import { useState, useCallback, useRef } from 'react';
import { toast } from 'sonner';
import { getCommandHandler } from '@/utils/commandHandler';

export const useVoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  
  // Initialize speech synthesis
  if (typeof window !== 'undefined' && !synthRef.current) {
    synthRef.current = window.speechSynthesis;
  }
  
  const startListening = useCallback(() => {
    setIsListening(true);
  }, []);
  
  const stopListening = useCallback(() => {
    setIsListening(false);
  }, []);
  
  const speak = useCallback((text: string) => {
    if (!synthRef.current) {
      toast.error("Speech synthesis is not supported in your browser.");
      return;
    }
    
    // Stop any current speaking
    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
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
  
  const processTextInput = useCallback(async (text: string, callback: (response: string) => void) => {
    setIsProcessing(true);
    try {
      const commandHandler = getCommandHandler();
      const response = await commandHandler.processCommand(text);
      callback(response);
      speak(response);
    } catch (error) {
      console.error("Error processing command:", error);
      const errorMessage = "I'm sorry, I encountered an error processing your request.";
      callback(errorMessage);
      speak(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, [speak]);
  
  return {
    isListening,
    isSpeaking,
    isProcessing,
    startListening,
    stopListening,
    processSpeechInput,
    processTextInput,
    speak
  };
};
