import { VoltageStatus } from '../types/monitoring';

export function formatLastSeen(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  if (diff < 60000) { // Less than 1 minute
    return 'Just now';
  } else if (diff < 3600000) { // Less than 1 hour
    const minutes = Math.floor(diff / 60000);
    return `${minutes}m ago`;
  } else if (diff < 86400000) { // Less than 24 hours
    const hours = Math.floor(diff / 3600000);
    return `${hours}h ago`;
  } else {
    const days = Math.floor(diff / 86400000);
    return `${days}d ago`;
  }
}

export function getVoltageStatus(voltage: number): VoltageStatus {
  if (voltage < 200) {
    return {
      isAlert: true,
      color: 'text-red-600',
      status: 'Critical Undervoltage'
    };
  } else if (voltage < 210) {
    return {
      isAlert: true,
      color: 'text-orange-600',
      status: 'Undervoltage Warning'
    };
  } else if (voltage > 250) {
    return {
      isAlert: true,
      color: 'text-red-600',
      status: 'Critical Overvoltage'
    };
  } else if (voltage > 230) {
    return {
      isAlert: true,
      color: 'text-yellow-600',
      status: 'Overvoltage Warning'
    };
  } else if (voltage < 215 || voltage > 225) {
    return {
      isAlert: false,
      color: 'text-yellow-600',
      status: 'Voltage Drift'
    };
  } else {
    return {
      isAlert: false,
      color: 'text-green-600',
      status: 'Normal'
    };
  }
}
