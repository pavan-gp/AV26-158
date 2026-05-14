"use client";

import HospitalLayout from "@/components/portal/HospitalLayout";
import { useState, useEffect } from "react";
import { FileText, Download, Calendar, Filter, Plus, FileCheck, Loader2, Database, ShieldCheck, Activity, Trash2 } from "lucide-react";
import { createClient } from "@/../supabase/client";
import Link from "next/link";

export default function HospitalReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const [deleting, setDeleting] = useState<string | null>(null);

  async function fetchReports() {
    const { data } = await supabase
      .from('hospital_reports')
      .select('*')
      .order('report_date', { ascending: false });
    
    if (data) setReports(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchReports();
  }, []);

  const downloadReport = (report: any) => {
    const headers = ["Epoch Date", "Dengue Cases", "Fever Cases", "Resource Capacity", "System ACK"];
    const row = [
      report.report_date,
      report.dengue_cases,
      report.fever_cases,
      `${report.available_beds}%`,
      "TRANSMITTED"
    ];
    const csvContent = [headers.join(","), row.join(",")].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${report.report_date}_${report.id.slice(0,4)}.csv`;
    a.click();
  };

  const deleteReport = async (id: string) => {
    if (!confirm("Are you sure you want to purge this transmission log from the local node archive?")) return;
    setDeleting(id);
    const { error } = await supabase.from('hospital_reports').delete().eq('id', id);
    if (!error) {
      setReports(reports.filter(r => r.id !== id));
    } else {
      alert("Archive error: Could not purge record");
    }
    setDeleting(null);
  };

  return (
    <HospitalLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
               Historical Archive
            </div>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Facility Reporting</h1>
            <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Digital audit logs and clinical transmission history</p>
          </div>
          <Link href="/hospital/upload-data" className="flex items-center justify-center gap-3 px-8 py-4 bg-foreground text-background rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] transition-all shadow-xl active:scale-[0.95]">
            <Plus className="w-5 h-5" /> Dispatch Daily Report
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Submission Rate", value: "100%", sub: "Last 30 cycles", icon: FileCheck, color: "#00E676" },
            { label: "Reports Generated", value: "30", sub: "Current month", icon: Calendar, color: "#4FC3F7" },
            { label: "External Exports", value: "12", sub: "PDF/CSV verified", icon: Download, color: "#CE93D8" },
          ].map((stat, i) => (
            <div key={i} className="jagaruka-card p-8 group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-5 -mr-12 -mt-12 transition-transform group-hover:scale-150" style={{ backgroundColor: stat.color }} />
               <div className="flex items-start justify-between">
                  <div className="space-y-1">
                     <div className="font-syne text-4xl font-black tracking-tighter" style={{ color: stat.color }}>{stat.value}</div>
                     <div className="text-[10px] font-black text-foreground uppercase tracking-[0.2em] font-space">{stat.label}</div>
                     <div className="text-[9px] text-foreground/20 font-bold uppercase tracking-widest leading-none">{stat.sub}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-foreground/[0.03] border border-border group-hover:border-foreground/10 transition-colors">
                     <stat.icon className="w-5 h-5 opacity-20 group-hover:opacity-100 transition-opacity" style={{ color: stat.color }} />
                  </div>
               </div>
            </div>
          ))}
        </div>

        <div className="jagaruka-card overflow-hidden border-2 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/[0.01] rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
          
          <div className="p-6 border-b-2 border-border flex items-center justify-between bg-foreground/[0.01]">
            <h3 className="font-black text-xs font-syne uppercase tracking-[0.3em] text-foreground/20">Telemetry Transmission Logs</h3>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-xl bg-foreground/[0.03] border-2 border-border hover:bg-foreground/[0.06] transition-all">
                <Filter className="w-4 h-4 text-foreground/40" />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-foreground/[0.01] border-b-2 border-border">
                  {["Epoch Date", "Vector Density (D/F)", "Logistics Status", "System ACK", "Payload"].map(h => (
                    <th key={h} className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-foreground/20">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                      <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#FFB800] opacity-50" />
                    </td>
                  </tr>
                ) : reports.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                       <div className="w-16 h-16 rounded-[2rem] bg-foreground/[0.02] border border-border flex items-center justify-center mx-auto mb-4">
                          <FileText className="w-8 h-8 text-foreground/10" />
                       </div>
                       <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">No report telemetry detected in database</p>
                    </td>
                  </tr>
                ) : (
                  reports.map((report) => (
                    <tr key={report.id} className="hover:bg-foreground/[0.02] transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded-lg bg-foreground/[0.03] border border-border group-hover:border-[#FFB800]/50 transition-colors">
                            <Calendar className="w-4 h-4 text-foreground/20 group-hover:text-[#FFB800] transition-colors" />
                          </div>
                          <span className="text-sm font-mono-data font-black text-foreground uppercase">{report.report_date}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                           <div className="text-right">
                              <p className="text-sm font-black text-[#FF3B3B] font-mono-data leading-none">{report.dengue_cases}</p>
                              <p className="text-[7px] font-black text-foreground/20 uppercase tracking-widest mt-1">Dengue</p>
                           </div>
                           <div className="w-px h-6 bg-border" />
                           <div>
                              <p className="text-sm font-black text-[#FFB800] font-mono-data leading-none">{report.fever_cases}</p>
                              <p className="text-[7px] font-black text-foreground/20 uppercase tracking-widest mt-1">Fever</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className="space-y-1">
                            <p className="text-sm font-black text-[#00E676] font-mono-data leading-none">{report.available_beds}%</p>
                            <p className="text-[7px] font-black text-foreground/20 uppercase tracking-widest">Resource Capacity</p>
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-2">
                           <ShieldCheck className="w-3 h-3 text-[#00E676]" />
                           <span className="text-[9px] font-black text-[#00E676] uppercase tracking-widest">TRANSMITTED</span>
                         </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => downloadReport(report)}
                            className="inline-flex items-center gap-2 text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest hover:underline group/btn"
                          >
                             Export CSV
                             <Download className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-y-0.5" />
                          </button>
                          <div className="w-px h-4 bg-border" />
                          <button 
                             onClick={() => deleteReport(report.id)}
                             disabled={deleting === report.id}
                             className="p-1.5 rounded-lg bg-[#FF3B3B]/10 text-[#FF3B3B] hover:bg-[#FF3B3B] hover:text-white transition-all"
                           >
                             {deleting === report.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-6 border-t-2 border-border bg-foreground/[0.01] flex items-center justify-between">
            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Medical Node Integrity: NOMINAL</span>
            <div className="flex items-center gap-2">
               <Activity className="w-4 h-4 text-[#4FC3F7]" />
               <span className="text-[9px] font-black text-[#4FC3F7] uppercase tracking-widest">Historical Telemetry Linked</span>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
