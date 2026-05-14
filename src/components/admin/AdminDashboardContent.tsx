"use client";

import Link from "next/link";
import {
  AlertTriangle, Activity, Hospital, Users, TrendingUp,
  TrendingDown, Brain, Bell, MapPin, ChevronRight, Zap
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const casesTrend = [
  { week: "W1", cases: 18, rainfall: 45 },
  { week: "W2", cases: 24, rainfall: 78 },
  { week: "W3", cases: 31, rainfall: 95 },
  { week: "W4", cases: 28, rainfall: 60 },
  { week: "W5", cases: 42, rainfall: 110 },
  { week: "W6", cases: 58, rainfall: 130 },
  { week: "W7", cases: 67, rainfall: 120 },
  { week: "W8", cases: 73, rainfall: 145 },
];

const predictions = [
  { region: "North Zone", probability: 78, risk: "high", cases: 67, trend: "up" },
  { region: "Central Zone", probability: 65, risk: "high", cases: 45, trend: "up" },
  { region: "South Zone", probability: 54, risk: "medium", cases: 34, trend: "stable" },
  { region: "East Zone", probability: 23, risk: "low", cases: 12, trend: "down" },
  { region: "West Zone", probability: 31, risk: "low", cases: 18, trend: "stable" },
];

const hospitals = [
  { name: "City General", zone: "North", status: "emergency", cases: 47 },
  { name: "Metro Medical", zone: "South", status: "high_load", cases: 28 },
  { name: "Riverside Hospital", zone: "East", status: "normal", cases: 8 },
  { name: "Central District", zone: "Central", status: "emergency", cases: 52 },
  { name: "Lakeside Health", zone: "West", status: "normal", cases: 4 },
];

const recentActivity = [
  { type: "data", text: "City General Hospital submitted daily report", time: "5 min ago", color: "#4FC3F7" },
  { type: "alert", text: "AI auto-generated HIGH alert for North Zone", time: "1 hour ago", color: "#FF3B3B" },
  { type: "prediction", text: "Weekly AI prediction model run completed", time: "2 hours ago", color: "#00E676" },
  { type: "data", text: "Metro Medical submitted 28 dengue cases", time: "3 hours ago", color: "#4FC3F7" },
  { type: "user", text: "150 new symptom reports from North Zone", time: "4 hours ago", color: "#FFB800" },
];

const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };
const statusColors: Record<string, string> = { normal: "#00E676", high_load: "#FFB800", emergency: "#FF3B3B" };

