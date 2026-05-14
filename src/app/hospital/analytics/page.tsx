"use client";

import HospitalLayout from "@/components/portal/HospitalLayout";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from "recharts";
import { TrendingUp, Users, Activity, Bed, AlertTriangle, ArrowUpRight, ArrowDownRight, Zap, Target } from "lucide-react";

const caseData = [
  { name: "Mon", cases: 45, predicted: 42 },
  { name: "Tue", cases: 52, predicted: 48 },
  { name: "Wed", cases: 48, predicted: 51 },
  { name: "Thu", cases: 61, predicted: 58 },
  { name: "Fri", cases: 55, predicted: 60 },
  { name: "Sat", cases: 67, predicted: 65 },
  { name: "Sun", cases: 72, predicted: 68 },
];

const diseaseDistribution = [
  { name: "Dengue", value: 65, color: "#FF3B3B" },
  { name: "Malaria", value: 15, color: "#FFB800" },
  { name: "Typhoid", value: 12, color: "#4FC3F7" },
  { name: "Others", value: 8, color: "#CE93D8" },
];

export default function HospitalAnalyticsPage() {
  return (
    <HospitalLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
               Clinical Analytics Core
            </div>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Facility Intelligence</h1>
            <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Real-time pathogen tracking and resource saturation forecasting</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-6 py-3 bg-foreground/[0.03] border-2 border-border rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-foreground/[0.06] transition-all">7 Day Cycle</button>
            <button className="px-6 py-3 bg-foreground text-background rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.05] transition-all active:scale-[0.95] shadow-xl">30 Day Epoch</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Active Vectors", value: "348", trend: "+12%", up: true, icon: Activity, color: "#FFB800" },
            { label: "Patient Flow", value: "42/hr", trend: "-5%", up: false, icon: Users, color: "#4FC3F7" },
            { label: "Bed Saturation", value: "87%", trend: "+3%", up: true, icon: Bed, color: "#FF3B3B" },
            { label: "Threat Index", value: "HIGH", trend: "STABLE", up: null, icon: AlertTriangle, color: "#FFB800" },
          ].map((stat, i) => (
            <div key={i} className="jagaruka-card p-8 group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden border-b-4" style={{ borderBottomColor: stat.color }}>
               <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-5 -mr-12 -mt-12 transition-transform group-hover:scale-150" style={{ backgroundColor: stat.color }} />
               <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-2xl bg-foreground/[0.03] border border-border group-hover:border-foreground/10 transition-colors">
                    <stat.icon className="w-5 h-5 opacity-20 group-hover:opacity-100 transition-opacity" style={{ color: stat.color }} />
                  </div>
                  {stat.up !== null && (
                    <div className={`px-2 py-1 rounded-lg text-[10px] font-black tracking-widest flex items-center gap-1 border ${stat.up ? "text-[#00E676] bg-[#00E676]/5 border-[#00E676]/20" : "text-[#FF3B3B] bg-[#FF3B3B]/5 border-[#FF3B3B]/20"}`}>
                      {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {stat.trend}
                    </div>
                  )}
               </div>
               <div className="text-4xl font-black font-syne mb-1 tracking-tighter" style={{ color: stat.color }}>{stat.value}</div>
               <div className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space leading-none mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-8 jagaruka-card p-10 space-y-10 border-t-[8px] border-t-[#FFB800]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <h3 className="font-black font-syne text-xl tracking-tight uppercase flex items-center gap-3">
                 <TrendingUp className="w-6 h-6 text-[#FFB800]" />
                 Telemetry vs AI Projection
              </h3>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">
                  <div className="w-3 h-3 rounded-sm bg-[#FFB800]" /> ACTUAL FEED
                </div>
                <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">
                  <div className="w-3 h-0.5 border border-dashed border-foreground/30" /> AI PREDICTION
                </div>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={caseData}>
                  <defs>
                    <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFB800" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#FFB800" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                    labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                  />
                  <Area type="monotone" dataKey="cases" stroke="#FFB800" strokeWidth={4} fillOpacity={1} fill="url(#colorCases)" />
                  <Area type="monotone" dataKey="predicted" stroke="currentColor" strokeWidth={2} strokeDasharray="8 8" fill="transparent" className="opacity-20" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="lg:col-span-4 jagaruka-card p-10 space-y-10">
            <h3 className="font-black font-syne text-xl tracking-tight uppercase flex items-center gap-3">
               <Target className="w-6 h-6 text-[#4FC3F7]" />
               Pathogen Mix
            </h3>
            <div className="h-[250px] w-full relative group">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="text-center">
                    <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest">Global</p>
                    <p className="text-2xl font-black text-foreground uppercase tracking-tighter leading-none">VECTORS</p>
                 </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diseaseDistribution}
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1rem", padding: "8px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4 pt-4">
              {diseaseDistribution.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-foreground/[0.02] border border-border group/item hover:bg-foreground/[0.04] transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}80` }} />
                    <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest group-hover/item:text-foreground transition-colors">{item.name}</span>
                  </div>
                  <span className="text-sm font-black font-mono-data tracking-tighter" style={{ color: item.color }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
