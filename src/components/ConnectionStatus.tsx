
import { Wifi, WifiOff } from 'lucide-react';

interface ConnectionStatusProps {
  isConnected: boolean;
}

export function ConnectionStatus({ isConnected }: ConnectionStatusProps) {
  return (
    <div className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-lg shadow-lg transition-all duration-300 border-2 ${
      isConnected 
        ? 'bg-green-50 text-green-800 border-green-300' 
        : 'bg-red-50 text-red-800 border-red-300'
    }`}>
      <div className="flex items-center space-x-2">
        {isConnected ? (
          <Wifi className="h-4 w-4" />
        ) : (
          <WifiOff className="h-4 w-4" />
        )}
        <span className="text-sm font-medium">
          {isConnected ? '🟢 WebSocket Server Online' : '🔴 WebSocket Server Offline'}
        </span>
      </div>
    </div>
  );
}