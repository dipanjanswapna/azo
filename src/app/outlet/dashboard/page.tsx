
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Store, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  AlertTriangle,
  Scan,
  Users,
  Clock,
  LogOut,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function OutletDashboard() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Personnel Signed Out", description: "Branch synchronization terminated." });
    router.push('/outlet/login');
  };

  const branchStats = [
    { label: 'Today\'s Sales', value: '$12,450', icon: TrendingUp, trend: '+12%' },
    { label: 'Active Walk-ins', value: '42', icon: Users, trend: 'Normal' },
    { label: 'Orders Staged', value: '18', icon: ShoppingBag, trend: 'High' },
    { label: 'Low Stock SKU', value: '5', icon: AlertTriangle, trend: 'Critical' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-headline">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl shadow-lg">
                <Store size={24} className="text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-primary">ShopSync <span className="text-neutral-900">Outlet Hub</span></h1>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-12">
              <MapPin size={12} className="text-primary" />
              <span>ShopSync Central - Dhaka • Branch ID: BR-1</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border flex items-center gap-3">
              <Clock size={16} className="text-primary" />
              <span className="text-[10px] font-black uppercase">Shift: 09:00 - 18:00</span>
            </div>
            <Button onClick={handleLogout} variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5 font-black uppercase text-[10px] h-12 px-6">
              <LogOut size={14} className="mr-2" /> End Shift
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {branchStats.map((s, i) => (
            <Card key={i} className="border-none shadow-xl rounded-2xl overflow-hidden bg-white group hover:scale-[1.02] transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="bg-primary/5 p-3 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <s.icon size={24} />
                  </div>
                  <Badge variant={s.trend === 'Critical' ? 'destructive' : 'secondary'} className="text-[8px] font-black uppercase rounded-full">{s.trend}</Badge>
                </div>
                <div className="mt-4 space-y-1">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{s.label}</p>
                  <p className="text-3xl font-black text-neutral-900">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stock Alerts */}
          <Card className="lg:col-span-2 border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-primary/5 p-6 flex flex-row items-center justify-between border-b border-primary/10">
              <div>
                <CardTitle className="text-sm font-black uppercase tracking-widest text-primary">Inventory Watchlist</CardTitle>
                <CardDescription className="text-[9px] font-bold uppercase tracking-tight">Immediate Restock Required</CardDescription>
              </div>
              <Button size="sm" className="bg-primary rounded-xl h-9 font-black uppercase text-[9px] tracking-widest shadow-lg">
                <Scan size={14} className="mr-2" /> Scanner
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-primary/5">
                {[
                  { name: 'Sync Prime Headphones', sku: 'SP-H-100-BLK', stock: 2, status: 'Critcal' },
                  { name: 'SyncWatch Pro 2', sku: 'SW-P2-200', stock: 4, status: 'Low' },
                  { name: 'MacBook Pro M3 Max', sku: 'MBP-M3-MAX', stock: 1, status: 'Critcal' },
                  { name: 'Gaming Mouse G502', sku: 'LOG-G502', stock: 8, status: 'Normal' },
                ].map((item, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-neutral-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center border-2 border-white shadow-sm">
                        <Package size={20} className="text-primary/40" />
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase text-neutral-800">{item.name}</p>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">SKU: {item.sku}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-black ${item.status === 'Critcal' ? 'text-destructive' : 'text-primary'}`}>{item.stock} Units</p>
                      <p className="text-[8px] font-black uppercase opacity-40">{item.status} Status</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-primary text-white">
            <CardHeader className="p-6 border-b border-white/10">
              <CardTitle className="text-sm font-black uppercase tracking-widest">Personnel Workplace</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {[
                { label: 'Process Return Protocol', desc: 'Warranty & QC verification' },
                { label: 'Restock Synchronization', desc: 'Update warehouse levels' },
                { label: 'Personnel Shift Log', desc: 'Record attendance & tasks' },
                { label: 'Price Label Generation', desc: 'Print new SKU stickers' },
              ].map((action, i) => (
                <button key={i} className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-xl text-left transition-all group flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest">{action.label}</p>
                    <p className="text-[9px] font-bold opacity-60 mt-0.5">{action.desc}</p>
                  </div>
                  <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
