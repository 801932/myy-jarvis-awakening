
import React from 'react';

export type MessageType = 'user' | 'jarvis';

interface ChatMessageProps {
  type: MessageType;
  content: string;
  timestamp: Date;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ type, content, timestamp }) => {
  const isUser = type === 'user';
  
  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-jarvis-dark-light text-white rounded-tr-none' 
            : 'bg-jarvis-blue text-white rounded-tl-none'
        }`}
      >
        <div className="font-medium">
          {isUser ? 'You' : 'JARVIS'}
        </div>
        <div className="mt-1">{content}</div>
        <div className={`text-xs mt-2 text-right ${isUser ? 'text-gray-400' : 'text-blue-100'}`}>
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