export default function AdminDashboardContent() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             Command Node Alpha
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">System Oversight</h1>
          <div className="flex items-center gap-3 text-foreground/40 text-xs font-bold font-space uppercase tracking-wider">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-[#00E676] rounded-full animate-pulse shadow-[0_0_8px_#00E676]" />
              AI Core Active
            </div>
            <div className="w-1 h-1 rounded-full bg-foreground/20" />
            <div className="flex items-center gap-1.5 uppercase">
              7 Active Clusters
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Link href="/admin/heatmap" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-foreground/[0.03] border-2 border-border rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-foreground/[0.05] transition-all">
            <MapPin className="w-4 h-4" />
            View Heatmap
          </Link>
          <Link href="/admin/alerts/manage" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF3B3B] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] hover:shadow-xl hover:shadow-[#FF3B3B]/20 transition-all active:scale-[0.95]">
            <Bell className="w-4 h-4" />
            Broadcast Alert
          </Link>
        </div>
      </div>

      {/* KPI Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {[
          { label: "Active Cases", value: "193", icon: Activity, color: "#FF3B3B" },
          { label: "High-Risk Zones", value: "2", icon: AlertTriangle, color: "#FF3B3B" },
          { label: "Node Sync", value: "5/5", icon: Hospital, color: "#00E676" },
          { label: "AI Confidence", value: "87%", icon: Brain, color: "#4FC3F7" },
          { label: "Active Directives", value: "3", icon: Bell, color: "#FFB800" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="jagaruka-card p-6 flex flex-col group hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-inner" style={{ backgroundColor: `${kpi.color}10`, border: `1px solid ${kpi.color}20` }}>
                <Icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <div className="font-syne text-3xl font-black tracking-tighter" style={{ color: kpi.color }}>{kpi.value}</div>
              <div className="text-[10px] text-foreground/20 font-bold uppercase tracking-[0.2em] font-space mt-1 leading-tight">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Risk Grid */}
        <div className="lg:col-span-7 jagaruka-card p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">AI Risk Forecast</h2>
            <button className="text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest hover:underline">Recalculate Models</button>
          </div>
          <div className="space-y-4">
            {predictions.map((pred, i) => (
              <div key={i} className="p-4 rounded-2xl bg-foreground/[0.02] border border-border/50 group hover:bg-foreground/[0.04] transition-all">
                 <div className="flex justify-between items-center mb-3">
                   <div className="flex items-center gap-3">
                     <p className="text-sm font-black text-foreground uppercase tracking-tight">{pred.region}</p>
                     <span className="text-[8px] px-1.5 py-0.5 rounded-lg font-black uppercase tracking-widest" style={{ color: riskColors[pred.risk], border: `1px solid ${riskColors[pred.risk]}30`, backgroundColor: `${riskColors[pred.risk]}10` }}>{pred.risk}</span>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="text-right">
                         <p className="text-xs font-black text-foreground leading-none">{pred.cases}</p>
                         <p className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest">Cases</p>
                      </div>
                      {pred.trend === "up" ? <TrendingUp className="w-4 h-4 text-[#FF3B3B]" /> : pred.trend === "down" ? <TrendingDown className="w-4 h-4 text-[#00E676]" /> : <div className="w-4 h-0.5 bg-foreground/10" />}
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="flex-1 h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                       <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pred.probability}%`, backgroundColor: riskColors[pred.risk] }} />
                    </div>
                    <span className="text-[10px] font-black font-mono-data w-8" style={{ color: riskColors[pred.risk] }}>{pred.probability}%</span>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Node Network */}
        <div className="lg:col-span-5 jagaruka-card p-8 space-y-8">
           <div className="flex items-center justify-between">
            <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Medical Network</h2>
            <Link href="/admin/hospitals" className="text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest hover:underline">Audit Logs</Link>
          </div>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {hospitals.map((hosp, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-border/50 hover:border-foreground/10 transition-all bg-foreground/[0.01]">
                <div className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse" style={{ backgroundColor: statusColors[hosp.status], boxShadow: `0 0 8px ${statusColors[hosp.status]}` }} />
                <div className="flex-1">
                  <p className="text-xs font-black text-foreground uppercase">{hosp.name}</p>
                  <p className="text-[9px] text-foreground/30 font-bold uppercase tracking-widest">{hosp.zone} Zone</p>
                </div>
                <div className="text-right">
                   <p className="text-sm font-black text-[#FF3B3B] font-mono-data">{hosp.cases}</p>
                   <p className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest">Active</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Trend Visualization */}
        <div className="lg:col-span-7 jagaruka-card p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Platform Dynamics</h2>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-2 rounded-full bg-[#FF3B3B]" /> Cases
               </div>
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-0.5 bg-[#4FC3F7] border-dashed border" /> Precipitation
               </div>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={casesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                  labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                />
                <Line type="monotone" dataKey="cases" stroke="#FF3B3B" strokeWidth={4} dot={false} activeDot={{ r: 8, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="rainfall" stroke="#4FC3F7" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Activity */}
        <div className="lg:col-span-5 jagaruka-card p-8 space-y-8">
          <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Intelligence Stream</h2>
          <div className="space-y-6">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" style={{ backgroundColor: activity.color, boxShadow: `0 0 8px ${activity.color}80` }} />
                <div className="flex-1 space-y-1">
                  <p className="text-xs font-bold text-foreground/60 leading-tight group-hover:text-foreground transition-colors">{activity.text}</p>
                  <p className="text-[9px] text-foreground/20 font-black uppercase tracking-widest">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Directives Section */}
      <div className="jagaruka-card p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-xl bg-[#FF3B3B]/10">
               <Bell className="w-6 h-6 text-[#FF3B3B]" />
             </div>
             <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Active Directives</h2>
          </div>
          <Link href="/admin/alerts/manage" className="px-6 py-2.5 bg-foreground text-background rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] transition-all">New Directive</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { region: "North Zone", level: "high", msg: "Outbreak cluster confirmed — 45 cases / 7d" },
            { region: "Central Zone", level: "medium", msg: "Surveillance surge in fever wards" },
            { region: "East Zone", level: "low", msg: "Standard hygiene protocol advisory" },
          ].map((alert, i) => (
            <div key={i} className="p-6 rounded-3xl border-2 transition-all hover:bg-foreground/[0.01] flex flex-col justify-between h-full" style={{ borderColor: `${riskColors[alert.level]}15`, backgroundColor: `${riskColors[alert.level]}03` }}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground">{alert.region}</span>
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: riskColors[alert.level], boxShadow: `0 0 8px ${riskColors[alert.level]}` }} />
                </div>
                <p className="text-[11px] font-bold text-foreground/40 font-space uppercase leading-relaxed tracking-tighter">{alert.msg}</p>
              </div>
              <div className="mt-6 flex justify-end">
                 <span className="text-[8px] px-2 py-1 rounded-lg font-black uppercase tracking-widest" style={{ color: riskColors[alert.level], border: `1px solid ${riskColors[alert.level]}40` }}>{alert.level} Priority</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
