
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  ShieldAlert, 
  Lock, 
  Cpu, 
  Fingerprint, 
  ArrowLeft,
  Key,
  Terminal,
  Activity,
  FlaskConical
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ id: '', key: '', totp: '' });

  const handleAdminLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Superuser Access Granted",
        description: "Global system protocols and database master-stream synchronized.",
      });
      router.push('/admin/dashboard');
    }, 2000);
  };

  const handleDemoLogin = () => {
    setFormData({ id: 'ROOT-DEMO-MASTER', key: 'admin-secret-2024', totp: '123456' });
    toast({
      title: "Admin Override Initiated",
      description: "Synchronizing high-security test token...",
    });
    setTimeout(() => handleAdminLogin(), 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      {/* Cybersecurity Visual Cues */}
      <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/30" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-overlay" />
      </div>
      <div className="absolute -top-48 -right-48 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      
      <div className="w-full max-w-[480px] space-y-8 relative z-10">
        <div className="flex justify-center">
          <Link href="/" className="flex flex-col items-center gap-2 group">
            <span className="font-headline font-black text-3xl text-white tracking-tighter uppercase">ShopSync <span className="text-indigo-500">Core</span></span>
            <div className="h-0.5 w-16 bg-indigo-500 rounded-full transition-all group-hover:w-32" />
          </Link>
        </div>

        <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-slate-900/80 backdrop-blur-xl border border-white/5">
          <CardHeader className="bg-indigo-600 p-10 text-white text-center space-y-3 relative">
            <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-2 shadow-2xl backdrop-blur-md border border-white/20 animate-pulse">
              <ShieldAlert size={40} />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl font-black uppercase tracking-tighter">Admin Portal</CardTitle>
              <CardDescription className="text-indigo-100/70 font-black text-[10px] uppercase tracking-[0.2em]">Administrator Command Center</CardDescription>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 opacity-40">
              <Activity size={12} className="text-white" />
              <span className="text-[8px] font-black uppercase">Live Node</span>
            </div>
          </CardHeader>
          
          <CardContent className="p-10">
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-indigo-300/60 ml-1">Superuser Identity</Label>
                  <div className="relative">
                    <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500/40" size={18} />
                    <Input 
                      placeholder="ROOT-ADMIN-01" 
                      required 
                      value={formData.id}
                      onChange={(e) => setFormData({...formData, id: e.target.value})}
                      className="pl-12 h-14 rounded-2xl border-white/5 bg-slate-800/50 text-white focus:ring-indigo-500 focus:border-indigo-500 font-bold placeholder:text-slate-600" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-indigo-300/60">Master Key</Label>
                    <button type="button" className="text-[9px] font-black uppercase text-indigo-400 hover:text-indigo-300 underline underline-offset-4">Vault Reset</button>
                  </div>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500/40" size={18} />
                    <Input 
                      type="password" 
                      placeholder="••••••••••••" 
                      required 
                      value={formData.key}
                      onChange={(e) => setFormData({...formData, key: e.target.value})}
                      className="pl-12 h-14 rounded-2xl border-white/5 bg-slate-800/50 text-white focus:ring-indigo-500 focus:border-indigo-500 font-bold placeholder:text-slate-600" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-indigo-300/60 ml-1">Security Token (TOTP)</Label>
                  <div className="relative">
                    <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500/40" size={18} />
                    <Input 
                      placeholder="Enter 6-digit Code" 
                      maxLength={6}
                      value={formData.totp}
                      onChange={(e) => setFormData({...formData, totp: e.target.value})}
                      className="pl-12 h-14 rounded-2xl border-white/5 bg-slate-800/50 text-white focus:ring-indigo-500 focus:border-indigo-500 font-bold placeholder:text-slate-600" 
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center gap-4 mb-2">
                <div className="bg-indigo-500/20 p-2 rounded-xl text-indigo-400">
                  <Cpu size={20} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest">Auth Protocol</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Encrypted AES-256 Stream Active</p>
                </div>
              </div>

              <div className="grid gap-3">
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-indigo-600/30 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <Activity className="animate-spin" size={18} />
                      Synchronizing Core...
                    </>
                  ) : (
                    <>
                      <Lock size={18} />
                      Authorize Session
                    </>
                  )}
                </Button>

                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="w-full h-12 border-dashed border-2 border-indigo-500/30 hover:bg-indigo-500/5 text-indigo-400 rounded-2xl font-black uppercase tracking-widest text-[9px] gap-2"
                >
                  <FlaskConical size={14} /> Quick Sync (Demo Access)
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-colors">
            <ArrowLeft size={14} /> Exit to Public Store
          </Link>
          <div className="flex items-center gap-4 opacity-30">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[8px] font-black uppercase text-white">Security Patch v4.2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
