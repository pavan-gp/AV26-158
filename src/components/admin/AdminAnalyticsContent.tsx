"use client";

import {
  LineChart, Line, BarChart, Bar, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart as RePieChart, Pie, Cell, Sector
} from "recharts";
import { TrendingUp, CloudRain, Activity, BarChart3, PieChart, Users, UserRound, Map, Thermometer, ArrowUpRight } from "lucide-react";

const rainfallVsCases = [
  { month: "Jul", rainfall: 45, cases: 12 },
  { month: "Aug", rainfall: 78, cases: 24 },
  { month: "Sep", rainfall: 95, cases: 38 },
  { month: "Oct", rainfall: 120, cases: 52 },
  { month: "Nov", rainfall: 145, cases: 73 },
  { month: "Dec", rainfall: 130, cases: 67 },
  { month: "Jan", rainfall: 110, cases: 58 },
];

const weeklyPredictions = [
  { week: "W1", predicted: 18, actual: 20 },
  { week: "W2", predicted: 24, actual: 22 },
  { week: "W3", predicted: 35, actual: 38 },
  { week: "W4", predicted: 28, actual: 27 },
  { week: "W5", predicted: 45, actual: 43 },
  { week: "W6", predicted: 58, actual: 61 },
  { week: "W7", predicted: 67, actual: 63 },
  { week: "W8", predicted: 73, actual: 75 },
];

const zoneBreakdown = [
  { zone: "North", dengue: 67, fever: 89, other: 23 },
  { zone: "Central", dengue: 52, fever: 71, other: 18 },
  { zone: "South", dengue: 34, fever: 56, other: 15 },
  { zone: "East", dengue: 12, fever: 28, other: 8 },
  { zone: "West", dengue: 18, fever: 34, other: 11 },
];

const ageData = [
  { name: '0–15 years', value: 28, color: '#4FC3F7' },
  { name: '16–45 years', value: 52, color: '#FFB800' },
  { name: '45+ years', value: 20, color: '#FF3B3B' },
];

const genderData = [
  { name: 'Male', value: 45, color: '#4FC3F7' },
  { name: 'Female', value: 50, color: '#CE93D8' },
  { name: 'Other', value: 5, color: '#00E676' },
];

const wardTrends = [
  { ward: "Ward 12 (Whitefield)", intensity: 88, status: "critical", growth: "+12%" },
  { ward: "Ward 05 (Indiranagar)", intensity: 45, status: "moderate", growth: "-3%" },
  { ward: "Ward 22 (Koramangala)", intensity: 72, status: "high", growth: "+5%" },
  { ward: "Ward 08 (Jayanagar)", intensity: 15, status: "low", growth: "-10%" },
  { ward: "Ward 15 (Hebbal)", intensity: 64, status: "high", growth: "+8%" },
];

