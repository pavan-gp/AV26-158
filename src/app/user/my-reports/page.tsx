"use client";

import UserLayout from "@/components/portal/UserLayout";
import { ClipboardList, Calendar, Loader2, Search, Filter, ArrowRight, Download, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/../supabase/client";
import jsPDF from "jspdf";

const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

export default function MyReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchReports() {
      const { data: { user } } = await supabase.auth.getUser();
      
      let target_user_id = user?.id;
      if (!target_user_id) {
        // Demo Mode Fallback: use first available user
        const { data: demoUser } = await supabase.from('users').select('id').limit(1).single();
        if (demoUser) target_user_id = demoUser.id;
      }

      if (target_user_id) {
        const { data } = await supabase
          .from('symptom_reports')
          .select('*')
          .eq('user_id', target_user_id)
          .order('created_at', { ascending: false });
        
        if (data) setReports(data);
      } else {
        // No user found at all, fetch anonymous reports (user_id IS NULL)
        const { data } = await supabase
          .from('symptom_reports')
          .select('*')
          .is('user_id', null)
          .order('created_at', { ascending: false })
          .limit(10);
        if (data) setReports(data);
      }
      setLoading(false);
    }
    fetchReports();
  }, []);

  const handleDownload = (report: any) => {
    const doc = new jsPDF();
    
    // Header Background
    doc.setFillColor(10, 15, 30);
    doc.rect(0, 0, 210, 40, "F");

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("Jagaruka AI", 15, 20);
    
    doc.setTextColor(79, 195, 247);
    doc.setFontSize(12);
    doc.text("OFFICIAL DIAGNOSTIC RECORD", 15, 28);

    // Date & Time
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString()}`, 130, 20);
    doc.text(`Record ID: ${report.id.substring(0, 8).toUpperCase()}`, 130, 26);

    // Body Setup
    let yPos = 60;

    // Report Summary Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Patient Assessment Summary", 15, yPos);
    
    yPos += 10;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);
    doc.text(`Assessment Date:  ${new Date(report.created_at).toLocaleDateString()}`, 15, yPos);
    
    yPos += 8;
    doc.text(`Primary Diagnosis:  ${report.disease_flag || "Health Assessment"}`, 15, yPos);
    
    yPos += 8;
    doc.text(`AI Risk Score:      ${report.ai_risk_score}%`, 15, yPos);
    
    yPos += 8;
    doc.text(`Risk Level:         ${report.risk_level?.toUpperCase()}`, 15, yPos);

    // Symptoms Section
    yPos += 15;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("Reported Symptoms", 15, yPos);
    
    yPos += 8;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    
    const symptomsStr = report.symptoms ? report.symptoms.join(', ') : 'None recorded';
    const splitSymptoms = doc.splitTextToSize(symptomsStr, 180);
    doc.text(splitSymptoms, 15, yPos);
    
    yPos += (splitSymptoms.length * 6) + 10;

    // Protocol Section
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 59, 59);
    doc.text("Recommended Medical Protocol", 15, yPos);
    
    yPos += 8;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    
    const actionStr = report.recommended_action || 'Consult a healthcare professional';
    const splitAction = doc.splitTextToSize(actionStr, 180);
    doc.text(splitAction, 15, yPos);

    // Footer / Disclaimer
    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(150, 150, 150);
    const disclaimer = "Disclaimer: This is an AI-generated preliminary assessment. It is not a substitute for professional medical diagnosis. Please consult a licensed medical professional for formal medical advice.";
    const splitDisclaimer = doc.splitTextToSize(disclaimer, 180);
    doc.text(splitDisclaimer, 15, 275); // Bottom of A4

    doc.save(`Jagaruka_Diagnostic_${report.id.substring(0, 8)}.pdf`);
  };

  const handleDelete = async (id: string) => {
    setReports(reports.filter((r) => r.id !== id));
    await supabase.from('symptom_reports').delete().eq('id', id);
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[#4FC3F7] opacity-20" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/20 animate-pulse">Fetching Medical Records</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
               Medical History
            </div>
            <h1 className="font-syne text-4xl font-extrabold text-foreground tracking-tight">Diagnostic Records</h1>
            <p className="text-foreground/40 text-sm font-space font-medium">Encrypted history of your AI-powered symptom assessments and risk logs.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
              <input type="text" placeholder="Search diagnostics..." className="w-full pl-11 pr-4 py-3.5 bg-foreground/[0.03] border border-border rounded-2xl text-xs font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all shadow-inner" />
            </div>
            <button className="p-3.5 bg-foreground/[0.03] border border-border rounded-2xl hover:bg-foreground/[0.05] transition-all group">
              <Filter className="w-5 h-5 text-foreground/30 group-hover:text-foreground transition-colors" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Total Records", count: reports.length, color: "text-foreground" },
            { label: "High Risk Flags", count: reports.filter(r => r.risk_level === "high").length, color: "text-[#FF3B3B]" },
            { label: "Normal Reports", count: reports.filter(r => r.risk_level === "low").length, color: "text-[#00E676]" },
          ].map((stat, i) => (
            <div key={i} className="jagaruka-card p-6 flex flex-col items-center text-center group hover:-translate-y-1 transition-all">
              <div className={`font-syne text-4xl font-black tracking-tighter ${stat.color}`}>{stat.count}</div>
              <div className="text-[10px] text-foreground/20 font-bold uppercase tracking-[0.2em] font-space mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="jagaruka-card p-20 text-center flex flex-col items-center gap-6 bg-foreground/[0.01] border-dashed border-2">
              <div className="w-20 h-20 rounded-[2.5rem] bg-foreground/[0.03] flex items-center justify-center text-foreground/10 border border-border">
                <ClipboardList className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold font-syne tracking-tight">No Diagnostics Found</p>
                <p className="text-foreground/30 text-xs font-bold font-space uppercase tracking-widest max-w-xs mx-auto leading-relaxed">You haven't performed any AI symptom assessments yet. Your history will appear here.</p>
              </div>
              <a href="/user/symptom-checker" className="px-8 py-3.5 bg-[#4FC3F7] text-[#0A0F1E] rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.05] transition-all shadow-lg shadow-[#4FC3F7]/20">
                Run First Analysis
              </a>
            </div>
          ) : (
            reports.map((report) => (
              <div key={report.id} className="jagaruka-card p-6 group hover:shadow-xl hover:shadow-foreground/5 transition-all bg-background border-2 hover:border-[#4FC3F7]/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none group-hover:scale-150 transition-transform duration-1000 rounded-full blur-3xl" style={{ backgroundColor: riskColors[report.risk_level] || "#4FC3F7" }} />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm border" style={{ backgroundColor: `${riskColors[report.risk_level] || "#4FC3F7"}10`, borderColor: `${riskColors[report.risk_level] || "#4FC3F7"}20` }}>
                      <ClipboardList className="w-7 h-7" style={{ color: riskColors[report.risk_level] || "#4FC3F7" }} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                         <p className="font-syne font-black text-xl text-foreground tracking-tight leading-none">{report.disease_flag || "Health Assessment"}</p>
                         <span className="text-[9px] px-2 py-0.5 rounded-lg font-black uppercase tracking-widest border" style={{ color: riskColors[report.risk_level] || "#4FC3F7", borderColor: `${riskColors[report.risk_level] || "#4FC3F7"}40`, backgroundColor: `${riskColors[report.risk_level] || "#4FC3F7"}10` }}>
                           {report.risk_level}
                         </span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-foreground/30 font-space uppercase tracking-widest">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(report.created_at).toLocaleDateString()}
                        <div className="w-1 h-1 rounded-full bg-foreground/10" />
                        {new Date(report.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8 px-6 py-3 bg-foreground/[0.02] rounded-2xl border border-border/50">
                    <div className="text-center">
                      <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-0.5">Risk Score</p>
                      <div className="font-mono-data text-2xl font-black tracking-tighter" style={{ color: riskColors[report.risk_level] || "#4FC3F7" }}>{report.ai_risk_score}%</div>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <button onClick={() => handleDownload(report)} className="p-2 rounded-xl hover:bg-foreground/5 transition-all text-foreground/20 hover:text-foreground">
                       <Download className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(report.id)} className="p-2 rounded-xl hover:bg-[#FF3B3B]/10 transition-all text-foreground/20 hover:text-[#FF3B3B]" title="Delete Report">
                       <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 my-6">
                  {report.symptoms?.map((s: string) => (
                    <span key={s} className="text-[10px] px-3 py-1.5 rounded-xl bg-foreground/[0.02] border border-border text-foreground/50 font-bold font-space uppercase tracking-tighter">{s}</span>
                  ))}
                </div>
                
                <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: riskColors[report.risk_level] || "#4FC3F7" }} />
                    <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] font-space">
                      Medical Directive: <span className="text-foreground/60">{report.recommended_action}</span>
                    </p>
                  </div>
                  <button className="text-[10px] font-black text-[#4FC3F7] uppercase tracking-widest flex items-center gap-2 group/btn">
                    Access Full Diagnostic
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </UserLayout>
  );
}
