import { useState } from 'react';
import { Activity } from 'lucide-react';
import { ClientCard } from './ClientCard';
import { SystemOverview } from './SystemOverview';
import { ServerControls } from './ServerControls';
import { VoltageAlert } from './VoltageAlert';
import { ClientData } from '../types/monitoring';

interface DashboardProps {
  clients: ClientData[];
  onSendCommand: (clientId: string, command: string) => void;
}

export function Dashboard({ clients, onSendCommand }: DashboardProps) {
  const [showServerControls, setShowServerControls] = useState(false);
  const onlineClients = clients.filter(c => c.status === 'online');
  const warningClients = clients.filter(c => c.voltage < 210 || c.voltage > 230 || c.cpu > 80);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Live Client Monitoring</h2>
          <p className="text-gray-600 mt-1">Real-time data from connected client computers</p>
        </div>
        <button
          onClick={() => setShowServerControls(!showServerControls)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Server Controls
        </button>
      </div>

      {showServerControls && (
        <ServerControls clients={clients} onSendCommand={onSendCommand} />
      )}

      <SystemOverview
        totalClients={clients.length}
        onlineClients={onlineClients.length}
        warningClients={warningClients.length}
        avgCpu={onlineClients.reduce((acc, c) => acc + c.cpu, 0) / onlineClients.length || 0}
        avgVoltage={onlineClients.reduce((acc, c) => acc + c.voltage, 0) / onlineClients.length || 0}
      />

      {/* Voltage Alerts for clients with issues */}
      {warningClients.map((client) => (
        <VoltageAlert
          key={`alert-${client.id}`}
          voltage={client.voltage}
          clientId={client.id}
          hostname={client.hostname}
        />
      ))}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} onSendCommand={onSendCommand} />
        ))}
      </div>

      {clients.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            <Activity className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No clients found</h3>
          <p className="text-gray-600">
            No monitoring clients match your current filters. Try adjusting your search or status filter.
          </p>
        </div>
      )}
    </div>
  );
}