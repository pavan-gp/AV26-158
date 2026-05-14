"use client";

import HospitalLayout from "@/components/portal/HospitalLayout";
import { useState, useEffect } from "react";
import { Bell, AlertCircle, Info, CheckCircle2, Search, Filter, ShieldAlert, ArrowRight, Activity, Trash2 } from "lucide-react";
import { createClient } from "@/../supabase/client";

export default function HospitalAlertsPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchAlerts() {
      const { data } = await supabase
        .from('alerts')
        .select('*')
        .in('target_audience', ['all', 'hospital'])
        .order('created_at', { ascending: false });
      
      if (data) setAlerts(data);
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

  return (
    <HospitalLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
               Directives & Advisories
            </div>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">System Notifications</h1>
            <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Real-time alerts from Health Ministry and AI surveillance nodes</p>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-[#FFB800] transition-colors" />
            <input type="text" placeholder="Search Directive ID..." className="bg-foreground/[0.03] border-2 border-border rounded-xl pl-10 pr-4 py-3 text-sm font-bold focus:outline-none focus:border-[#FFB800]/50 transition-all w-full md:w-64 shadow-inner" />
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {loading ? (
              <div className="py-20 text-center text-foreground/20 font-black uppercase tracking-widest text-[10px]">Synchronizing Alert Stream...</div>
            ) : alerts.length === 0 ? (
              <div className="py-20 text-center text-foreground/20 font-black uppercase tracking-widest text-[10px]">No active directives detected.</div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className={`jagaruka-card p-8 border-l-[6px] transition-all hover:-translate-x-1 ${
                  alert.risk_level === 'high' ? 'border-l-[#FF3B3B]' : 
                  alert.risk_level === 'medium' ? 'border-l-[#FFB800]' : 
                  'border-l-[#00E676]'
                }`}>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${
                        alert.risk_level === 'high' ? 'bg-[#FF3B3B]/10' : 
                        alert.risk_level === 'medium' ? 'bg-[#FFB800]/10' : 
                        'bg-[#00E676]/10'
                      }`}>
                        <ShieldAlert className={`w-6 h-6 ${
                          alert.risk_level === 'high' ? 'text-[#FF3B3B]' : 
                          alert.risk_level === 'medium' ? 'text-[#FFB800]' : 
                          'text-[#00E676]'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-black font-syne text-xl text-foreground uppercase tracking-tight">{alert.region || "Global Directive"}</h3>
                        <div className="text-[10px] text-foreground/20 font-mono-data font-bold uppercase tracking-widest mt-1">
                          DISPATCH: {new Date(alert.created_at).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                      alert.risk_level === 'high' ? 'bg-[#FF3B3B]/10 text-[#FF3B3B] border-[#FF3B3B]/30' : 
                      alert.risk_level === 'medium' ? 'bg-[#FFB800]/10 text-[#FFB800] border-[#FFB800]/30' : 
                      'bg-[#00E676]/10 text-[#00E676] border-[#00E676]/30'
                    }`}>
                      {alert.risk_level} Threat
                    </span>
                  </div>
                  <p className="text-sm text-foreground/60 font-medium font-space leading-relaxed mb-6">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between border-t border-border pt-6">
                    <div className="flex items-center gap-2 text-[10px] font-black text-foreground/20 uppercase tracking-widest">
                      <Info className="w-3.5 h-3.5" />
                      Target: {alert.target_audience || "Medical Personnel"}
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => handleDelete(alert.id)} className="p-2 rounded-lg hover:bg-[#FF3B3B]/5 text-foreground/10 hover:text-[#FF3B3B] transition-all" title="Delete Alert">
                         <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="flex items-center gap-2 text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest hover:underline group">
                         Acknowledge Signal
                         <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="jagaruka-card p-8 space-y-8">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-foreground/20 pb-4 border-b border-border">Threat Assessment</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Critical Zones</span>
                  <span className="text-xl font-black font-mono-data text-[#FF3B3B]">02</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Active Warnings</span>
                  <span className="text-xl font-black font-mono-data text-[#FFB800]">05</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">System Integrity</span>
                  <span className="text-xl font-black font-mono-data text-[#00E676]">NOMINAL</span>
                </div>
              </div>
              
              <div className="p-6 rounded-2xl bg-foreground/[0.02] border-2 border-border flex items-start gap-4">
                 <Activity className="w-5 h-5 text-foreground/10 flex-shrink-0" />
                 <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest leading-relaxed">AI core is continuously scanning clinical streams for anomalous vector distribution.</p>
              </div>
            </div>

            <div className="jagaruka-card p-8 bg-[#FFB800]/5 border-[#FFB800]/10 border-2">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-2 rounded-xl bg-[#FFB800]/10">
                    <AlertCircle className="w-5 h-5 text-[#FFB800]" />
                 </div>
                 <h4 className="text-[10px] font-black text-[#FFB800] uppercase tracking-[0.2em]">Mandatory Protocol</h4>
              </div>
              <p className="text-[11px] font-bold text-foreground/40 font-space uppercase leading-relaxed tracking-tighter">
                Medical Hub personnel are required to acknowledge all HIGH RISK directives within 15 minutes of initial broadcast. Non-compliance results in system audit logging.
              </p>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
