
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
  ArrowLeft,
  RefreshCw,
  LogOut,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Session Terminated", description: "Admin Core protocols deactivated." });
    router.push('/admin/login');
  };

  const stats = [
    { label: 'Total Revenue', value: '$1.2M', icon: BarChart3, color: 'text-indigo-500' },
    { label: 'Active Users', value: '42.5k', icon: Users, color: 'text-blue-500' },
    { label: 'System Nodes', value: '128/128', icon: Cpu, color: 'text-emerald-500' },
    { label: 'Uptime', value: '99.99%', icon: Activity, color: 'text-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 font-headline">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-8">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <ShieldAlert size={24} className="text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-white">Admin Core <span className="text-indigo-500">Workplace</span></h1>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-12">Global System Oversight Protocol v4.2</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl border-white/5 bg-white/5 hover:bg-white/10 text-white font-black uppercase text-[10px] tracking-widest h-12 px-6">
              <RefreshCw size={14} className="mr-2" /> Sync Nodes
            </Button>
            <Button onClick={handleLogout} className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase text-[10px] tracking-widest h-12 px-6">
              <LogOut size={14} className="mr-2" /> Terminate
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <Card key={i} className="bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="bg-white/5 p-3 rounded-xl">
                    <s.icon className={s.color} size={24} />
                  </div>
                  <Badge className="bg-white/5 text-white border-none text-[8px] font-black uppercase">Live Stream</Badge>
                </div>
                <div className="mt-4 space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{s.label}</p>
                  <p className="text-3xl font-black text-white">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Security Incidents */}
          <Card className="lg:col-span-2 bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-indigo-400">Security Audit Log</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {[
                  { event: 'Unauthorized Access Blocked', node: 'Node-04', time: '2m ago', level: 'High' },
                  { event: 'Database Snapshot Complete', node: 'Core-DB', time: '15m ago', level: 'Low' },
                  { event: 'Personnel Login: ROOT-ADMIN-01', node: 'Secure-Portal', time: '1h ago', level: 'Info' },
                  { event: 'API Rate Limit Triggered', node: 'Gateway-01', time: '2h ago', level: 'Med' },
                ].map((log, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-1.5 h-1.5 rounded-full ${log.level === 'High' ? 'bg-red-500' : 'bg-indigo-500'}`} />
                      <div>
                        <p className="text-xs font-bold text-white">{log.event}</p>
                        <p className="text-[9px] font-black uppercase text-slate-500 tracking-tighter">{log.node} • {log.time}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-white/10 text-[8px] font-black uppercase">{log.level}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <Card className="bg-slate-900/50 border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-indigo-400">Node Synchronization</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {[
                { label: 'Compute Engine', value: 85, icon: Cpu },
                { label: 'Mainframe Database', value: 42, icon: Database },
                { label: 'Global CDN', value: 98, icon: Globe },
                { label: 'Vault Encryption', value: 100, icon: Lock },
              ].map((node, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <node.icon size={14} className="text-indigo-500" />
                      <span>{node.label}</span>
                    </div>
                    <span className="text-white">{node.value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${node.value}%` }} />
                  </div>
                </div>
              ))}
              
              <div className="pt-4">
                <Button className="w-full h-12 bg-white text-slate-950 hover:bg-slate-200 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-2xl">
                  <Zap size={14} className="mr-2 fill-current" /> Optimize Performance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
