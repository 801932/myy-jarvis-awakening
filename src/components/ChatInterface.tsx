import React, { useState } from 'react';
import { Message } from '@/types/chat';
import { executeCommand, generateResponse } from '@/utils/commandUtils';
import MessageList from './chat/MessageList';
import ThinkingIndicator from './chat/ThinkingIndicator';
import ChatInput from './chat/ChatInput';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'jarvis',
      content: 'Hello, I am JARVIS. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const processUserMessage = async (userInput: string) => {
    if (isProcessing) return;
    
    // Add user message to the chat
    const userMessage = {
      type: 'user' as const,
      content: userInput,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsProcessing(true);
    
    // Check if the input is a command that can be executed
    const commandResponse = executeCommand(userInput);
    
    if (commandResponse) {
      // If it's a recognized command, use the direct response
      setMessages(prev => [...prev, {
        type: 'jarvis',
        content: commandResponse,
        timestamp: new Date()
      }]);
    } else {
      // Otherwise, generate a conversation response
      
      // Simulate thinking time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const response = await generateResponse(userInput);
      
      setMessages(prev => [...prev, {
        type: 'jarvis',
        content: response,
        timestamp: new Date()
      }]);
    }
    
    setIsProcessing(false);
  };

  return (
    <div className="h-full flex flex-col">
      <MessageList messages={messages} />
      
      <ThinkingIndicator isProcessing={isProcessing} />
      
      <ChatInput 
        onSendMessage={processUserMessage} 
        isProcessing={isProcessing} 
      />
    </div>
  );
};

export default ChatInterface;
