
import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Info, Shield, BarChart, Zap, Settings, Cog } from 'lucide-react';
import JarvisCircle from './JarvisCircle';
import StatusIndicator from './StatusIndicator';
import SystemStats from './SystemStats';

const JarvisDashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [systemStatus, setSystemStatus] = useState<'online' | 'standby' | 'offline'>('online');
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };
  
  return (
    <div className="h-full p-6">
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-jarvis-blue font-tech tracking-wider text-glow">JARVIS</h1>
            <span className="text-xs bg-jarvis-dark-light text-gray-400 px-2 py-0.5 rounded ml-2">v1.0</span>
          </div>
          <StatusIndicator status={systemStatus} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
          <div className="col-span-1 flex flex-col">
            <div className="bg-jarvis-dark-light/30 rounded-xl p-4 mb-6 border border-jarvis-dark-light">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-jarvis-blue mr-2" />
                  <h3 className="text-sm font-semibold text-jarvis-blue font-tech tracking-wider">SYSTEM TIME</h3>
                </div>
                <div className="text-xs text-gray-400 bg-jarvis-dark px-2 py-1 rounded">REAL-TIME</div>
              </div>
              <div className="text-4xl font-medium text-white mb-1">
                {currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                <span className="text-jarvis-blue text-xl ml-1">
                  {currentTime.toLocaleTimeString([], {second:'2-digit'})}
                </span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-400">{formatDate(currentTime)}</span>
              </div>
            </div>
            
            <div className="bg-jarvis-dark-light/30 rounded-xl p-4 flex-1 border border-jarvis-dark-light overflow-auto">
              <SystemStats />
            </div>
          </div>
          
          <div className="col-span-1 lg:col-span-2 flex flex-col">
            <div className="flex-1 bg-jarvis-dark-light/30 rounded-xl p-4 flex flex-col items-center justify-center border border-jarvis-dark-light">
              <JarvisCircle isActive={true} isPulsing={true} />
              
              <div className="mt-6 text-center">
                <h2 className="text-xl font-bold text-jarvis-blue text-glow font-tech tracking-wider">J.A.R.V.I.S.</h2>
                <p className="text-sm text-gray-400 mt-1">Just A Rather Very Intelligent System</p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {[
                  { icon: Info, label: "Information" },
                  { icon: Shield, label: "Security" },
                  { icon: BarChart, label: "Analytics" },
                  { icon: Zap, label: "Power" },
                ].map((item, index) => (
                  <div key={index} className="bg-jarvis-dark-light/50 rounded-lg p-3 text-center">
                    <div className="bg-jarvis-dark mx-auto h-10 w-10 rounded-full flex items-center justify-center mb-2">
                      <item.icon className="h-5 w-5 text-jarvis-blue" />
                    </div>
                    <div className="text-xs text-gray-400 font-tech">{item.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex space-x-4">
                <button className="bg-jarvis-blue hover:bg-jarvis-blue-light text-white font-medium py-2 px-4 rounded-md flex items-center transition-colors">
                  <Cog className="mr-2 h-4 w-4" />
                  <span>System Diagnostics</span>
                </button>
                <button className="bg-jarvis-dark-light hover:bg-jarvis-dark-light/80 text-jarvis-blue font-medium py-2 px-4 rounded-md flex items-center transition-colors">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JarvisDashboard;
