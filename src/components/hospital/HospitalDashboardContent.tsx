"use client";

import Link from "next/link";
import {
  Activity, AlertTriangle, Bed, ChevronRight, Upload,
  Users, TrendingUp, TrendingDown, AlertCircle
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const trendData = [
  { day: "Jan 1", admissions: 4, dengue: 2 },
  { day: "Jan 3", admissions: 6, dengue: 3 },
  { day: "Jan 5", admissions: 5, dengue: 2 },
  { day: "Jan 7", admissions: 9, dengue: 5 },
  { day: "Jan 9", admissions: 12, dengue: 7 },
  { day: "Jan 11", admissions: 15, dengue: 10 },
  { day: "Jan 13", admissions: 11, dengue: 8 },
  { day: "Jan 15", admissions: 14, dengue: 12 },
];

const recentPatients = [
  { id: "PT-1041", age: 34, symptoms: ["Fever", "Headache", "Rash"], severity: "moderate", date: "Today" },
  { id: "PT-1040", age: 67, symptoms: ["Fever", "Joint Pain", "Bleeding"], severity: "severe", date: "Today" },
  { id: "PT-1039", age: 23, symptoms: ["Fever", "Fatigue"], severity: "mild", date: "Yesterday" },
  { id: "PT-1038", age: 45, symptoms: ["Fever", "Vomiting", "Pain Behind Eyes"], severity: "moderate", date: "Yesterday" },
];

const severityColors: Record<string, string> = {
  mild: "#00E676",
  moderate: "#FFB800",
  severe: "#FF3B3B",
};

export default function HospitalDashboardContent() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
             Medical Node Active
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Facility Dashboard</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">City General Hospital • North Zone</p>
        </div>
        <Link href="/hospital/upload-data" className="flex items-center justify-center gap-3 px-8 py-4 bg-[#FFB800] text-[#0A0F1E] rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.05] hover:shadow-xl hover:shadow-[#FFB800]/20 transition-all active:scale-[0.95]">
          <Upload className="w-5 h-5" />
          Transmit Daily Data
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Today's Admissions", value: "14", icon: Activity, trend: "+2", up: true, color: "#4FC3F7" },
          { label: "Active Dengue", value: "47", icon: AlertTriangle, trend: "+5", up: true, color: "#FF3B3B" },
          { label: "Bed Availability", value: "43%", icon: Bed, trend: "-8%", up: false, color: "#FFB800" },
          { label: "Outbreak Index", value: "HIGH", icon: AlertCircle, trend: "CRITICAL", up: true, color: "#FF3B3B" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="jagaruka-card p-6 flex flex-col group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform" style={{ backgroundColor: `${kpi.color}10`, border: `1px solid ${kpi.color}20` }}>
                  <Icon className="w-6 h-6" style={{ color: kpi.color }} />
                </div>
                <div className={`flex items-center gap-1.5 text-[10px] font-black font-mono-data tracking-tighter ${kpi.up ? "text-[#FF3B3B]" : "text-[#00E676]"}`}>
                  {kpi.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {kpi.trend}
                </div>
              </div>
              <div className="font-syne text-4xl font-black tracking-tighter" style={{ color: kpi.color }}>{kpi.value}</div>
              <div className="text-[10px] text-foreground/20 font-bold uppercase tracking-[0.2em] font-space mt-1">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Zone Advisory */}
      <div className="p-6 rounded-3xl bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/10 flex flex-col md:flex-row md:items-center gap-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF3B3B]/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
        <div className="w-14 h-14 rounded-2xl bg-[#FF3B3B] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#FF3B3B]/20 relative z-10">
          <AlertTriangle className="w-7 h-7 text-white animate-pulse" />
        </div>
        <div className="space-y-1 relative z-10">
          <p className="font-syne font-black text-[#FF3B3B] text-lg uppercase tracking-tight">Regional Outbreak Protocol: High Alert</p>
          <p className="text-[11px] text-foreground/50 font-bold font-space uppercase tracking-tighter leading-relaxed">
            AI Prediction Engine: 78% probability of mass cluster formation in North Zone within 72 hours. Admissions up 34% WoW.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Trend Visualization */}
        <div className="lg:col-span-7 jagaruka-card p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Admission Analytics</h2>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[#4FC3F7]" />
                 <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Total</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[#FF3B3B]" />
                 <span className="text-[9px] font-black text-foreground/30 uppercase tracking-widest">Dengue</span>
               </div>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-[0.03]" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "currentColor", fontSize: 10, fontWeight: 700 }} className="opacity-40" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "var(--background)", border: "2px solid var(--border)", borderRadius: "1.5rem", padding: "12px", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                  labelStyle={{ fontWeight: 900, marginBottom: "4px", color: "var(--foreground)" }}
                />
                <Line type="monotone" dataKey="admissions" stroke="#4FC3F7" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: "var(--background)" }} activeDot={{ r: 8, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="dengue" stroke="#FF3B3B" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: "var(--background)" }} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Patient Feed */}
        <div className="lg:col-span-5 jagaruka-card p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Recent Intake</h2>
            <Link href="/hospital/patients" className="text-[10px] font-black text-[#FFB800] uppercase tracking-widest hover:underline">Full Database</Link>
          </div>
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {recentPatients.map((patient, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-foreground/[0.02] border border-border group hover:bg-foreground/[0.04] transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner" style={{ backgroundColor: `${severityColors[patient.severity]}10`, border: `1px solid ${severityColors[patient.severity]}20` }}>
                    <Users className="w-5 h-5" style={{ color: severityColors[patient.severity] }} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-foreground uppercase tracking-tight">{patient.id}</p>
                    <p className="text-[10px] text-foreground/30 font-bold uppercase tracking-widest">{patient.date} • Age {patient.age}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] px-2 py-1 rounded-lg font-black uppercase tracking-widest" style={{ color: severityColors[patient.severity], backgroundColor: `${severityColors[patient.severity]}10`, border: `1px solid ${severityColors[patient.severity]}20` }}>
                    {patient.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link href="/hospital/register-patient" className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-dashed border-border hover:border-[#FFB800]/50 hover:bg-[#FFB800]/5 transition-all group">
            <div className="w-8 h-8 rounded-lg bg-[#FFB800]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
               <Plus className="w-4 h-4 text-[#FFB800]" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40 group-hover:text-foreground transition-colors">Register New Intake</span>
          </Link>
        </div>
      </div>

      {/* Operations Mode */}
      <div className="jagaruka-card p-8 space-y-6">
        <h2 className="font-syne font-extrabold text-xl tracking-tight uppercase">Operations Protocol</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Nominal Load", value: "normal", color: "#00E676" },
            { label: "High Capacity", value: "high_load", color: "#FFB800" },
            { label: "Emergency Lock", value: "emergency", color: "#FF3B3B" },
          ].map((status) => (
            <button key={status.value} className="flex flex-col items-center gap-2 p-6 rounded-[2rem] border-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundColor: `${status.color}05`, borderColor: `${status.color}20`, color: status.color }}>
              <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: status.color, boxShadow: `0 0 10px ${status.color}` }} />
              <span className="text-xs font-black uppercase tracking-[0.2em]">{status.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Plus } from "lucide-react";
