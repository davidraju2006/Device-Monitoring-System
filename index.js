import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const server = createServer(app);

const HOST = 'your ip address';
const wss = new WebSocketServer({ server });


const CLIENT_SERVER_IPS = [
  "your ip address"
];

app.use(cors());
app.use(express.json());


const connectedClients = new Map();


wss.on('connection', (ws, req) => {
  console.log('New WebSocket connection from:', req.socket.remoteAddress);
  
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      
      if (data.type === 'client_register') {
      
        const clientId = data.clientId || uuidv4();
        const clientInfo = {
          id: clientId,
          hostname: data.hostname,
          ipAddress: req.socket.remoteAddress,
          ws: ws,
          lastSeen: new Date(),
          status: 'online',
          isClientServer: CLIENT_SERVER_IPS.includes(req.socket.remoteAddress)
        };
        
        connectedClients.set(clientId, clientInfo);
        
      
        ws.send(JSON.stringify({
          type: 'registration_success',
          clientId: clientId
        }));
        
        console.log(`Client registered: ${data.hostname} (${clientId})${clientInfo.isClientServer ? ' [Client Server]' : ''}`);
        
        
        broadcastClientList();
      }
      
      if (data.type === 'system_data') {
       
        const client = connectedClients.get(data.clientId);
        if (client) {
          client.lastSeen = new Date();
          client.systemData = data.data;
          
         
          broadcastToType('dashboard', {
            type: 'client_update',
            clientId: data.clientId,
            data: data.data
          });
        }
      }
      
      if (data.type === 'dashboard_connect') {
        
        ws.clientType = 'dashboard';
        
        
        const clientList = Array.from(connectedClients.values()).map(client => ({
          id: client.id,
          hostname: client.hostname,
          ipAddress: client.ipAddress,
          lastSeen: client.lastSeen,
          status: client.status,
          systemData: client.systemData || null,
          isClientServer: client.isClientServer
        }));
        
        ws.send(JSON.stringify({
          type: 'client_list',
          clients: clientList
        }));
      }
      
    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
    }
  });
  
  ws.on('close', () => {
    
    for (const [clientId, client] of connectedClients.entries()) {
      if (client.ws === ws) {
        connectedClients.delete(clientId);
        console.log(`Client disconnected: ${client.hostname} (${clientId})`);
        broadcastClientList();
        break;
      }
    }
  });
  
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

function broadcastToType(type, message) {
  wss.clients.forEach(client => {
    if (client.readyState === 1 && client.clientType === type) {
      client.send(JSON.stringify(message));
    }
  });
}

function broadcastClientList() {
  const clientList = Array.from(connectedClients.values()).map(client => ({
    id: client.id,
    hostname: client.hostname,
    ipAddress: client.ipAddress,
    lastSeen: client.lastSeen,
    status: client.status,
    systemData: client.systemData || null,
    isClientServer: client.isClientServer
  }));

  broadcastToType('dashboard', {
    type: 'client_list',
    clients: clientList
  });
}


app.get('/api/clients', (req, res) => {
  const clientList = Array.from(connectedClients.values()).map(client => ({
    id: client.id,
    hostname: client.hostname,
    ipAddress: client.ipAddress,
    lastSeen: client.lastSeen,
    status: client.status,
    systemData: client.systemData || null
  }));
  
  res.json(clientList);
});

app.post('/api/clients/:id/command', (req, res) => {
  const clientId = req.params.id;
  const client = connectedClients.get(clientId);
  
  if (!client) {
    return res.status(404).json({ error: 'Client not found' });
  }
  

  client.ws.send(JSON.stringify({
    type: 'command',
    command: req.body.command
  }));
  
  res.json({ success: true });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, HOST, () => {
  console.log(`Monitoring server running on http://${HOST}:${PORT}`);
  console.log(`WebSocket server ready for client connections`);
});
