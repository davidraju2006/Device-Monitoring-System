import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { ConnectionStatus } from './components/ConnectionStatus';
import { useWebSocket } from './hook/useWebSocket';
import { ClientData } from './types/monitoring';

function App() {
  const { clients, isConnected, sendCommand } = useWebSocket('ws://192.168.0.104:3001');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredClients = clients.filter((client: ClientData) => {
    const matchesSearch = client.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.hostname.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || client.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <ConnectionStatus isConnected={isConnected} />
      <Header 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        clientCount={clients.length}
        onlineCount={clients.filter((c: ClientData) => c.status === 'online').length}
      />
      <Dashboard clients={filteredClients} onSendCommand={sendCommand} />
    </div>
  );
}

export default App;
