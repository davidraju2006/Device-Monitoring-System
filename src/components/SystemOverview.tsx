
import { Monitor, Activity, AlertTriangle, Cpu, Zap } from 'lucide-react';

interface SystemOverviewProps {
  totalClients: number;
  onlineClients: number;
  warningClients: number;
  avgCpu: number;
  avgVoltage: number;
}

export function SystemOverview({ 
  totalClients, 
  onlineClients, 
  warningClients, 
  avgCpu, 
  avgVoltage 
}: SystemOverviewProps) {
  const stats = [
    {
      label: 'Total Clients',
      value: totalClients,
      icon: Monitor,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Online',
      value: onlineClients,
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Warnings',
      value: warningClients,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      label: 'Avg CPU',
      value: `${avgCpu.toFixed(1)}%`,
      icon: Cpu,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Avg Voltage',
      value: `${avgVoltage.toFixed(1)}V`,
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}