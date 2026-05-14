"use client";

import { useState } from "react";
import { Brain, Loader2, Zap, TrendingUp, CheckCircle, Save, Bell, Info } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const forecast7Day = [
  { day: "Day 1", cases: 65, lower: 58, upper: 72 },
  { day: "Day 2", cases: 70, lower: 62, upper: 78 },
  { day: "Day 3", cases: 76, lower: 67, upper: 85 },
  { day: "Day 4", cases: 81, lower: 71, upper: 91 },
  { day: "Day 5", cases: 78, lower: 68, upper: 88 },
  { day: "Day 6", cases: 72, lower: 62, upper: 82 },
  { day: "Day 7", cases: 68, lower: 58, upper: 78 },
];

export default function AdminPredictionsContent() {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<null | { probability: number; risk: string; cases: number; confidence: number }>(null);
  const [region, setRegion] = useState("North Zone");
  const [temp, setTemp] = useState(32);
  const [humidity, setHumidity] = useState(78);
  const [rainfall, setRainfall] = useState(120);
  const [histWeight, setHistWeight] = useState(70);

  const runPrediction = async () => {
    setRunning(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 2500));
    const prob = Math.min(95, 40 + (humidity * 0.3) + (rainfall * 0.1) + (temp * 0.5));
    setResult({
      probability: Math.round(prob),
      risk: prob >= 65 ? "high" : prob >= 40 ? "medium" : "low",
      cases: Math.round(prob * 0.9),
      confidence: 82 + Math.round(Math.random() * 8),
    });
    setRunning(false);
  };

  const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             Predictive Analytics Core
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Disease Forecasting</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Neural network simulation based on climate and clinical telemetry</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-5 jagaruka-card p-8 space-y-8 border-t-[6px] border-t-[#4FC3F7]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#4FC3F7]/10">
              <Brain className="w-6 h-6 text-[#4FC3F7]" />
            </div>
            <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Simulation Inputs</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Target Zone Selection</label>
              <select value={region} onChange={e => setRegion(e.target.value)}
                className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground focus:outline-none focus:border-[#4FC3F7]/50 text-sm font-bold shadow-inner">
                {["North Zone", "South Zone", "East Zone", "Central Zone", "West Zone"].map(r => <option key={r} className="bg-background">{r}</option>)}
              </select>
            </div>

            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-widest font-space">Mean Temperature</label>
                <span className="text-sm font-black text-[#FFB800] font-mono-data">{temp}°C</span>
              </div>
              <input type="range" min={20} max={45} value={temp} onChange={e => setTemp(Number(e.target.value))} 
                className="w-full accent-[#FFB800] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>

            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-widest font-space">Relative Humidity</label>
                <span className="text-sm font-black text-[#4FC3F7] font-mono-data">{humidity}%</span>
              </div>
              <input type="range" min={30} max={100} value={humidity} onChange={e => setHumidity(Number(e.target.value))} 
                className="w-full accent-[#4FC3F7] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>

            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-widest font-space">Precipitation Index</label>
                <span className="text-sm font-black text-[#4FC3F7] font-mono-data">{rainfall}mm</span>
              </div>
              <input type="range" min={0} max={200} value={rainfall} onChange={e => setRainfall(Number(e.target.value))} 
                className="w-full accent-[#4FC3F7] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>

            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-widest font-space">Historical Vector Weight</label>
                <span className="text-sm font-black text-[#00E676] font-mono-data">{histWeight}%</span>
              </div>
              <input type="range" min={10} max={100} value={histWeight} onChange={e => setHistWeight(Number(e.target.value))} 
                className="w-full accent-[#00E676] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>
          </div>

          <button onClick={runPrediction} disabled={running}
            className="w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] bg-foreground text-background hover:scale-[1.02] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 shadow-2xl">
            {running ? <><Loader2 className="w-5 h-5 animate-spin" />Syncing Neural Core...</> : <><Zap className="w-5 h-5" />Execute Simulation</>}
          </button>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-7 space-y-6">
          {!result && !running && (
            <div className="jagaruka-card p-20 flex flex-col items-center justify-center text-center h-full border-dashed border-2 bg-foreground/[0.01]">
              <div className="w-24 h-24 rounded-[3rem] bg-foreground/[0.03] border border-border flex items-center justify-center mb-6">
                <Brain className="w-10 h-10 text-foreground/10" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/20 max-w-xs leading-relaxed">Neural engine idle. Configure environmental parameters and initialize simulation sequence.</p>
            </div>
          )}

          {running && (
            <div className="jagaruka-card p-20 flex flex-col items-center justify-center text-center h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4FC3F7]/5 to-[#00E676]/5 animate-pulse" />
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-[#4FC3F7]/20 animate-ping" />
                <div className="absolute inset-2 rounded-full border-2 border-[#4FC3F7]/40 animate-ping" style={{ animationDelay: "0.3s" }} />
                <div className="w-24 h-24 rounded-[2.5rem] bg-[#4FC3F7]/10 border-2 border-[#4FC3F7]/30 flex items-center justify-center shadow-2xl shadow-[#4FC3F7]/20">
                  <Brain className="w-10 h-10 text-[#4FC3F7]" />
                </div>
              </div>
              <p className="text-xl font-black font-syne uppercase tracking-tight text-foreground">Computing Forecast</p>
              <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest mt-2">Aggregating Clinical Telemetry & Atmospheric Models</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in zoom-in-95 duration-700">
              <div className="p-10 rounded-[2.5rem] border-2 shadow-2xl relative overflow-hidden group" style={{ backgroundColor: `${riskColors[result.risk]}05`, borderColor: `${riskColors[result.risk]}20` }}>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[100px] -mr-24 -mt-24 opacity-20" style={{ backgroundColor: riskColors[result.risk] }} />
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10 relative z-10">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-1" style={{ color: riskColors[result.risk] }}>Forecast Sequence Finalized • {region}</p>
                    <div className="flex flex-col gap-1">
                      <span className="font-syne text-8xl font-black tracking-tighter" style={{ color: riskColors[result.risk] }}>{result.probability}%</span>
                      <div className="flex items-center gap-3">
                         <div className="h-1.5 w-48 bg-foreground/5 rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${result.probability}%`, backgroundColor: riskColors[result.risk] }} />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest opacity-40 font-space">Neural Confidence</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-2 rounded-xl border-2 font-black text-xs uppercase tracking-widest shadow-lg" style={{ color: riskColors[result.risk], backgroundColor: `${riskColors[result.risk]}10`, borderColor: `${riskColors[result.risk]}30` }}>
                    {result.risk} threat level
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
                  {[
                    { label: "Predicted Admissions", value: result.cases, color: "#FF3B3B" },
                    { label: "Sim Precision", value: `${result.confidence}%`, color: "#00E676" },
                    { label: "Engine Status", value: "Optimized", color: "#4FC3F7" },
                  ].map((stat, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-background border-2 border-border shadow-sm group/card hover:-translate-y-1 transition-all">
                      <div className="font-mono-data text-2xl font-black tracking-tighter mb-1" style={{ color: stat.color }}>{stat.value}</div>
                      <div className="text-[9px] text-foreground/20 font-black uppercase tracking-widest font-space leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Forecast Visualization */}
              <div className="jagaruka-card p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
                    <TrendingUp className="w-6 h-6 text-[#4FC3F7]" />
                    7-Day Vector Progression
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#FF3B3B] animate-pulse" />
                    <span className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Predicted Trend</span>
                  </div>
                </div>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={forecast7Day}>
                      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                        labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                      />
                      <Area type="monotone" dataKey="cases" stroke="#FF3B3B" fill="url(#colorCases)" strokeWidth={4} />
                      <defs>
                        <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF3B3B" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#FF3B3B" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {result.probability >= 65 && (
                <div className="p-6 rounded-3xl bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/10 flex items-start gap-5">
                   <div className="p-3 rounded-2xl bg-[#FF3B3B]/10 flex-shrink-0 mt-1">
                      <AlertTriangle className="w-6 h-6 text-[#FF3B3B] animate-pulse" />
                   </div>
                   <div className="space-y-1">
                      <p className="text-xs font-black text-[#FF3B3B] uppercase tracking-[0.2em]">Mandatory Directive Recommended</p>
                      <p className="text-[11px] font-bold text-foreground/40 font-space uppercase leading-relaxed tracking-tighter">
                        Simulation exceeds critical threshold. Initialize zone-wide containment protocols and broadcast emergency advisories immediately.
                      </p>
                   </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-border text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03] text-[10px] font-black uppercase tracking-widest transition-all">
                  <Save className="w-5 h-5" /> Archive Simulation
                </button>
                <button className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#FF3B3B]/10 border-2 border-[#FF3B3B]/30 text-[#FF3B3B] text-[10px] font-black uppercase tracking-widest hover:bg-[#FF3B3B]/20 hover:scale-[1.02] transition-all active:scale-[0.98]">
                  <Bell className="w-5 h-5" /> System-Wide Alert
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { AlertTriangle } from "lucide-react";
