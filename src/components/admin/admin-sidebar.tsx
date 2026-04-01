
"use client";

import * as React from "react";
import { 
  LayoutDashboard, 
  Package, 
  Store, 
  Users, 
  ShieldAlert, 
  Settings, 
  LogOut, 
  Terminal,
  Zap,
  ChevronRight,
  Cpu,
  Database,
  Globe
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Core Operations",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, url: "/admin/dashboard" },
      { title: "User Sync", icon: Users, url: "#" },
      { title: "Order Stream", icon: Zap, url: "#" },
    ],
  },
  {
    label: "Inventory Control",
    items: [
      { title: "Global Catalog", icon: Package, url: "#" },
      { title: "Branch Nodes", icon: Store, url: "#" },
    ],
  },
  {
    label: "System Security",
    items: [
      { title: "Security Logs", icon: ShieldAlert, url: "#" },
      { title: "Core Settings", icon: Settings, url: "#" },
    ],
  },
];

export function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({ title: "Session Terminated", description: "Admin Core protocols deactivated." });
    router.push('/admin/login');
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5 bg-slate-950 text-slate-200">
      <SidebarHeader className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shrink-0 shadow-lg shadow-indigo-600/20">
            <ShieldAlert size={20} className="text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-black uppercase tracking-tighter text-white">Admin <span className="text-indigo-500">Core</span></span>
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500">v4.2 Protocol</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-slate-950 scrollbar-none">
        {NAV_ITEMS.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 px-4 mb-2">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.url}
                      className={cn(
                        "h-11 px-4 transition-all duration-300 rounded-none border-l-2 border-transparent",
                        pathname === item.url ? "bg-indigo-600/10 text-indigo-400 border-indigo-600" : "hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <a href={item.url} className="flex items-center gap-3">
                        <item.icon size={18} className={cn(pathname === item.url ? "text-indigo-400" : "text-slate-500")} />
                        <span className="text-[11px] font-black uppercase tracking-widest">{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-white/5 bg-slate-900/50">
        <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-9 w-9 border-2 border-indigo-500/20 rounded-xl">
            <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
            <AvatarFallback className="bg-indigo-600 text-white font-black text-[10px]">AD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-black text-white truncate uppercase tracking-tight">ROOT-ADMIN-01</span>
            <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest">Global Master</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={handleLogout}
              className="h-11 w-full bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white transition-all rounded-xl border border-red-600/20"
            >
              <LogOut size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest group-data-[collapsible=icon]:hidden">Terminate Session</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
