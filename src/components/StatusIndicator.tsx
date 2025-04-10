
import React from 'react';

interface StatusIndicatorProps {
  status: 'online' | 'standby' | 'offline';
  label?: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, label }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'standby':
        return 'bg-amber-500';
      case 'offline':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    return label || status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="flex items-center">
      <div className={`h-2 w-2 rounded-full ${getStatusColor()} animate-pulse`}></div>
      <span className="ml-2 text-xs uppercase tracking-wider text-gray-300">{getStatusText()}</span>
    </div>
  );
};

export default StatusIndicator;
