"use client";

import HospitalLayout from "@/components/portal/HospitalLayout";
import { Search, Filter, Users, Plus, Loader2, ArrowRight, ShieldCheck, Activity } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/../supabase/client";

const severityColors: Record<string, string> = { mild: "#00E676", moderate: "#FFB800", severe: "#FF3B3B" };
const statusColors: Record<string, string> = { active: "#4FC3F7", critical: "#FF3B3B", recovered: "#00E676" };

export default function HospitalPatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [diseaseFilter, setDiseaseFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function fetchPatients() {
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) setPatients(data);
      setLoading(false);
    }
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.disease_type?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDisease = !diseaseFilter || patient.disease_type === diseaseFilter;
    const matchesSeverity = !severityFilter || patient.severity === severityFilter;

    return matchesSearch && matchesDisease && matchesSeverity;
  });

  return (
    <HospitalLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
               Clinical Data Matrix
            </div>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Shared Patient Core</h1>
            <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Global synchronization across all decentralized medical nodes</p>
          </div>
          <Link href="/hospital/add-patient" className="flex items-center justify-center gap-3 px-8 py-4 bg-[#FFB800] text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] transition-all shadow-xl shadow-[#FFB800]/20 active:scale-[0.95]">
            <Plus className="w-5 h-5" /> New Pathogen Entry
          </Link>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[300px] group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-[#FFB800] transition-colors" />
            <input 
              type="text" 
              placeholder="Search by ID, Diagnosis, Geographic Node..."
              className="w-full pl-12 pr-6 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#FFB800]/50 text-sm font-bold shadow-inner transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
             <select 
               className="flex-1 sm:flex-none px-6 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground/60 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-[#FFB800]/50 shadow-inner"
               value={diseaseFilter}
               onChange={(e) => setDiseaseFilter(e.target.value)}
             >
               <option value="" className="bg-background">All Pathogens</option>
               <option value="dengue" className="bg-background">Dengue Fever</option>
               <option value="dengue_hemorrhagic" className="bg-background">Dengue Hemorrhagic</option>
               <option value="viral_fever" className="bg-background">Viral Fever</option>
               <option value="suspected_dengue" className="bg-background">Suspected Vectors</option>
             </select>
             <select 
               className="flex-1 sm:flex-none px-6 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground/60 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-[#FFB800]/50 shadow-inner"
               value={severityFilter}
               onChange={(e) => setSeverityFilter(e.target.value)}
             >
               <option value="" className="bg-background">All Severity</option>
               <option value="mild" className="bg-background text-[#00E676]">Nominal</option>
               <option value="moderate" className="bg-background text-[#FFB800]">Elevated</option>
               <option value="severe" className="bg-background text-[#FF3B3B]">Critical</option>
             </select>
          </div>
        </div>

        <div className="jagaruka-card overflow-hidden border-2 shadow-2xl relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/[0.01] rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
          
          <div className="overflow-x-auto relative z-10">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-foreground/[0.01] border-b-2 border-border">
                  {["Vector ID", "Age", "Diagnosis", "Pathometric Stream", "Severity", "Node Location", "Timestamp", "Status"].map(h => (
                    <th key={h} className="px-8 py-5 text-left text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-8 py-20 text-center">
                      <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#FFB800] opacity-50" />
                      <p className="mt-4 text-[10px] font-black text-foreground/20 uppercase tracking-widest">Decrypting Central Matrix...</p>
                    </td>
                  </tr>
                ) : filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-8 py-20 text-center">
                       <div className="w-16 h-16 rounded-[2rem] bg-foreground/[0.02] border border-border flex items-center justify-center mx-auto mb-4">
                          <Users className="w-8 h-8 text-foreground/10" />
                       </div>
                       <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">No data packets detected for current parameters</p>
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient, i) => (
                    <tr key={i} className="hover:bg-foreground/[0.02] transition-all group">
                      <td className="px-8 py-6 font-mono-data text-xs font-black text-[#4FC3F7] uppercase">PT-{patient.id?.slice(0, 8)}</td>
                      <td className="px-8 py-6 text-sm font-black text-foreground">{patient.age}y</td>
                      <td className="px-8 py-6">
                         <span className="text-[10px] font-black text-foreground/60 uppercase tracking-tight group-hover:text-foreground transition-colors">{patient.disease_type}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-wrap gap-1.5">
                          {patient.symptoms?.slice(0, 2).map((s: string) => (
                            <span key={s} className="text-[9px] px-2 py-0.5 rounded-lg border-2 border-border text-foreground/30 font-black uppercase tracking-widest">{s}</span>
                          ))}
                          {patient.symptoms?.length > 2 && <span className="text-[9px] font-black text-foreground/15 uppercase">+{patient.symptoms.length - 2}</span>}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[9px] px-2.5 py-1 rounded-lg border-2 font-black uppercase tracking-widest shadow-sm" style={{ color: severityColors[patient.severity], borderColor: `${severityColors[patient.severity]}30`, backgroundColor: `${severityColors[patient.severity]}10` }}>
                          {patient.severity}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-2">
                           <Activity className="w-3.5 h-3.5 text-foreground/10" />
                           <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{patient.location}</span>
                         </div>
                      </td>
                      <td className="px-8 py-6 text-[10px] font-mono-data font-black text-foreground/10 uppercase tracking-tighter">{patient.diagnosis_date}</td>
                      <td className="px-8 py-6">
                        <span className="text-[9px] px-2.5 py-1 rounded-lg border-2 font-black uppercase tracking-widest shadow-sm" style={{ color: statusColors[patient.status] || '#4FC3F7', borderColor: `${statusColors[patient.status] || '#4FC3F7'}30`, backgroundColor: `${statusColors[patient.status] || '#4FC3F7'}10` }}>
                          {patient.status || 'active'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-6 border-t-2 border-border bg-foreground/[0.01] flex items-center justify-between">
            <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Synchronized Records: {filteredPatients.length} / {patients.length}</span>
            <div className="flex items-center gap-2">
               <ShieldCheck className="w-4 h-4 text-[#00E676]" />
               <span className="text-[9px] font-black text-[#00E676] uppercase tracking-widest">Medical Integrity Verified</span>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
}
