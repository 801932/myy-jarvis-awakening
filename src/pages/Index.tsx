
import React, { useState, useEffect } from 'react';
import JarvisDashboard from '../components/JarvisDashboard';
import ChatInterface from '../components/ChatInterface';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, MessageSquare, LayoutDashboard } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
      toast.success("JARVIS system initialized successfully", {
        description: "All systems online and operational",
        position: "top-right",
      });
    }, 2000);
    
    return () => clearInterval(timer);
  }, []);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-jarvis-dark">
        <div className="animate-pulse mb-8">
          <Sparkles className="h-20 w-20 text-jarvis-blue" />
        </div>
        <h1 className="text-4xl font-bold text-jarvis-blue mb-4 font-tech tracking-wider text-glow">JARVIS</h1>
        <p className="text-xl text-gray-400 mb-8">Initializing systems...</p>
        <div className="w-64 h-2 bg-jarvis-dark-light rounded-full overflow-hidden">
          <div className="h-full bg-jarvis-blue" style={{ width: '70%' }}></div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {['Neural Interface', 'Core Systems', 'Voice Recognition', 'User Interface'].map((system, index) => (
            <div key={index} className="text-xs px-3 py-1 rounded-full bg-jarvis-dark-light text-jarvis-blue">
              {system}
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-jarvis-dark text-white font-sans">
      <div className="container mx-auto p-4 h-screen">
        <div className="h-full bg-jarvis-dark-light/20 rounded-2xl overflow-hidden border border-jarvis-dark-light border-glow">
          <Tabs defaultValue="dashboard" className="h-full flex flex-col">
            <div className="bg-jarvis-dark-light/30 p-2">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="dashboard" className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </TabsTrigger>
                <TabsTrigger value="chat" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  <span>Chat</span>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <div className="flex-1 overflow-hidden">
              <TabsContent value="dashboard" className="h-full m-0 overflow-auto">
                <JarvisDashboard />
              </TabsContent>
              
              <TabsContent value="chat" className="h-full m-0 data-[state=active]:flex flex-col overflow-hidden">
                <ChatInterface />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Index;
