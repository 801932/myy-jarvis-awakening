import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import ChatMessage, { MessageType } from './ChatMessage';
import VoiceRecognition from './VoiceRecognition';
import { toast } from '@/components/ui/sonner';

interface Message {
  type: MessageType;
  content: string;
  timestamp: Date;
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'jarvis',
      content: 'Hello, I am JARVIS. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleExecuteCommand = (command: string) => {
    const commandLower = command.toLowerCase();
    
    // Website opening commands
    if (commandLower.includes('open youtube') || commandLower.includes('open the youtube')) {
      window.open('https://www.youtube.com', '_blank');
      return "Opening YouTube for you, sir.";
    } else if (commandLower.includes('open google') || commandLower.includes('open the google')) {
      window.open('https://www.google.com', '_blank');
      return "Opening Google search for you, sir.";
    } else if (commandLower.includes('open gmail') || commandLower.includes('open the gmail')) {
      window.open('https://mail.google.com', '_blank');
      return "Opening Gmail for you, sir.";
    } else if (commandLower.includes('open github') || commandLower.includes('open the github')) {
      window.open('https://github.com', '_blank');
      return "Opening GitHub for you, sir.";
    } else if (commandLower.includes('open facebook') || commandLower.includes('open the facebook')) {
      window.open('https://www.facebook.com', '_blank');
      return "Opening Facebook for you, sir.";
    } else if (commandLower.includes('open twitter') || commandLower.includes('open the twitter')) {
      window.open('https://twitter.com', '_blank');
      return "Opening Twitter for you, sir.";
    } else if (commandLower.includes('open netflix') || commandLower.includes('open the netflix')) {
      window.open('https://www.netflix.com', '_blank');
      return "Opening Netflix for you, sir.";
    } else if (commandLower.includes('open amazon') || commandLower.includes('open the amazon')) {
      window.open('https://www.amazon.com', '_blank');
      return "Opening Amazon for you, sir.";
    }
    
    // System commands
    if (commandLower.includes('what time') || commandLower.includes('current time')) {
      const now = new Date();
      return `The current time is ${now.toLocaleTimeString()}, sir.`;
    } else if (commandLower.includes('what date') || commandLower.includes('current date')) {
      const now = new Date();
      return `Today is ${now.toLocaleDateString()}, sir.`;
    } else if (commandLower.includes('who are you') || commandLower.includes('introduce yourself')) {
      return "I am JARVIS, Just A Rather Very Intelligent System. I am an AI assistant designed to help you with various tasks and provide information.";
    }
    
    return null;
  };

  const generateJarvisResponse = async (userInput: string) => {
    setIsProcessing(true);
    
    // Check if the input is a command that can be executed
    const commandResponse = handleExecuteCommand(userInput);
    if (commandResponse) {
      setMessages(prev => [...prev, {
        type: 'jarvis',
        content: commandResponse,
        timestamp: new Date()
      }]);
      
      setIsProcessing(false);
      return;
    }
    
    // If not a command, process as a regular conversation
    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let response = '';
    
    // Simple rule-based responses
    const input = userInput.toLowerCase();
    
    if (input.includes('hello') || input.includes('hi')) {
      response = "Hello, sir. How may I be of assistance today?";
    } else if (input.includes('how are you')) {
      response = "I'm functioning at optimal parameters, thank you for asking.";
    } else if (input.includes('your name')) {
      response = "I am JARVIS, Just A Rather Very Intelligent System, at your service.";
    } else if (input.includes('time')) {
      response = `The current time is ${new Date().toLocaleTimeString()}.`;
    } else if (input.includes('date')) {
      response = `Today is ${new Date().toLocaleDateString()}.`;
    } else if (input.includes('weather')) {
      response = "I'm sorry, I don't currently have access to weather data. I would need to be connected to an external API for that functionality.";
    } else if (input.includes('joke')) {
      response = "Why don't scientists trust atoms? Because they make up everything.";
    } else if (input.includes('thank')) {
      response = "You're welcome, sir. I'm here to help.";
    } else if (input.includes('bye') || input.includes('goodbye')) {
      response = "Goodbye, sir. I'll be here when you need me.";
    } else {
      response = "I'm sorry, I don't have a specific response for that query. My capabilities are currently limited to basic interactions.";
    }
    
    setMessages(prev => [...prev, {
      type: 'jarvis',
      content: response,
      timestamp: new Date()
    }]);
    
    setIsProcessing(false);
  };

  const handleSendMessage = async () => {
    if (input.trim() === '' || isProcessing) return;
    
    const userMessage = {
      type: 'user' as MessageType,
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    await generateJarvisResponse(input);
  };

  const handleVoiceResult = async (text: string) => {
    if (text.trim() === '') return;
    
    const userMessage = {
      type: 'user' as MessageType,
      content: text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Display toast notification when voice command is recognized
    toast.info("Voice command recognized", {
      description: text,
      position: "top-right",
      duration: 3000,
    });
    
    await generateJarvisResponse(text);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            type={message.type}
            content={message.content}
            timestamp={message.timestamp}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {isProcessing && (
        <div className="px-4 py-2 bg-jarvis-dark-light rounded-full self-start ml-4 mb-4 flex items-center">
          <span className="text-jarvis-blue mr-2">JARVIS is thinking</span>
          <div className="flex space-x-1">
            <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
            <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
            <div className="h-2 w-2 bg-jarvis-blue rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      )}
      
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
              onListening={setIsListening} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
