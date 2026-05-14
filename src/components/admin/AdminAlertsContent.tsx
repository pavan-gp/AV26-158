"use client";

import { useState, useEffect } from "react";
import { Bell, Plus, Send, Eye, Edit, Trash2, CheckCircle, X, Loader2, Globe, Users, Hospital, ShieldAlert } from "lucide-react";
import { createAlert } from "@/app/actions";

import { createClient } from "@/../supabase/client";

const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

export default function AdminAlertsContent() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [region, setRegion] = useState("North Zone");
  const [level, setLevel] = useState("high");
  const [audience, setAudience] = useState("all");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchAlerts() {
      const { data } = await supabase.from('alerts').select('*').order('created_at', { ascending: false });
      if (data) setAlerts(data);
    }
    fetchAlerts();

    const channel = supabase.channel('admin_alerts')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'alerts' }, payload => {
        setAlerts(prev => [payload.new, ...prev]);
      }).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const handleSend = async () => {
    setLoading(true);
    const result = await createAlert({
      region,
      level,
      message,
      audience
    });
    
    if (result.success) {
      // Fetch latest alerts immediately to update UI without relying on Realtime
      const { data } = await supabase.from('alerts').select('*').order('created_at', { ascending: false });
      if (data) setAlerts(data);
      
      setSent(true);
      setShowForm(false);
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    // Optimistic UI update
    setAlerts(alerts.filter(a => a.id !== id));
    // Delete from DB
    await supabase.from('alerts').delete().eq('id', id);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FF3B3B]/10 text-[#FF3B3B] text-[10px] font-bold uppercase tracking-widest border border-[#FF3B3B]/20">
             Strategic Communications
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Directive Management</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Execute system-wide broadcasts and localized health advisories</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className={`flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-[0.95] ${showForm ? "bg-foreground text-background" : "bg-[#FF3B3B] text-white hover:scale-[1.05] hover:shadow-[#FF3B3B]/20"}`}>
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? "Cancel Mission" : "Initialize New Alert"}
        </button>
      </div>

      {sent && (
        <div className="p-6 rounded-[2rem] bg-[#00E676]/5 border-2 border-[#00E676]/20 flex items-center gap-5 animate-in slide-in-from-top-4">
          <div className="w-12 h-12 rounded-2xl bg-[#00E676] flex items-center justify-center shadow-lg shadow-[#00E676]/20">
             <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-black text-[#00E676] uppercase tracking-widest">Broadcast Synchronized</p>
            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Signal transmitted to all active nodes in {region}</p>
          </div>
        </div>
      )}

      {/* Create Alert Form */}
      {showForm && (
        <div className="jagaruka-card p-10 space-y-10 border-t-[6px] border-t-[#FF3B3B] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B3B]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
          
          <h2 className="font-black font-syne text-xl text-foreground flex items-center gap-3 uppercase tracking-tight relative z-10">
            <div className="p-2 rounded-xl bg-[#FF3B3B]/10">
              <ShieldAlert className="w-6 h-6 text-[#FF3B3B]" />
            </div>
            Directive Configuration
          </h2>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Target Geographic Zone</label>
              <select value={region} onChange={e => setRegion(e.target.value)}
                className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-sm font-bold focus:outline-none focus:border-[#FF3B3B]/50 transition-all shadow-inner">
                {["North Zone", "South Zone", "East Zone", "Central Zone", "West Zone", "All Regions"].map(r => <option key={r} className="bg-background">{r}</option>)}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Threat Priority Level</label>
              <select value={level} onChange={e => setLevel(e.target.value)}
                className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-sm font-bold focus:outline-none focus:border-[#FF3B3B]/50 transition-all shadow-inner">
                <option value="high" className="bg-background text-[#FF3B3B]">CRITICAL (Red)</option>
                <option value="medium" className="bg-background text-[#FFB800]">ELEVATED (Yellow)</option>
                <option value="low" className="bg-background text-[#00E676]">NOMINAL (Green)</option>
              </select>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Engagement Perimeter (Audience)</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: "all", label: "Mass Broadcast", icon: Globe },
                { id: "hospital", label: "Medical Nodes", icon: Hospital },
                { id: "user", label: "Citizen Mobile", icon: Users },
              ].map(t => (
                <button key={t.id} onClick={() => setAudience(t.id)}
                  className={`flex items-center gap-4 p-5 rounded-[2rem] border-2 transition-all group ${audience === t.id ? "bg-foreground border-foreground shadow-xl" : "bg-foreground/[0.02] border-border hover:border-foreground/10"}`}>
                  <div className={`p-3 rounded-2xl border-2 transition-all ${audience === t.id ? "bg-background border-transparent text-foreground" : "bg-background border-border text-foreground/20 group-hover:text-foreground"}`}>
                    <t.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${audience === t.id ? "text-background" : "text-foreground/30 group-hover:text-foreground"}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 relative z-10">
            <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Message Payload</label>
            <textarea rows={4} value={message} onChange={e => setMessage(e.target.value)}
              placeholder="Enter clinical directive or public advisory..."
              className="w-full px-6 py-5 bg-foreground/[0.03] border-2 border-border rounded-[2rem] text-foreground font-bold placeholder-foreground/20 focus:outline-none focus:border-[#FF3B3B]/50 transition-all text-sm resize-none shadow-inner" />
          </div>

          {message && (
            <div className="p-8 rounded-[2rem] border-2 shadow-inner group animate-in zoom-in-95" style={{ backgroundColor: `${riskColors[level]}03`, borderColor: `${riskColors[level]}15` }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: riskColors[level] }} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Live Payload Preview</span>
              </div>
              <p className="text-lg font-syne font-bold text-foreground/80 leading-relaxed tracking-tight">{region}: {message}</p>
            </div>
          )}

          <button onClick={handleSend} disabled={!message || loading}
            className="w-full py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.4em] bg-[#FF3B3B] text-white hover:scale-[1.02] transition-all active:scale-[0.98] disabled:opacity-20 flex items-center justify-center gap-4 shadow-2xl shadow-[#FF3B3B]/20">
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            {loading ? "TRANSMITTING..." : "DISPATCH SIGNAL"}
          </button>
        </div>
      )}

      {/* Database View */}
      <div className="jagaruka-card overflow-hidden border-2">
        <div className="p-8 border-b border-border flex items-center justify-between">
          <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Intelligence Archive</h2>
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-foreground/[0.03] border border-border">
             <div className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
             <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Storage Online</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-foreground/[0.01]">
                {["Geographic Node", "Threat", "Payload Stream", "Perimeter", "Timestamp", "Status", "Ops"].map(h => (
                  <th key={h} className="px-8 py-5 text-left text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {alerts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-8 py-10 text-center text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">No intelligence signals archived</td>
                </tr>
              ) : alerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-foreground/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                     <p className="text-xs font-black text-foreground uppercase tracking-tight group-hover:text-[#4FC3F7] transition-colors">{alert.region}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[9px] px-2.5 py-1 rounded-lg font-black uppercase tracking-widest border shadow-sm" style={{ color: riskColors[alert.risk_level], borderColor: `${riskColors[alert.risk_level]}30`, backgroundColor: `${riskColors[alert.risk_level]}10` }}>{alert.risk_level}</span>
                  </td>
                  <td className="px-8 py-6 max-w-64">
                     <p className="text-xs font-bold text-foreground/40 font-space truncate group-hover:text-foreground/60 transition-colors">{alert.message}</p>
                  </td>
                  <td className="px-8 py-6">
                     <span className="text-[10px] font-black text-foreground/20 uppercase tracking-widest">{alert.target_audience}</span>
                  </td>
                  <td className="px-8 py-6">
                     <p className="text-[10px] font-mono-data font-bold text-foreground/10">{new Date(alert.created_at).toLocaleString()}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${alert.status === "active" ? "bg-[#00E676] animate-pulse" : "bg-foreground/10"}`} />
                       <span className={`text-[10px] font-black uppercase tracking-widest ${alert.status === "active" ? "text-[#00E676]" : "text-foreground/20"}`}>{alert.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <button className="p-2 rounded-lg hover:bg-foreground/5 text-foreground/10 hover:text-foreground transition-all"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(alert.id)} className="p-2 rounded-lg hover:bg-[#FF3B3B]/5 text-foreground/10 hover:text-[#FF3B3B] transition-all"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