export default function AdminAnalyticsContent() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             Analytical Intelligence
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Population Analytics Dashboard</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Medical demographic intelligence and regional trend auditing</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Prediction Accuracy", value: "87%", sub: "vs actual cases", icon: TrendingUp, color: "#4FC3F7" },
          { label: "Rainfall Correlation", value: "0.84", sub: "Pearson coeff.", icon: CloudRain, color: "#00E676" },
          { label: "AI Cluster Status", value: "v1.0", sub: "Training optimized", icon: Activity, color: "#FF3B3B" },
        ].map((stat, i) => (
          <div key={i} className="jagaruka-card p-8 group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-5 -mr-12 -mt-12 transition-transform group-hover:scale-150" style={{ backgroundColor: stat.color }} />
            <div className="flex items-start justify-between">
              <div>
                <div className="font-syne text-4xl font-black tracking-tighter transition-transform group-hover:scale-110 origin-left" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-[10px] text-foreground font-black uppercase tracking-[0.2em] font-space mt-2">{stat.label}</div>
                <div className="text-[9px] text-foreground/20 font-bold uppercase tracking-widest mt-0.5">{stat.sub}</div>
              </div>
              <div className="p-3 rounded-2xl bg-foreground/[0.03] border border-border group-hover:border-foreground/10 transition-colors">
                <stat.icon className="w-5 h-5 opacity-20 group-hover:opacity-100 transition-opacity" style={{ color: stat.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="jagaruka-card p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
              <CloudRain className="w-6 h-6 text-[#4FC3F7]" />
              Climate Correlation
            </h2>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-2 rounded-full bg-[#4FC3F7]" /> Rainfall
               </div>
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-2 rounded-full bg-[#FF3B3B]" /> Cases
               </div>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rainfallVsCases}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                  labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                />
                <Line yAxisId="left" type="monotone" dataKey="rainfall" stroke="#4FC3F7" strokeWidth={4} dot={false} activeDot={{ r: 8, strokeWidth: 0 }} />
                <Line yAxisId="right" type="monotone" dataKey="cases" stroke="#FF3B3B" strokeWidth={4} dot={false} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="jagaruka-card p-8 space-y-8">
           <div className="flex items-center justify-between">
            <h2 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
              <Activity className="w-6 h-6 text-[#00E676]" />
              Model Precision
            </h2>
             <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-0.5 border border-dashed border-[#00E676]" /> Forecast
               </div>
               <div className="flex items-center gap-2 text-[9px] font-black text-foreground/30 uppercase tracking-widest">
                 <div className="w-2 h-2 rounded-full bg-[#FFB800]" /> Actual
               </div>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyPredictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                  labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                />
                <Line type="monotone" dataKey="predicted" stroke="#00E676" strokeWidth={3} strokeDasharray="8 8" dot={false} activeDot={{ r: 8, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="actual" stroke="#FFB800" strokeWidth={4} dot={{ fill: "#FFB800", r: 4, strokeWidth: 2, stroke: "var(--background)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Age Group Analysis */}
        <div className="jagaruka-card p-10 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5">
             <Users className="w-32 h-32 text-foreground" />
          </div>
          <div className="flex items-center justify-between relative z-10">
            <h2 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
              <Users className="w-6 h-6 text-[#4FC3F7]" />
              Age Group Analysis
            </h2>
            <div className="px-3 py-1 bg-foreground/[0.03] border border-border rounded-lg text-[9px] font-black uppercase tracking-widest text-foreground/40">Demographic Split</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={ageData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {ageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {ageData.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-foreground/[0.02] border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] font-black text-foreground uppercase tracking-widest">{item.name}</span>
                  </div>
                  <span className="text-lg font-black font-mono-data" style={{ color: item.color }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gender Distribution */}
        <div className="jagaruka-card p-10 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
              <UserRound className="w-6 h-6 text-[#CE93D8]" />
              Gender Distribution
            </h2>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
               <span className="text-[9px] font-black text-[#00E676] uppercase tracking-widest font-mono-data">Live Feed</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center h-[220px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={genderData}
                  innerRadius={70}
                  outerRadius={90}
                  startAngle={90}
                  endAngle={450}
                  dataKey="value"
                  stroke="none"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Total</p>
               <p className="text-3xl font-black font-syne text-foreground">100%</p>
            </div>
          </div>
          <div className="flex justify-center gap-8">
            {genderData.map((item, i) => (
               <div key={i} className="text-center">
                 <p className="text-2xl font-black font-mono-data leading-none mb-1" style={{ color: item.color }}>{item.value}%</p>
                 <p className="text-[9px] font-black text-foreground/40 uppercase tracking-widest">{item.name}</p>
               </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ward-wise Trends */}
      <div className="jagaruka-card p-10 space-y-8 border-l-[8px] border-l-[#4FC3F7]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-syne font-black text-xl tracking-tight uppercase flex items-center gap-3">
              <Map className="w-6 h-6 text-[#4FC3F7]" />
              Ward-wise Epidemiological Trends
            </h2>
            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Regional heat intensity and localized growth markers</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-4 py-2 bg-foreground/[0.03] rounded-xl border border-border">
                <Activity className="w-3.5 h-3.5 text-[#FF3B3B]" />
                <span className="text-[9px] font-black text-foreground uppercase tracking-widest">Growth Forecast: +4.2%</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {wardTrends.map((ward, i) => (
            <div key={i} className="p-6 rounded-2xl bg-foreground/[0.02] border-2 border-border hover:border-foreground/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                 <div className={`w-2.5 h-2.5 rounded-full ${
                   ward.status === 'critical' ? 'bg-[#FF3B3B] animate-pulse shadow-[0_0_10px_#FF3B3B]' : 
                   ward.status === 'high' ? 'bg-[#FFB800]' : 
                   'bg-[#00E676]'
                 }`} />
                 <span className={`text-[10px] font-black font-mono-data ${ward.growth.startsWith('+') ? 'text-[#FF3B3B]' : 'text-[#00E676]'}`}>
                   {ward.growth}
                 </span>
              </div>
              <p className="text-[9px] font-black text-foreground/30 uppercase tracking-widest mb-1">{ward.ward}</p>
              <div className="flex items-end gap-2">
                 <span className="text-3xl font-black font-syne text-foreground">{ward.intensity}</span>
                 <span className="text-[10px] font-black text-foreground/40 uppercase mb-2">INDEX</span>
              </div>
              <div className="mt-4 h-1.5 w-full bg-foreground/[0.05] rounded-full overflow-hidden">
                 <div className="h-full transition-all duration-1000" style={{ 
                   width: `${ward.intensity}%`, 
                   backgroundColor: ward.status === 'critical' ? '#FF3B3B' : ward.status === 'high' ? '#FFB800' : '#00E676'
                 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
