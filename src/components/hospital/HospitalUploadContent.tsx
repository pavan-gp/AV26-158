"use client";

import { useState, useEffect } from "react";
import { CheckCircle, FileText, Calendar, AlertTriangle, Loader2, Database, ShieldCheck, ArrowRight } from "lucide-react";
import { submitHospitalReport } from "@/app/actions";
import { createClient } from "@/../supabase/client";

export default function HospitalUploadContent() {
  const [submitted, setSubmitted] = useState(false);
  const [transferred, setTransferred] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const supabase = createClient();

  async function fetchSubmissions() {
    const { data } = await supabase
      .from('hospital_reports')
      .select('*')
      .order('report_date', { ascending: false })
      .limit(5);
    if (data) setSubmissions(data);
  }

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setUploading(true);
    const formData = new FormData(form);
    const result = await submitHospitalReport(formData);
    setUploading(false);
    if (result.success) {
      setSubmitted(true);
      setTransferred(false);
      fetchSubmissions();
      form.reset();
    } else {
      alert("Transmission failed: " + result.error);
    }
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-700">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
           Daily Telemetry Feed
        </div>
        <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">System Report Transmission</h1>
        <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Aggregate clinical indicators and logistics into the central intelligence core</p>
      </div>

      {submitted && (
        <div className="p-6 rounded-[2rem] bg-[#00E676]/5 border-2 border-[#00E676]/20 flex flex-col sm:flex-row items-center justify-between gap-5 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#00E676] flex items-center justify-center shadow-lg shadow-[#00E676]/20 flex-shrink-0">
               <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-black text-[#00E676] uppercase tracking-widest">{transferred ? "Data Transferred to Authority" : "Transmission Successful"}</p>
              <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">
                {transferred ? "Secure payload delivered to Admin Panel • Ready for review" : "Telemetry packets ACK'd by central node • Data integrated into current epoch"}
              </p>
            </div>
          </div>
          {!transferred && (
            <button onClick={() => setTransferred(true)} className="px-6 py-3 bg-[#4FC3F7] text-[#0A0F1E] rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-[1.05] transition-all flex items-center gap-2 whitespace-nowrap shadow-lg shadow-[#4FC3F7]/20 flex-shrink-0">
              Transfer Data to Authority <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
           <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#FFB800]">
             <div className="flex items-center gap-3">
               <div className="p-2 rounded-xl bg-[#FFB800]/10">
                 <Database className="w-6 h-6 text-[#FFB800]" />
               </div>
               <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Daily Metrics Matrix</h2>
             </div>

             <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Telemetry Timestamp</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
                    <input type="date" name="date" defaultValue={new Date().toISOString().split("T")[0]}
                      className="w-full pl-12 pr-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground focus:outline-none focus:border-[#FFB800]/50 transition-all font-mono-data text-sm font-bold shadow-inner" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { label: "Confirmed Vectors (Dengue)", name: "dengue", placeholder: "0", color: "#FF3B3B" },
                    { label: "Anomalous Fever Clusters", name: "fever", placeholder: "0", color: "#FFB800" },
                    { label: "Ready Logistics (Available Beds)", name: "beds", placeholder: "0", color: "#00E676" },
                    { label: "Neural/ICU Saturation (%)", name: "icu", placeholder: "0", color: "#4FC3F7" },
                    { label: "Critical Influx Admissions", name: "emergency", placeholder: "0", color: "#FF3B3B" },
                    { label: "Pathogen Mortalities", name: "deaths", placeholder: "0", color: "#FF3B3B" },
                  ].map((field) => (
                    <div key={field.name} className="space-y-2">
                      <label className="text-[10px] font-black text-foreground/20 uppercase tracking-widest font-space px-1 leading-none">{field.label}</label>
                      <input type="number" name={field.name} min="0" placeholder={field.placeholder} defaultValue="0"
                        className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none transition-all font-mono-data text-sm font-bold shadow-inner"
                        style={{ borderColor: "", outlineColor: field.color }}
                      />
                    </div>
                  ))}
                </div>
             </div>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="jagaruka-card p-10 space-y-8">
              <div className="flex items-center gap-3">
                 <div className="p-2 rounded-xl bg-[#00E676]/10">
                   <ShieldCheck className="w-6 h-6 text-[#00E676]" />
                 </div>
                 <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Commit Stream</h2>
              </div>
              <p className="text-[10px] font-bold text-foreground/40 uppercase leading-relaxed tracking-tight">Review data fidelity before committing to the centralized epidemiological brain.</p>
              
              <button type="submit" disabled={uploading} className="w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] bg-foreground text-background hover:scale-[1.02] transition-all active:scale-[0.98] disabled:opacity-20 flex items-center justify-center gap-4 shadow-2xl">
                {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <FileText className="w-6 h-6" />}
                {uploading ? "DISPATCHING..." : "TRANSMIT DATA"}
              </button>

              <div className="pt-8 border-t border-border">
                 <h4 className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em] mb-6 px-1">Transmission History</h4>
                 <div className="space-y-4">
                    {submissions.map((sub, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-foreground/[0.02] border border-border flex flex-col gap-3 group hover:bg-foreground/[0.04] transition-all">
                        <div className="flex justify-between items-center">
                           <span className="text-[10px] font-black font-mono-data text-foreground/40 uppercase">{sub.report_date}</span>
                           <span className="text-[8px] px-2 py-0.5 rounded-lg font-black uppercase tracking-widest bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20 flex items-center gap-1">
                             <ShieldCheck className="w-2.5 h-2.5" /> ACK'D
                           </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                           <div className="text-center">
                              <p className="text-[8px] font-black text-foreground/20 uppercase tracking-tighter">Dengue</p>
                              <p className="text-xs font-black text-[#FF3B3B]">{sub.dengue_cases}</p>
                           </div>
                           <div className="text-center border-x border-border">
                              <p className="text-[8px] font-black text-foreground/20 uppercase tracking-tighter">Fever</p>
                              <p className="text-xs font-black text-[#FFB800]">{sub.fever_cases}</p>
                           </div>
                           <div className="text-center">
                              <p className="text-[8px] font-black text-foreground/20 uppercase tracking-tighter">Beds</p>
                              <p className="text-xs font-black text-[#00E676]">{sub.available_beds}</p>
                           </div>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
}
