
import React, { useState, useEffect } from 'react';
import { Cpu, HardDrive, MemoryStick, Thermometer, Activity } from 'lucide-react';

const SystemStats: React.FC = () => {
  // Simulated system stats
  const [stats, setStats] = useState({
    cpu: 0,
    memory: 0,
    disk: 0,
    temperature: 0,
    network: 0
  });

  useEffect(() => {
    // Simulate fluctuating system stats
    const interval = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 40) + 10, // 10-50%
        memory: Math.floor(Math.random() * 30) + 30, // 30-60%
        disk: Math.floor(Math.random() * 20) + 40, // 40-60%
        temperature: Math.floor(Math.random() * 15) + 35, // 35-50°C
        network: Math.floor(Math.random() * 80) + 10  // 10-90 Mbps
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getColorClass = (value: number, thresholds: [number, number, number] = [30, 70, 90]) => {
    if (value < thresholds[0]) return 'text-green-400';
    if (value < thresholds[1]) return 'text-amber-400';
    return 'text-red-400';
  };

  const StatItem = ({ 
    icon: Icon, 
    label, 
    value, 
    unit, 
    thresholds 
  }: { 
    icon: React.ComponentType<any>; 
    label: string; 
    value: number; 
    unit: string;
    thresholds?: [number, number, number];
  }) => (
    <div className="flex items-center space-x-3 p-3 rounded-lg bg-jarvis-dark-light/50">
      <div className="bg-jarvis-dark p-2 rounded-md">
        <Icon className="h-5 w-5 text-jarvis-blue" />
      </div>
      <div className="flex-1">
        <div className="text-xs text-gray-400">{label}</div>
        <div className="flex items-center justify-between">
          <span className={`text-lg font-medium ${getColorClass(value, thresholds)}`}>
            {value}{unit}
          </span>
          <div className="w-16 h-1 bg-jarvis-dark rounded-full overflow-hidden">
            <div 
              className={`h-full ${getColorClass(value, thresholds)} bg-current`} 
              style={{ width: `${Math.min(100, value)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-jarvis-blue font-tech tracking-wider mb-2">SYSTEM PERFORMANCE</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <StatItem 
          icon={Cpu} 
          label="CPU LOAD" 
          value={stats.cpu} 
          unit="%" 
        />
        <StatItem 
          icon={MemoryStick} 
          label="MEMORY USAGE" 
          value={stats.memory} 
          unit="%" 
        />
        <StatItem 
          icon={HardDrive} 
          label="DISK SPACE" 
          value={stats.disk} 
          unit="%" 
        />
        <StatItem 
          icon={Thermometer} 
          label="TEMPERATURE" 
          value={stats.temperature} 
          unit="°C" 
          thresholds={[40, 60, 80]}
        />
      </div>
      <div className="bg-jarvis-dark-light/50 rounded-lg p-3">
        <div className="flex items-center space-x-3">
          <div className="bg-jarvis-dark p-2 rounded-md">
            <Activity className="h-5 w-5 text-jarvis-blue" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-gray-400">NETWORK THROUGHPUT</div>
            <div className="text-lg font-medium text-jarvis-blue">
              {stats.network} <span className="text-xs">Mbps</span>
            </div>
          </div>
        </div>
        <div className="mt-2 h-10 bg-jarvis-dark rounded overflow-hidden">
          <div className="h-full relative">
            {Array.from({ length: 20 }).map((_, i) => (
              <div 
                key={i}
                className="absolute bottom-0 w-2 bg-jarvis-blue transition-all duration-500 ease-in-out"
                style={{ 
                  height: `${Math.random() * 100}%`, 
                  left: `${i * 5}%`,
                  opacity: 0.5 + Math.random() * 0.5
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemStats;
