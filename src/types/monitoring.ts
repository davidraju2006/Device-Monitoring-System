export interface ProcessInfo {
  name: string;
  cpu: number;
  memory: number;
}

export interface ClientData {
  id: string;
  hostname: string;
  status: 'online' | 'offline' | 'warning';
  cpu: number;
  memory: number;
  voltage: number;
  lastSeen: Date;
  processes: ProcessInfo[];
  ipAddress: string;
}

export interface VoltageStatus {
  isAlert: boolean;
  color: string;
  status: string;
}