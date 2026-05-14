"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState, useEffect } from "react";
import {
  Activity, LayoutDashboard, Upload, Users, UserPlus,
  BarChart3, Bell, FileText, Settings, LogOut, Menu, X, ChevronRight, Loader2, Hospital
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { createClient } from "@/../supabase/client";

const navItems = [
  { href: "/hospital/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/hospital/upload-data", icon: Upload, label: "Submit Case Data" },
  { href: "/hospital/patients", icon: Users, label: "Patient Records" },
  { href: "/hospital/add-patient", icon: UserPlus, label: "Register Patient" },
  { href: "/hospital/analytics", icon: BarChart3, label: "Outbreak Stats" },
  { href: "/hospital/alerts", icon: Bell, label: "Local Alerts" },
  { href: "/hospital/reports", icon: FileText, label: "Generate Reports" },
  { href: "/hospital/profile", icon: Settings, label: "Facility Profile" },
];

interface HospitalLayoutProps {
  children: ReactNode;
}

export default function HospitalLayout({ children }: HospitalLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hospitalName, setHospitalName] = useState<string>("Hospital");
  const supabase = createClient();

  useEffect(() => {
    async function fetchHospital() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('full_name')
          .eq('user_id', user.id)
          .single();
        
        if (profile?.full_name) {
          setHospitalName(profile.full_name);
        }
      }
    }
    fetchHospital();

    const channel = supabase
      .channel('hospital_profile_updates')
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'user_profiles' 
      }, (payload) => {
        if (payload.new.full_name) setHospitalName(payload.new.full_name);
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
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFB800] to-[#FF3B3B] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-[#FFB800]/20">
              <Hospital className="w-5 h-5 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-xl tracking-tight">Jagaruka <span className="text-[#FFB800]">AI</span></span>
          </Link>
          
          <div className="mt-6 p-4 rounded-2xl bg-foreground/[0.03] border border-border shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/20 flex items-center justify-center text-[#FFB800] font-bold text-sm shadow-inner">
              {hospitalName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate tracking-tight">{hospitalName}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FFB800] animate-pulse" />
                <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Medical Hub</span>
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
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${active ? "bg-[#FFB800]/10 text-[#FFB800] border border-[#FFB800]/20 shadow-lg shadow-[#FFB800]/5" : "text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03]"}`}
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
            <span className="text-[10px] font-bold text-foreground/20 font-mono-data tracking-widest uppercase">MED-OS 4.0</span>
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
          <span className="font-syne font-bold text-xl tracking-tighter">Jagaruka <span className="text-[#FFB800]">AI</span></span>
          <div className="w-9 h-9 rounded-xl bg-[#FFB800]/10 flex items-center justify-center text-[#FFB800] font-bold text-sm">
            {hospitalName.charAt(0)}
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
