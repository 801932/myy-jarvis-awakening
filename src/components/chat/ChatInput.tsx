
import React, { useState } from 'react';
import { Send } from 'lucide-react';
import VoiceRecognition from '../VoiceRecognition';
import { toast } from '@/components/ui/sonner';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isProcessing: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isProcessing }) => {
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    if (input.trim() === '' || isProcessing) return;
    onSendMessage(input);
    setInput('');
  };

  const handleVoiceResult = (text: string) => {
    if (text.trim() === '') return;
    
    // Display toast notification when voice command is recognized
    toast.info("Voice command recognized", {
      description: text,
      position: "top-right",
      duration: 3000,
    });
    
    onSendMessage(text);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="border-t border-jarvis-dark-light p-4">
      <div className="flex items-center">
        <div className="flex-1 relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type a message..."
            disabled={isProcessing}
            className="w-full bg-jarvis-dark-light rounded-full pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-jarvis-blue resize-none max-h-24"
            rows={1}
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim() || isProcessing}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full ${
              input.trim() && !isProcessing
                ? 'bg-jarvis-blue text-white'
                : 'bg-jarvis-dark-light text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={16} />
          </button>
        </div>
        <div className="ml-4">
          <VoiceRecognition 
            onResult={handleVoiceResult} 
            onListening={(isListening) => {}} 
          />
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
