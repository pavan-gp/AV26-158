"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  AlertTriangle, Bell, Bot, MapPin, Stethoscope, ShieldCheck,
  TrendingUp, Hospital, ChevronRight, RefreshCcw, Thermometer, Loader2
} from "lucide-react";
import { createClient } from "@/../supabase/client";

const nearbyHospitals = [
  { name: "City General Hospital", distance: "1.2 km", beds: 87, status: "normal" },
  { name: "Metro Medical Center", distance: "2.4 km", beds: 23, status: "high_load" },
  { name: "Riverside Hospital", distance: "3.1 km", beds: 61, status: "normal" },
];

const tips = [
  "Eliminate standing water around your home to remove mosquito breeding sites",
  "Use mosquito repellent containing DEET when outdoors, especially at dawn/dusk",
  "Wear long-sleeved clothing in high-risk areas",
  "Monitor for symptoms: fever, severe headache, pain behind eyes, joint pain",
];

const riskColors: Record<string, string> = {
  high: "#FF3B3B",
  medium: "#FFB800",
  low: "#00E676",
  normal: "#00E676",
  high_load: "#FFB800",
  emergency: "#FF3B3B",
};

export default function UserDashboardContent() {
  const [userName, setUserName] = useState<string>("User");
  const [loading, setLoading] = useState(true);
  const [activeAlerts, setActiveAlerts] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: userRecord } = await supabase
          .from('users')
          .select('name')
          .eq('id', user.id)
          .single();
        
        if (userRecord?.name) {
          setUserName(userRecord.name);
        } else if (user.user_metadata?.full_name) {
          setUserName(user.user_metadata.full_name);
        }
      }
      setLoading(false);
    }
    fetchUser();

    async function fetchAlerts() {
      const { data } = await supabase
        .from('alerts')
        .select('*')
        .in('target_audience', ['all', 'user'])
        .order('created_at', { ascending: false })
        .limit(5);
      if (data) setActiveAlerts(data);
    }
    fetchAlerts();

    const channel = supabase
      .channel('dashboard_updates')
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'users' 
      }, (payload) => {
        setUserName(payload.new.name);
      })
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'alerts'
      }, (payload) => {
        setActiveAlerts(prev => [payload.new, ...prev].slice(0, 5));
      })
      .subscribe();

    // Fallback: Poll every 3 seconds to ensure real-time sync
    const interval = setInterval(() => {
      fetchAlerts();
    }, 3000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#00E676]/10 text-[#00E676] text-[10px] font-bold uppercase tracking-widest border border-[#00E676]/20">
             System Operational
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Hi, {loading ? <Loader2 className="w-6 h-6 animate-spin inline opacity-20" /> : userName.split(' ')[0]}
          </h1>
          <div className="flex items-center gap-3 text-foreground/40 text-xs font-bold font-space uppercase tracking-wider">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              North Zone HQ
            </div>
            <div className="w-1 h-1 rounded-full bg-foreground/20" />
            <div className="flex items-center gap-1.5">
              <RefreshCcw className="w-3 h-3" />
              Live Sync Active
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/user/alerts" className="relative p-3 rounded-2xl bg-foreground/[0.03] border border-border hover:bg-foreground/[0.05] transition-all group">
            <Bell className="w-5 h-5 text-foreground/40 group-hover:text-[#FF3B3B] transition-colors" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FF3B3B] rounded-full border-2 border-background animate-pulse" />
          </Link>
          <Link href="/user/profile" className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl bg-foreground/[0.03] border border-border hover:bg-foreground/[0.05] transition-all group">
            <div className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center text-foreground/40 font-bold text-xs group-hover:bg-[#4FC3F7]/10 group-hover:text-[#4FC3F7] transition-all">
               {userName.charAt(0)}
            </div>
            <span className="text-xs font-bold text-foreground/60 group-hover:text-foreground transition-colors">Account</span>
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left Column: Risk & Quick Actions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Risk Card */}
          <div className="jagaruka-card-danger p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF3B3B]/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FF3B3B] animate-pulse shadow-[0_0_8px_#FF3B3B]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3B3B]">Real-time Risk Index</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-syne text-6xl font-black text-[#FF3B3B] tracking-tighter">HIGH</span>
                  <span className="font-mono-data text-2xl font-bold text-[#FF3B3B]/40">78%</span>
                </div>
                <p className="text-sm font-medium text-foreground/40 font-space leading-tight max-w-[280px]">
                  Outbreak probability exceeds safety thresholds in your immediate vicinity.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                 <div className="w-20 h-20 rounded-3xl bg-[#FF3B3B]/10 border border-[#FF3B3B]/20 flex items-center justify-center shadow-inner">
                    <AlertTriangle className="w-10 h-10 text-[#FF3B3B] animate-pulse-risk" />
                 </div>
                 <Link href="/user/symptom-checker" className="px-4 py-2 bg-[#FF3B3B] text-white rounded-xl text-[10px] font-black uppercase tracking-widest text-center hover:scale-[1.05] transition-all active:scale-[0.95]">
                    Run Diagnostic
                 </Link>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-foreground/[0.05] flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-foreground/10" />
                ))}
                <span className="ml-4 text-[10px] font-bold text-foreground/30 uppercase self-center tracking-tighter">847 Analysts Active</span>
              </div>
              <span className="text-[10px] font-mono-data font-bold text-[#FF3B3B]/50 tracking-tighter italic">Ref: DG-ALPHA-0192</span>
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { href: "/user/symptom-checker", icon: Stethoscope, label: "Diagnosis", color: "#00E676", sub: "Check Up" },
              { href: "/user/alerts", icon: Bell, label: "Advisories", color: "#FF3B3B", sub: "3 Active" },
              { href: "/user/nearby-hospitals", icon: Hospital, label: "Hospitals", color: "#FFB800", sub: "Locate" },
              { href: "/user/chatbot", icon: Bot, label: "Health AI", color: "#4FC3F7", sub: "Consult" },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <Link key={i} href={action.href} className="jagaruka-card p-5 hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-all" style={{ backgroundColor: `${action.color}10`, border: `1px solid ${action.color}20` }}>
                    <Icon className="w-6 h-6" style={{ color: action.color }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/20 mb-0.5">{action.sub}</p>
                    <p className="text-xs font-bold text-foreground font-syne">{action.label}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Prevention Card */}
          <div className="jagaruka-card p-6 bg-foreground/[0.01]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-syne font-bold text-foreground">Prevention Protocols</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-foreground/[0.02] border border-border/50 group hover:border-[#4FC3F7]/30 transition-all">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#4FC3F7] mt-1.5 flex-shrink-0 shadow-[0_0_6px_#4FC3F780]" />
                  <p className="text-xs text-foreground/50 font-space leading-relaxed group-hover:text-foreground/70 transition-colors">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Feed & Data */}
        <div className="lg:col-span-5 space-y-6">
          {/* Alerts Feed */}
          <div className="jagaruka-card p-6 flex flex-col h-full max-h-[400px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-syne font-bold text-foreground">Outbreak Feed</h2>
              <Link href="/user/alerts" className="text-[10px] font-bold text-[#4FC3F7] uppercase tracking-widest hover:underline">Explore All</Link>
            </div>
            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              {activeAlerts.length === 0 ? (
                 <p className="text-xs text-foreground/40 font-space italic">No active alerts at this time.</p>
              ) : activeAlerts.map((alert, i) => (
                <div key={alert.id || i} className="p-4 rounded-2xl bg-foreground/[0.02] border border-border group hover:bg-foreground/[0.04] transition-all">
                   <div className="flex justify-between items-start mb-2">
                     <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: riskColors[alert.risk_level] }}>{alert.region}</span>
                     <span className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest">{new Date(alert.created_at).toLocaleDateString()}</span>
                   </div>
                   <p className="text-xs text-foreground/50 font-space leading-relaxed">{alert.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hospital Stats */}
          <div className="jagaruka-card p-6">
             <div className="flex items-center justify-between mb-6">
               <h2 className="font-syne font-bold text-foreground">Nearby Readiness</h2>
               <Link href="/user/nearby-hospitals" className="text-[10px] font-bold text-[#4FC3F7] uppercase tracking-widest hover:underline">View Map</Link>
             </div>
             <div className="space-y-3">
                {nearbyHospitals.map((hospital, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-border/50 hover:border-[#4FC3F7]/30 transition-all bg-foreground/[0.01]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner" style={{ backgroundColor: `${riskColors[hospital.status]}10` }}>
                        <Hospital className="w-5 h-5" style={{ color: riskColors[hospital.status] }} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-foreground">{hospital.name}</p>
                        <p className="text-[10px] text-foreground/30 font-bold font-space uppercase tracking-widest">{hospital.distance}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-lg font-mono-data font-black tracking-tighter" style={{ color: riskColors[hospital.status] }}>{hospital.beds}%</p>
                       <div className="w-12 h-1 bg-foreground/5 rounded-full mt-1 overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${hospital.beds}%`, backgroundColor: riskColors[hospital.status] }} />
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

      </div>

      {/* Floating chatbot button */}
      <Link href="/user/chatbot" className="fixed bottom-8 right-8 w-16 h-16 rounded-[2rem] bg-foreground text-background flex items-center justify-center shadow-2xl hover:scale-110 transition-all active:scale-95 z-50 group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4FC3F7] to-[#00E676] opacity-0 group-hover:opacity-100 transition-opacity" />
        <Bot className="w-7 h-7 relative z-10 transition-colors group-hover:text-[#0A0F1E]" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF3B3B] rounded-full border-4 border-background animate-pulse" />
      </Link>
    </div>
  );
}
