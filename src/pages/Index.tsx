
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { Brain, Mic, MicOff, Send, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { Message, Reminder } from '@/types/assistant';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: 'Hello, I am JARVIS. How can I assist you today?' 
    }
  ]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [muted, setMuted] = useState(false);
  
  const { 
    isListening, 
    isSpeaking,
    isProcessing,
    startListening, 
    processSpeechInput,
    processTextInput,
    speak
  } = useVoiceAssistant();

  // Load reminders from localStorage
  useEffect(() => {
    const storedReminders = localStorage.getItem('jarvis_reminders');
    if (storedReminders) {
      setReminders(JSON.parse(storedReminders));
    }
  }, []);

  // Update localStorage when reminders change
  useEffect(() => {
    const handleStorageChange = () => {
      const storedReminders = localStorage.getItem('jarvis_reminders');
      if (storedReminders) {
        setReminders(JSON.parse(storedReminders));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleSendMessage = () => {
    if (input.trim() === '') return;
    if (isProcessing) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Process the input
    processTextInput(input, (response) => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      
      // If speech is not muted, speak the response
      if (!muted) {
        speak(response);
      }
    });
    
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleVoiceInput = () => {
    if (isProcessing) return;
    
    toast("Listening...");
    startListening();
    
    processSpeechInput((transcript) => {
      // Add user message with transcript
      if (transcript) {
        const userMessage: Message = {
          id: Date.now().toString(),
          role: 'user',
          content: transcript
        };
        
        setMessages(prev => [...prev, userMessage]);
        
        // Process the transcript
        processTextInput(transcript, (response) => {
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: response
          };
          
          setMessages(prev => [...prev, assistantMessage]);
        });
      }
    });
  };

  const toggleMute = () => {
    setMuted(!muted);
    if (!muted) {
      // Stop any current speech when muting
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      toast("Voice output muted");
    } else {
      toast("Voice output unmuted");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <Card className="w-full max-w-md h-[600px] flex flex-col shadow-xl border-slate-700">
        <CardHeader className="p-4 border-b flex flex-row items-center space-x-2">
          <Brain className="h-6 w-6 text-blue-500" />
          <h2 className="font-bold text-xl">JARVIS Assistant</h2>
          <div className="flex items-center ml-auto space-x-2">
            {isListening && (
              <Badge variant="outline" className="animate-pulse bg-red-500/10 text-red-500 border-red-500/20">
                Listening...
              </Badge>
            )}
            {isSpeaking && (
              <Badge variant="outline" className="animate-pulse bg-blue-500/10 text-blue-500 border-blue-500/20">
                Speaking...
              </Badge>
            )}
            {isProcessing && (
              <Badge variant="outline" className="animate-pulse bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                Processing...
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <ScrollArea className="flex-1 p-4">
          <CardContent className="space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`flex items-start space-x-2 max-w-[80%] ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                  }`}
                >
                  <Avatar className={message.role === 'assistant' ? 'bg-blue-500' : 'bg-slate-600'}>
                    <div className="flex h-full items-center justify-center text-xs font-medium">
                      {message.role === 'assistant' ? 'J' : 'U'}
                    </div>
                  </Avatar>
                  <div 
                    className={`rounded-lg px-3 py-2 ${
                      message.role === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </ScrollArea>
        
        <CardFooter className="p-4 border-t">
          <div className="flex w-full items-center space-x-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handleVoiceInput}
              disabled={isProcessing}
              className={isListening ? "border-red-500 text-red-500" : ""}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleMute}
              className={muted ? "border-red-500 text-red-500" : ""}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1"
              disabled={isProcessing}
            />
            <Button 
              variant="default" 
              size="icon" 
              onClick={handleSendMessage}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Index;
