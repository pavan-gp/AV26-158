"use client";

import { useState } from "react";
import { Settings, Shield, Brain, Bell, Key, Save, CheckCircle, Sliders, Database, Cpu, Zap } from "lucide-react";

export default function AdminSettingsContent() {
  const [saved, setSaved] = useState(false);
  const [threshold, setThreshold] = useState(70);
  const [autoAlert, setAutoAlert] = useState(true);
  const [modelVersion, setModelVersion] = useState("1.0");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             System Configuration
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Node Preferences</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Global thresholds, encryption protocols, and neural engine tuning</p>
        </div>
      </div>

      {saved && (
        <div className="p-6 rounded-2xl bg-[#00E676]/5 border-2 border-[#00E676]/20 flex items-center gap-5 animate-in slide-in-from-top-4">
          <div className="w-12 h-12 rounded-2xl bg-[#00E676] flex items-center justify-center shadow-lg shadow-[#00E676]/20">
             <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm font-black text-[#00E676] uppercase tracking-widest">System Matrix Synchronized</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Alert Thresholds */}
          <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#FFB800] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB800]/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="p-2 rounded-xl bg-[#FFB800]/10">
                <Bell className="w-6 h-6 text-[#FFB800]" />
              </div>
              <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Alert Thresholds</h2>
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-5">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Trigger Confidence</label>
                  <span className="text-sm font-black text-[#FFB800] font-mono-data">{threshold}%</span>
                </div>
                <input type="range" min={50} max={95} value={threshold} onChange={e => setThreshold(Number(e.target.value))}
                  className="w-full accent-[#FFB800] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
                <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-tight leading-relaxed">System will auto-broadcast directives when regional risk exceeds {threshold} percent probability.</p>
              </div>

              <div className="flex items-center justify-between p-6 rounded-2xl border-2 border-border transition-all hover:border-foreground/10">
                <div className="space-y-1">
                  <p className="text-xs font-black text-foreground uppercase tracking-tight">Autonomous Broadcast</p>
                  <p className="text-[9px] text-foreground/30 font-bold uppercase tracking-widest leading-none">Enable AI self-correction & alerts</p>
                </div>
                <button onClick={() => setAutoAlert(!autoAlert)}
                  className={`w-14 h-7 rounded-full transition-all relative shadow-inner ${autoAlert ? "bg-[#00E676]" : "bg-foreground/10"}`}>
                  <div className={`absolute top-1 w-5 h-5 rounded-lg bg-white transition-all shadow-md ${autoAlert ? "right-1" : "left-1"}`} />
                </button>
              </div>
            </div>
          </div>

          {/* ML Model Config */}
          <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#4FC3F7] relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#4FC3F7]/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="p-2 rounded-xl bg-[#4FC3F7]/10">
                <Cpu className="w-6 h-6 text-[#4FC3F7]" />
              </div>
              <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Neural Engine</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Logic Model Revision</label>
                <select value={modelVersion} onChange={e => setModelVersion(e.target.value)}
                  className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all shadow-inner">
                  <option value="1.0" className="bg-background text-foreground">v1.0-STABLE (Current)</option>
                  <option value="1.1" className="bg-background text-foreground">v1.1-LATEST (BETA)</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Retraining Cycle</label>
                <select className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all shadow-inner">
                  <option className="bg-background">Automated (Real-time Sync)</option>
                  <option className="bg-background">Periodic (Every 24h)</option>
                  <option className="bg-background">Manual Intervention Required</option>
                </select>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#4FC3F7]/5 border-2 border-[#4FC3F7]/10 relative z-10">
              <div className="flex items-center gap-3 mb-2">
                 <Database className="w-4 h-4 text-[#4FC3F7]" />
                 <span className="text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest">Model Telemetry</span>
              </div>
              <p className="text-[10px] font-bold text-foreground/40 font-space uppercase leading-relaxed tracking-tighter">
                Last Epoch: Jan 7, 2025 · Precision: 0.8732 · Active Features: 12 pathometric inputs
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* API Key Management */}
          <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#00E676] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E676]/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="p-2 rounded-xl bg-[#00E676]/10">
                <Key className="w-6 h-6 text-[#00E676]" />
              </div>
              <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Encryption Keys</h2>
            </div>
            <div className="space-y-6 relative z-10">
              {[
                { label: "Intelligence Core (Gemini AI)", value: "AIza••••••••••••••••••••••••••••" },
                { label: "Meteorological Feed (Weather)", value: "MET_••••••••••••••••••••••••••••" },
                { label: "Geospatial Engine (Maps)", value: "G_MAP_••••••••••••••••••••••••••" },
              ].map((key, i) => (
                <div key={i} className="space-y-3">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">{key.label}</label>
                  <div className="relative group/key">
                    <input type="password" value={key.value} readOnly
                      className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground/30 text-xs font-mono-data cursor-not-allowed shadow-inner" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                       <Shield className="w-4 h-4 text-foreground/10 group-hover/key:text-[#00E676] transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#FF3B3B] relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF3B3B]/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
             <div className="flex items-center gap-3 relative z-10">
              <div className="p-2 rounded-xl bg-[#FF3B3B]/10">
                <Zap className="w-6 h-6 text-[#FF3B3B]" />
              </div>
              <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Danger Zone</h2>
            </div>
            <div className="space-y-4 relative z-10">
               <button className="w-full py-4 rounded-2xl bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/10 text-[#FF3B3B] text-[10px] font-black uppercase tracking-widest hover:bg-[#FF3B3B]/10 transition-all">
                  Flush Global Cache
               </button>
               <button className="w-full py-4 rounded-2xl bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/10 text-[#FF3B3B] text-[10px] font-black uppercase tracking-widest hover:bg-[#FF3B3B] hover:text-white transition-all">
                  Reset Node to Factory
               </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button onClick={handleSave} className="w-full sm:w-auto flex items-center justify-center gap-4 px-12 py-5 bg-foreground text-background rounded-2xl font-black text-xs uppercase tracking-[0.4em] hover:scale-[1.05] transition-all active:scale-[0.95] shadow-2xl">
          <Save className="w-6 h-6" />
          Synchronize Configuration
        </button>
      </div>
    </div>
  );
}
