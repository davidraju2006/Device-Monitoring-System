import { useState } from 'react';
import { 
  Monitor, 
  Cpu, 
  HardDrive, 
  Zap, 
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ClientData } from '../types/monitoring';
import { formatLastSeen, getVoltageStatus } from '../utils/formatters';

interface ClientCardProps {
  client: ClientData;
  onSendCommand?: (clientId: string, command: string) => void;
}

export function ClientCard({ client, onSendCommand }: ClientCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const voltageStatus = getVoltageStatus(client.voltage);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'offline':
        return <XCircle className="h-5 w-5 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      default:
        return <Monitor className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800 border-green-200';
      case 'offline': return 'bg-red-100 text-red-800 border-red-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCpuColor = (cpu: number) => {
    if (cpu > 80) return 'text-red-600';
    if (cpu > 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getMemoryColor = (memory: number) => {
    if (memory > 85) return 'text-red-600';
    if (memory > 70) return 'text-yellow-600';
    return 'text-blue-600';
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {getStatusIcon(client.status)}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{client.hostname}</h3>
              <p className="text-sm text-gray-600">ID: {client.id}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
              {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Cpu className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">CPU</span>
              <span className={`text-sm font-semibold ${getCpuColor(client.cpu)}`}>
                {client.cpu.toFixed(1)}%
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <HardDrive className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Memory</span>
              <span className={`text-sm font-semibold ${getMemoryColor(client.memory)}`}>
                {client.memory.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Voltage</span>
              <span className={`text-sm font-semibold ${voltageStatus.color}`}>
                {client.voltage.toFixed(1)}V
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Last Seen</span>
              <span className="text-sm font-medium text-gray-700">
                {formatLastSeen(client.lastSeen)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                client.cpu > 80 ? 'bg-red-500' : 
                client.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${client.cpu}%` }}
            ></div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                client.memory > 85 ? 'bg-red-500' : 
                client.memory > 70 ? 'bg-yellow-500' : 'bg-blue-500'
              }`}
              style={{ width: `${client.memory}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full mt-4 flex items-center justify-center space-x-2 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <span>View Processes</span>
          {isExpanded ? 
            <ChevronUp className="h-4 w-4" /> : 
            <ChevronDown className="h-4 w-4" />
          }
        </button>

        {isExpanded && (
          <div className="mt-4 border-t border-gray-200 pt-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Running Processes</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {client.processes.map((process, index) => (
                <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-800 font-medium">{process.name}</span>
                  <span className={`text-sm font-semibold ${getCpuColor(process.cpu)}`}>
                    {process.cpu.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {voltageStatus.isAlert && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">
                Voltage {client.voltage < 210 ? 'Undervoltage' : 'Overvoltage'} Alert
              </span>
            </div>
          </div>
        )}

        {onSendCommand && client.status === 'online' && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <button
                onClick={() => onSendCommand(client.id, 'force_update')}
                className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
              >
                Force Update
              </button>
              <button
                onClick={() => onSendCommand(client.id, 'restart_agent')}
                className="flex-1 px-3 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors text-sm font-medium"
              >
                Restart Agent
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}