"use client";

import UserLayout from "@/components/portal/UserLayout";
import { Bell, AlertTriangle, AlertCircle, CheckCircle, Clock, Loader2, Info, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/../supabase/client";

const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

const RiskIcon = ({ level }: { level: string }) => {
  if (level === "high") return <AlertTriangle className="w-5 h-5 text-[#FF3B3B]" />;
  if (level === "medium") return <AlertCircle className="w-5 h-5 text-[#FFB800]" />;
  return <CheckCircle className="w-5 h-5 text-[#00E676]" />;
};

export default function UserAlertsPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchAlerts() {
      const { data } = await supabase
        .from('alerts')
        .select('*')
        .in('target_audience', ['all', 'user'])
        .order('created_at', { ascending: false });

      if (data) {
        setAlerts(data);
      }
      setLoading(false);
    }
    fetchAlerts();

    // Fallback: Poll every 3 seconds to ensure real-time sync even if WebSockets are disabled
    const interval = setInterval(() => {
      fetchAlerts();
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleDelete = async (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    await supabase.from('alerts').delete().eq('id', id);
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[#4FC3F7] opacity-20" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/20 animate-pulse">Syncing with HQ</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FF3B3B]/10 text-[#FF3B3B] text-[10px] font-bold uppercase tracking-widest border border-[#FF3B3B]/20">
            Critical Channel Active
          </div>
          <h1 className="font-syne text-4xl font-extrabold text-foreground tracking-tight">Intelligence Briefings</h1>
          <p className="text-foreground/40 text-sm font-space font-medium">Real-time disease intelligence and government health advisories for your region.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Active Briefings", count: alerts.length, color: "#4FC3F7", icon: Bell },
            { label: "Emergency Status", count: alerts.filter(a => a.risk_level === "high").length, color: "#FF3B3B", icon: AlertTriangle },
            { label: "Last 24 Hours", count: alerts.filter(a => new Date(a.created_at).getTime() > Date.now() - 86400000).length, color: "#00E676", icon: Clock },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="jagaruka-card p-6 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300">
                <div className="space-y-1">
                  <div className="text-2xl font-black font-mono-data tracking-tighter" style={{ color: stat.color }}>{stat.count}</div>
                  <div className="text-[10px] font-bold text-foreground/20 uppercase tracking-widest font-space">{stat.label}</div>
                </div>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-foreground/[0.02] border border-border group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-foreground/20 group-hover:text-foreground transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          {alerts.length === 0 ? (
            <div className="jagaruka-card p-20 text-center flex flex-col items-center gap-6 bg-foreground/[0.01] border-dashed border-2">
              <div className="w-20 h-20 rounded-[2.5rem] bg-foreground/[0.03] flex items-center justify-center text-foreground/10 border border-border">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold font-syne tracking-tight">Zone Nominal</p>
                <p className="text-foreground/30 text-xs font-bold font-space uppercase tracking-widest max-w-xs mx-auto leading-relaxed">No active outbreaks detected in your immediate perimeter. We are monitoring 24/7.</p>
              </div>
            </div>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className="p-6 rounded-3xl border-2 transition-all relative overflow-hidden group bg-background hover:shadow-xl hover:shadow-foreground/5" style={{ borderColor: `${riskColors[alert.risk_level] || "#4FC3F7"}15` }}>
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none group-hover:scale-150 transition-transform duration-1000 rounded-full blur-3xl" style={{ backgroundColor: riskColors[alert.risk_level] }} />

                <div className="flex items-start gap-5 relative z-10">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-background border shadow-sm" style={{ borderColor: `${riskColors[alert.risk_level]}20` }}>
                    <RiskIcon level={alert.risk_level} />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-syne font-black text-lg tracking-tight text-foreground">{alert.title || "Platform Briefing"}</span>
                        <div className="w-1 h-1 rounded-full bg-foreground/10" />
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-lg border" style={{ color: riskColors[alert.risk_level] || "#4FC3F7", borderColor: `${riskColors[alert.risk_level] || "#4FC3F7"}40`, backgroundColor: `${riskColors[alert.risk_level] || "#4FC3F7"}10` }}>
                          {alert.risk_level} Priority
                        </span>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 text-[10px] font-black text-foreground/20 font-space uppercase tracking-widest">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(alert.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/50 font-space leading-relaxed font-medium">{alert.message}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <button onClick={() => handleDelete(alert.id)} className="p-2 rounded-lg hover:bg-[#FF3B3B]/5 text-foreground/10 hover:text-[#FF3B3B] transition-all" title="Delete Alert">
                         <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="text-[10px] font-bold text-[#4FC3F7] uppercase tracking-widest flex items-center gap-1.5 hover:underline transition-all">
                        <Info className="w-3.5 h-3.5" />
                        Protocol Details
                      </button>
                      <span className="text-[10px] font-mono-data font-bold text-foreground/10 uppercase tracking-tighter">SIG: 0x{alert.id.slice(0, 8)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </UserLayout>
  );
}

import { ShieldCheck } from "lucide-react";
