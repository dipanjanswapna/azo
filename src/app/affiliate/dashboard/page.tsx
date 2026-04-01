
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  DollarSign, 
  MousePointer2, 
  Link as LinkIcon, 
  Globe,
  LogOut,
  CreditCard,
  History,
  Copy,
  Plus
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AffiliateDashboard() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Portal Closed", description: "Affiliate partner session terminated." });
    router.push('/affiliate/login');
  };

  const earnings = [
    { label: 'Available Balance', value: '$1,240.50', icon: DollarSign, color: 'text-emerald-600' },
    { label: 'Total Clicks', value: '15.4k', icon: MousePointer2, color: 'text-blue-600' },
    { label: 'Conversion Rate', value: '3.2%', icon: TrendingUp, color: 'text-orange-600' },
    { label: 'Sync Links', value: '128', icon: LinkIcon, color: 'text-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-headline">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 p-2 rounded-xl shadow-lg">
                <TrendingUp size={24} className="text-white" />
              </div>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-emerald-600">Creator <span className="text-neutral-900">Earnings Hub</span></h1>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-12">Partner Dashboard • test-creator@sync.com</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={handleLogout} variant="outline" className="rounded-xl border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-black uppercase text-[10px] h-12 px-6">
              <LogOut size={14} className="mr-2" /> Exit Dashboard
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {earnings.map((s, i) => (
            <Card key={i} className="border-none shadow-xl rounded-2xl overflow-hidden bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-neutral-50 p-3 rounded-xl">
                    <s.icon className={s.color} size={24} />
                  </div>
                  <Badge variant="outline" className="border-emerald-100 text-emerald-600 text-[8px] font-black uppercase">Synchronized</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{s.label}</p>
                  <p className="text-3xl font-black text-neutral-900">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Top Performing Links */}
          <Card className="lg:col-span-2 border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-emerald-50 p-6 flex flex-row items-center justify-between border-b border-emerald-100">
              <div>
                <CardTitle className="text-sm font-black uppercase tracking-widest text-emerald-600">Top Conversion Links</CardTitle>
                <CardDescription className="text-[9px] font-bold uppercase tracking-tight">Active Campaign Performance</CardDescription>
              </div>
              <Button size="sm" className="bg-emerald-600 rounded-xl h-9 font-black uppercase text-[9px] tracking-widest shadow-lg">
                <Plus size={14} className="mr-2" /> New Link
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-emerald-50">
                {[
                  { name: 'Sony Headphones Campaign', url: 'sync.ly/hp-sony', clicks: '2.4k', income: '$420.50' },
                  { name: 'MacBook M3 Review', url: 'sync.ly/macbook-m3', clicks: '1.8k', income: '$850.00' },
                  { name: 'SyncWatch Showcase', url: 'sync.ly/watch-pro', clicks: '850', income: '$120.00' },
                  { name: 'Gaming Rig Setup', url: 'sync.ly/gaming-pc', clicks: '1.2k', income: '$340.00' },
                ].map((link, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-emerald-50/30 transition-colors">
                    <div className="flex-1">
                      <p className="text-xs font-black uppercase text-neutral-800">{link.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">{link.url}</code>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-emerald-100 text-emerald-600">
                          <Copy size={10} />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-8">
                      <div>
                        <p className="text-[9px] font-black uppercase opacity-40">Clicks</p>
                        <p className="text-sm font-black text-neutral-900">{link.clicks}</p>
                      </div>
                      <div className="min-w-[80px]">
                        <p className="text-[9px] font-black uppercase text-emerald-600/60">Earnings</p>
                        <p className="text-sm font-black text-emerald-600">{link.income}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Wallet / Payments */}
          <div className="space-y-6">
            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-white">
              <CardHeader className="p-6 border-b">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-emerald-600">Earnings Portal</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="bg-neutral-50 p-4 rounded-2xl border-2 border-dashed border-emerald-100 text-center space-y-2">
                  <CreditCard size={32} className="mx-auto text-emerald-200" />
                  <p className="text-[10px] font-black uppercase text-muted-foreground">Linked Method</p>
                  <p className="text-xs font-bold">Bank Sync: **** 4242</p>
                </div>
                
                <Button className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-emerald-600/20 active:scale-95 transition-all">
                  Withdraw Balance
                </Button>
                
                <Button variant="ghost" className="w-full h-12 rounded-xl font-black uppercase text-[10px] tracking-widest gap-2 text-muted-foreground hover:bg-emerald-50 hover:text-emerald-600">
                  <History size={16} /> Payment History
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden bg-emerald-600 text-white p-6 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h3 className="text-lg font-black uppercase tracking-tighter">Growth Protocol</h3>
                <p className="text-[10px] font-bold opacity-80 leading-relaxed uppercase tracking-widest">Share exclusive hardware before release to earn 2x commissions on upcoming pre-orders.</p>
                <Button className="w-full bg-white text-emerald-600 hover:bg-emerald-50 rounded-xl font-black uppercase text-[10px] tracking-widest h-12">Join Campaign</Button>
              </div>
              <Globe size={120} className="absolute -bottom-8 -right-8 opacity-10 rotate-12" />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
