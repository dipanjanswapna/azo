
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShieldAlert, 
  Users, 
  BarChart3, 
  Activity, 
  Cpu, 
  Database, 
  Globe, 
  Lock,
  RefreshCw,
  Zap,
  Terminal,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const stats = [
    { label: 'Global Revenue', value: '$1.2M', icon: BarChart3, color: 'text-indigo-500' },
    { label: 'Active Users', value: '42.5k', icon: Users, color: 'text-blue-500' },
    { label: 'System Nodes', value: '128/128', icon: Cpu, color: 'text-emerald-500' },
    { label: 'Uptime', value: '99.99%', icon: Activity, color: 'text-orange-500' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            System <span className="text-indigo-500">Overview</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] ml-1">
            Real-time heuristic synchronization protocol
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-white/5 bg-white/5 hover:bg-white/10 text-white font-black uppercase text-[10px] tracking-widest h-12 px-6">
            <RefreshCw size={14} className="mr-2" /> Force Sync
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card key={i} className="bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl hover:border-indigo-500/20 transition-all group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="bg-white/5 p-3 rounded-xl group-hover:bg-indigo-600/20 transition-colors">
                  <s.icon className={s.color} size={24} />
                </div>
                <Badge className="bg-indigo-500/10 text-indigo-400 border-none text-[8px] font-black uppercase tracking-widest">Real-time</Badge>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{s.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-black text-white">{s.value}</p>
                  <span className="text-[10px] font-bold text-emerald-500 flex items-center"><ArrowUpRight size={10} /> 12%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Security Incidents */}
        <Card className="lg:col-span-2 bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
          <CardHeader className="border-b border-white/5 bg-white/5 py-6">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-indigo-400 flex items-center gap-2">
              <Terminal size={16} /> Security Audit Log
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { event: 'Unauthorized Access Blocked', node: 'Node-04', time: '2m ago', level: 'High' },
                { event: 'Database Snapshot Complete', node: 'Core-DB', time: '15m ago', level: 'Low' },
                { event: 'Personnel Login: ROOT-ADMIN-01', node: 'Secure-Portal', time: '1h ago', level: 'Info' },
                { event: 'API Rate Limit Triggered', node: 'Gateway-01', time: '2h ago', level: 'Med' },
                { event: 'System Optimization Initiated', node: 'Cloud-Sync', time: '4h ago', level: 'Info' },
              ].map((log, i) => (
                <div key={i} className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-default">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${log.level === 'High' ? 'bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-indigo-500'}`} />
                    <div>
                      <p className="text-xs md:text-sm font-bold text-white uppercase tracking-tight">{log.event}</p>
                      <p className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{log.node} • {log.time}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-white/10 text-[8px] font-black uppercase hidden sm:flex">{log.level}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card className="bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
          <CardHeader className="border-b border-white/5 bg-white/5 py-6">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-indigo-400 flex items-center gap-2">
              <Activity size={16} /> Node Health
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {[
              { label: 'Compute Engine', value: 85, icon: Cpu },
              { label: 'Mainframe Database', value: 42, icon: Database },
              { label: 'Global CDN', value: 98, icon: Globe },
              { label: 'Vault Encryption', value: 100, icon: Lock },
            ].map((node, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <node.icon size={14} className="text-indigo-500" />
                    <span>{node.label}</span>
                  </div>
                  <span className={cn(node.value < 50 ? "text-amber-500" : "text-white")}>{node.value}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={cn(
                      "h-full transition-all duration-1000",
                      node.value < 50 ? "bg-amber-500" : "bg-indigo-600"
                    )} 
                    style={{ width: `${node.value}%` }} 
                  />
                </div>
              </div>
            ))}
            
            <div className="pt-6">
              <Button className="w-full h-14 bg-white text-slate-950 hover:bg-slate-200 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-2xl transition-all active:scale-95 group">
                <Zap size={14} className="mr-2 fill-current group-hover:animate-pulse" /> Optimize Performance
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
