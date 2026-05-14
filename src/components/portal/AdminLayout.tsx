"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState, useEffect } from "react";
import {
  Activity, LayoutDashboard, Map, Brain, Bell, Hospital,
  Users, Upload, BarChart3, Settings, LogOut, Menu, X, ChevronRight, Shield
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { createClient } from "@/../supabase/client";

const navItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Command Center" },
  { href: "/admin/heatmap", icon: Map, label: "Live Heatmap" },
  { href: "/admin/predictions", icon: Brain, label: "AI Predictions" },
  { href: "/admin/alerts/manage", icon: Bell, label: "Broadcast Alerts" },
  { href: "/admin/hospitals", icon: Hospital, label: "Hospital Network" },
  { href: "/admin/users", icon: Users, label: "Platform Users" },
  { href: "/admin/data", icon: Upload, label: "Transmitted Data" },
  { href: "/admin/analytics", icon: BarChart3, label: "Population Analytics" },
  { href: "/admin/settings", icon: Settings, label: "System Config" },
];

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminName, setAdminName] = useState<string>("Admin");
  const supabase = createClient();

  useEffect(() => {
    async function fetchAdmin() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('full_name')
          .eq('user_id', user.id)
          .single();
        
        if (profile?.full_name) {
          setAdminName(profile.full_name);
        }
      }
    }
    fetchAdmin();

    const channel = supabase
      .channel('admin_profile_updates')
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'user_profiles' 
      }, (payload) => {
        if (payload.new.full_name) setAdminName(payload.new.full_name);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex jagaruka-bg">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-background/50 backdrop-blur-2xl border-r border-border flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full shadow-2xl"}`}>
        <div className="p-6 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4FC3F7] to-[#00E676] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-[#4FC3F7]/20">
              <Shield className="w-5 h-5 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-xl tracking-tight">Jagaruka <span className="text-[#4FC3F7]">HQ</span></span>
          </Link>
          
          <div className="mt-6 p-4 rounded-2xl bg-foreground/[0.03] border border-border shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#4FC3F7]/10 border border-[#4FC3F7]/20 flex items-center justify-center text-[#4FC3F7] font-bold text-sm shadow-inner">
              {adminName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate tracking-tight">{adminName}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#4FC3F7] animate-pulse" />
                <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Administrator</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${active ? "bg-[#4FC3F7]/10 text-[#4FC3F7] border border-[#4FC3F7]/20 shadow-lg shadow-[#4FC3F7]/5" : "text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03]"}`}
                onClick={() => setSidebarOpen(false)}>
                <Icon className={`w-4 h-4 flex-shrink-0 ${active ? "animate-pulse" : ""}`} />
                {item.label}
                {active && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border flex flex-col gap-3">
          <div className="flex items-center justify-between px-2">
            <ThemeToggle />
            <div className="w-px h-6 bg-border" />
            <span className="text-[10px] font-bold text-foreground/20 font-mono-data tracking-widest uppercase">CORE 7.1</span>
          </div>
          <Link href="/auth/select-portal" className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-foreground/40 hover:text-[#FF3B3B] hover:bg-[#FF3B3B]/10 hover:border-[#FF3B3B]/20 border border-transparent transition-all font-space">
            <LogOut className="w-4 h-4" />
            Exit Portal
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden animate-in fade-in duration-300" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen transition-all duration-300">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 rounded-lg bg-foreground/5">
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-syne font-bold text-xl tracking-tighter">Jagaruka <span className="text-[#4FC3F7]">HQ</span></span>
          <div className="w-9 h-9 rounded-xl bg-[#4FC3F7]/10 flex items-center justify-center text-[#4FC3F7] font-bold text-sm">
            {adminName.charAt(0)}
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
