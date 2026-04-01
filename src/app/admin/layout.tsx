
"use client";

import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Terminal, ShieldAlert } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-950 font-headline selection:bg-indigo-500/30">
        <AdminSidebar />
        <SidebarInset className="flex flex-col bg-slate-950 border-none">
          {/* Top Bar for Mobile/Desktop Content Trigger */}
          <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-slate-400 hover:text-indigo-400" />
              <div className="h-4 w-px bg-white/10" />
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                <Terminal size={12} className="text-indigo-500" />
                <span className="hidden sm:inline">Node: Secure-Portal-01 • Active Stream</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                <span className="text-[8px] font-black uppercase text-indigo-400 tracking-widest">System Sync Active</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
