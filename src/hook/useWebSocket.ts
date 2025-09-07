import { useState, useEffect, useRef } from 'react';
import { ClientData, ProcessInfo } from '../types/monitoring';

interface RawClientData {
  id: string;
  hostname: string;
  systemData?: {
    cpu: number;
    memory: number;
    voltage: number;
    processes: ProcessInfo[];
  };
  lastSeen: string;
  ipAddress: string;
}

export function useWebSocket(url: string) {
  const [clients, setClients] = useState<ClientData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
          console.log('Connected to monitoring server');
          setIsConnected(true);
          
          // Identify as dashboard
          ws.send(JSON.stringify({
            type: 'dashboard_connect'
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.type === 'client_list') {
              // Convert server data to ClientData format
              const formattedClients: ClientData[] = data.clients.map((client: RawClientData) => ({
                id: client.id,
                hostname: client.hostname,
                status: client.systemData ? 'online' : 'offline',
                cpu: client.systemData?.cpu || 0,
                memory: client.systemData?.memory || 0,
                voltage: client.systemData?.voltage || 0,
                lastSeen: new Date(client.lastSeen),
                processes: client.systemData?.processes || [],
                ipAddress: client.ipAddress
              }));
              
              setClients(formattedClients);
            }
            
            if (data.type === 'client_update') {
              setClients(prevClients => 
                prevClients.map(client => 
                  client.id === data.clientId 
                    ? {
                        ...client,
                        cpu: data.data.cpu,
                        memory: data.data.memory,
                        voltage: data.data.voltage,
                        processes: data.data.processes,
                        lastSeen: new Date(),
                        status: 'online'
                      }
                    : client
                )
              );
            }
            
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        ws.onclose = () => {
          console.log('Disconnected from monitoring server');
          setIsConnected(false);
          
          // Attempt to reconnect after 3 seconds
          setTimeout(connect, 3000);
        };

        ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          setIsConnected(false);
        };

      } catch (error) {
        console.error('Error connecting to WebSocket:', error);
        setTimeout(connect, 3000);
      }
    };

    connect();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [url]);

  const sendCommand = (clientId: string, command: string) => {
    if (wsRef.current && isConnected) {
      wsRef.current.send(JSON.stringify({
        type: 'send_command',
        clientId,
        command
      }));
    }
  };

  return { clients, isConnected, sendCommand };
}