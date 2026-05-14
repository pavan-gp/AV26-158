"use client";

import AdminLayout from "@/components/portal/AdminLayout";
import { useEffect, useState } from "react";
import { createClient } from "@/../supabase/client";
import { Loader2, Database, ShieldCheck, Activity, Users, Download, Trash2, FileJson, CheckCircle2 } from "lucide-react";

export default function AdminDataViewerPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const [deleting, setDeleting] = useState<string | null>(null);

  async function fetchReports() {
    const { data, error } = await supabase
      .from('hospital_reports')
      .select('*, hospitals(name)')
      .order('report_date', { ascending: false });
    
    if (data) setReports(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchReports();
    const interval = setInterval(fetchReports, 3000);
    return () => clearInterval(interval);
  }, []);

  const downloadCSV = () => {
    const headers = ["Transmission Date", "Hospital Node", "Dengue Cases", "Fever Cases", "Available Beds", "ICU Saturation", "Critical Influx", "Status"];
    const csvContent = [
      headers.join(","),
      ...reports.map(r => [
        r.report_date,
        r.hospitals?.name || r.hospital_id,
        r.dengue_cases,
        r.fever_cases,
        r.available_beds,
        r.icu_occupancy,
        r.emergency_cases,
        "VERIFIED"
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jagaruka_telemetry_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const deleteReport = async (id: string) => {
    if (!confirm("Are you sure you want to delete this telemetry packet from the secure archive?")) return;
    setDeleting(id);
    const { error } = await supabase.from('hospital_reports').delete().eq('id', id);
    if (!error) {
      setReports(reports.filter(r => r.id !== id));
    } else {
      alert("Encryption failure: Could not purge record");
    }
    setDeleting(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
               Data Authority
            </div>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Transmitted Hospital Data</h1>
            <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Review all telemetry packets sent by decentralized medical nodes</p>
          </div>
          <button 
            onClick={downloadCSV}
            className="px-6 py-4 bg-foreground text-background rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-[1.02] transition-all flex items-center gap-3 shadow-xl"
          >
            <Download className="w-4 h-4" /> Export All Packets
          </button>
        </div>

        <div className="jagaruka-card overflow-hidden border-2 shadow-2xl relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/[0.01] rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
          
          <div className="overflow-x-auto relative z-10">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-foreground/[0.01] border-b-2 border-border">
                  {["Transmission Date", "Hospital Node", "Dengue Cases", "Fever Cases", "Available Beds", "ICU Saturation", "Critical Influx", "Status", "Actions"].map(h => (
                    <th key={h} className="px-6 py-5 text-left text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-8 py-20 text-center">
                      <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#4FC3F7] opacity-50" />
                      <p className="mt-4 text-[10px] font-black text-foreground/20 uppercase tracking-widest">Accessing Secure Database...</p>
                    </td>
                  </tr>
                ) : reports.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-8 py-20 text-center">
                       <div className="w-16 h-16 rounded-[2rem] bg-foreground/[0.02] border border-border flex items-center justify-center mx-auto mb-4">
                          <Database className="w-8 h-8 text-foreground/10" />
                       </div>
                       <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">No telemetry data transmitted yet</p>
                    </td>
                  </tr>
                ) : (
                  reports.map((report, i) => (
                    <tr key={i} className="hover:bg-foreground/[0.02] transition-all group">
                      <td className="px-6 py-5 text-xs font-black text-foreground font-mono-data uppercase">{report.report_date}</td>
                      <td className="px-6 py-5">
                         <div className="flex items-center gap-2">
                           <Activity className="w-3.5 h-3.5 text-foreground/10" />
                           <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{report.hospitals?.name || report.hospital_id.slice(0,8)}</span>
                         </div>
                      </td>
                      <td className="px-6 py-5 font-mono-data text-xs font-black text-[#FF3B3B]">{report.dengue_cases}</td>
                      <td className="px-6 py-5 font-mono-data text-xs font-black text-[#FFB800]">{report.fever_cases}</td>
                      <td className="px-6 py-5 font-mono-data text-xs font-black text-[#00E676]">{report.available_beds}</td>
                      <td className="px-6 py-5 font-mono-data text-xs font-black text-foreground">{report.icu_occupancy}%</td>
                      <td className="px-6 py-5 font-mono-data text-xs font-black text-[#FF3B3B]">{report.emergency_cases}</td>
                       <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                           <span className="text-[9px] px-2.5 py-1 rounded-lg border-2 font-black uppercase tracking-widest shadow-sm bg-[#00E676]/10 text-[#00E676] border-[#00E676]/30 flex items-center gap-1 w-fit">
                            <ShieldCheck className="w-2.5 h-2.5" /> VERIFIED
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button 
                             onClick={() => deleteReport(report.id)}
                             disabled={deleting === report.id}
                             className="p-2 rounded-xl bg-[#FF3B3B]/10 text-[#FF3B3B] hover:bg-[#FF3B3B] hover:text-white transition-all"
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
            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Total Packets: {reports.length}</span>
            <div className="flex items-center gap-2">
               <ShieldCheck className="w-4 h-4 text-[#00E676]" />
               <span className="text-[9px] font-black text-[#00E676] uppercase tracking-widest">Central Intel Active</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
