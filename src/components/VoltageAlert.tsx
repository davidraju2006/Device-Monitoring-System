
import { AlertTriangle, Shield, Zap, Power } from 'lucide-react';
import { VoltageStatus } from '../types/monitoring';

interface VoltageAlertProps {
  voltage: number;
  status?: VoltageStatus;
  clientId: string;
  hostname: string;
}

export function VoltageAlert({ voltage, clientId, hostname }: Omit<VoltageAlertProps, 'status'>) {
  const getAlertConfig = () => {
    if (voltage > 5.5) {
      return {
        icon: Shield,
        title: '🚨 CRITICAL SECURITY ALERT',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-800',
        iconColor: 'text-red-600',
        message: 'POTENTIAL USB KILLER DETECTED',
        description: 'Voltage exceeds safe limits. This could be a malicious USB device designed to damage hardware.',
        action: 'DISCONNECT IMMEDIATELY and inspect the USB device.'
      };
    } else if (voltage > 5.2) {
      return {
        icon: AlertTriangle,
        title: '⚠️ Critical Overvoltage',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-800',
        iconColor: 'text-red-600',
        message: 'Dangerous overvoltage detected',
        description: 'Voltage is critically high and may damage connected devices.',
        action: 'Check power adapter and USB connections immediately.'
      };
    } else if (voltage > 5.05) {
      return {
        icon: Zap,
        title: '⚡ Overvoltage Warning',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-800',
        iconColor: 'text-yellow-600',
        message: 'Voltage above normal range',
        description: 'Power supply may be providing excessive voltage.',
        action: 'Monitor closely and consider replacing power adapter.'
      };
    } else if (voltage < 4.8) {
      return {
        icon: Power,
        title: '🔋 Critical Undervoltage',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-800',
        iconColor: 'text-red-600',
        message: 'Power supply failure detected',
        description: 'Voltage is critically low and may cause system instability.',
        action: 'Replace power supply or check connections immediately.'
      };
    } else if (voltage < 4.9) {
      return {
        icon: AlertTriangle,
        title: '⚠️ Undervoltage Warning',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-800',
        iconColor: 'text-orange-600',
        message: 'Weak power supply detected',
        description: 'Power supply may be failing or overloaded.',
        action: 'Consider upgrading power supply or reducing load.'
      };
    } else {
      return {
        icon: Zap,
        title: '⚡ Voltage Drift',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-800',
        iconColor: 'text-yellow-600',
        message: 'Voltage outside optimal range',
        description: 'Power supply voltage is drifting from ideal 5.0V.',
        action: 'Monitor power supply performance.'
      };
    }
  };

  const config = getAlertConfig();
  const IconComponent = config.icon;

  return (
    <div className={`p-4 rounded-lg border-2 ${config.bgColor} ${config.borderColor} mb-4`}>
      <div className="flex items-start space-x-3">
        <IconComponent className={`h-6 w-6 ${config.iconColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className={`font-bold ${config.textColor} mb-1`}>
            {config.title}
          </h4>
          <p className={`font-semibold ${config.textColor} mb-2`}>
            {config.message}
          </p>
          <p className={`text-sm ${config.textColor} mb-2 opacity-90`}>
            <strong>Client:</strong> {hostname} ({clientId}) - <strong>Voltage:</strong> {voltage.toFixed(2)}V
          </p>
          <p className={`text-sm ${config.textColor} mb-3 opacity-80`}>
            {config.description}
          </p>
          <div className={`text-sm font-medium ${config.textColor} bg-white/50 p-2 rounded border`}>
            <strong>Recommended Action:</strong> {config.action}
          </div>
        </div>
      </div>
    </div>
  );
}