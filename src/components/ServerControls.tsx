import { useState } from 'react';
import { Send, Terminal, RefreshCw } from 'lucide-react';
import { ClientData } from '../types/monitoring';

interface ServerControlsProps {
  clients: ClientData[];
  onSendCommand: (clientId: string, command: string) => void;
}

export function ServerControls({ clients, onSendCommand }: ServerControlsProps) {
  const [selectedClient, setSelectedClient] = useState<string>('all');
  const [customCommand, setCustomCommand] = useState('');

  const predefinedCommands = [
    { name: 'Restart Agent', command: 'restart_agent', icon: RefreshCw },
    { name: 'System Info', command: 'system_info', icon: Terminal },
    { name: 'Force Update', command: 'force_update', icon: Send },
  ];

  const handleSendCommand = (command: string) => {
    if (selectedClient === 'all') {
      clients.forEach(client => {
        if (client.status === 'online') {
          onSendCommand(client.id, command);
        }
      });
    } else {
      onSendCommand(selectedClient, command);
    }
  };

  const handleCustomCommand = () => {
    if (customCommand.trim()) {
      handleSendCommand(customCommand);
      setCustomCommand('');
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Terminal className="h-5 w-5 mr-2" />
        Server Controls
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Client
          </label>
          <select
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Online Clients</option>
            {clients.filter(c => c.status === 'online').map(client => (
              <option key={client.id} value={client.id}>
                {client.hostname} ({client.id})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quick Commands
          </label>
          <div className="flex flex-wrap gap-2">
            {predefinedCommands.map((cmd, index) => (
              <button
                key={index}
                onClick={() => handleSendCommand(cmd.command)}
                className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm"
              >
                <cmd.icon className="h-4 w-4" />
                <span>{cmd.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Command
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={customCommand}
            onChange={(e) => setCustomCommand(e.target.value)}
            placeholder="Enter custom command..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleCustomCommand()}
          />
          <button
            onClick={handleCustomCommand}
            disabled={!customCommand.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            <Send className="h-4 w-4" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}