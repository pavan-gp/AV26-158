"use client";

import { useState } from "react";
import { CheckCircle, UserPlus, Loader2, ClipboardList, Thermometer, MapPin, Activity } from "lucide-react";
import { addPatientAction } from "@/app/actions";

const SYMPTOMS = ["Fever", "Severe Headache", "Pain Behind Eyes", "Joint Pain", "Muscle Pain", "Fatigue", "Nausea", "Vomiting", "Skin Rash", "Chills", "Bleeding Gums", "Low Platelet Count"];

export default function AddPatientContent() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = (s: string) => setSelectedSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      age: formData.get('age'),
      sex: formData.get('sex'),
      diseaseType: formData.get('diseaseType'),
      severity: formData.get('severity'),
      location: formData.get('location'),
      symptoms: selectedSymptoms,
      notes: formData.get('notes'),
    };
    const result = await addPatientAction(data);
    setLoading(false);
    if (result.success) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      e.currentTarget.reset();
      setSelectedSymptoms([]);
    }
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-700">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20">
           Medical Intake Portal
        </div>
        <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Register Pathogen Entry</h1>
        <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Submit clinical data to the centralized epidemiological matrix</p>
      </div>

      {submitted && (
        <div className="p-6 rounded-[2rem] bg-[#00E676]/5 border-2 border-[#00E676]/20 flex items-center gap-5 animate-in slide-in-from-top-4">
          <div className="w-12 h-12 rounded-2xl bg-[#00E676] flex items-center justify-center shadow-lg shadow-[#00E676]/20">
             <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-black text-[#00E676] uppercase tracking-widest">Record Synchronized</p>
            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Subject PT-{Math.floor(1000 + Math.random() * 9000)} linked to global surveillance</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#FFB800]">
             <div className="flex items-center gap-3">
               <div className="p-2 rounded-xl bg-[#FFB800]/10">
                 <ClipboardList className="w-6 h-6 text-[#FFB800]" />
               </div>
               <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Subject Profile</h2>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Biological Age</label>
                  <input type="number" name="age" min="0" max="120" placeholder="Years" required
                    className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#FFB800]/50 transition-all font-mono-data text-sm shadow-inner" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Biological Sex</label>
                  <select name="sex" className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground focus:outline-none focus:border-[#FFB800]/50 transition-all text-sm font-bold shadow-inner">
                    <option value="male" className="bg-background">MALE</option>
                    <option value="female" className="bg-background">FEMALE</option>
                    <option value="other" className="bg-background">NON-BINARY</option>
                  </select>
                </div>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Pathogen Classification</label>
                  <select name="diseaseType" className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground focus:outline-none focus:border-[#FFB800]/50 transition-all text-sm font-bold shadow-inner">
                    <option value="dengue" className="bg-background">DENGUE FEVER</option>
                    <option value="dengue_hemorrhagic" className="bg-background">DENGUE HEMORRHAGIC</option>
                    <option value="viral_fever" className="bg-background">VIRAL FEVER (NON-SPEC)</option>
                    <option value="suspected_dengue" className="bg-background">SUSPECTED VECTORS</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Clinical Severity</label>
                  <select name="severity" className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground focus:outline-none focus:border-[#FFB800]/50 transition-all text-sm font-bold shadow-inner">
                    <option value="mild" className="bg-background text-[#00E676]">NOMINAL (Mild)</option>
                    <option value="moderate" className="bg-background text-[#FFB800]">ELEVATED (Moderate)</option>
                    <option value="severe" className="bg-background text-[#FF3B3B]">CRITICAL (Severe)</option>
                  </select>
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Vector Location Node</label>
                <div className="relative">
                  <input type="text" name="location" placeholder="e.g. North Zone, Sector 12" required
                    className="w-full px-12 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#FFB800]/50 transition-all text-sm font-bold shadow-inner" />
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="jagaruka-card p-10 space-y-8">
             <div className="flex items-center gap-3">
               <div className="p-2 rounded-xl bg-[#4FC3F7]/10">
                 <Thermometer className="w-6 h-6 text-[#4FC3F7]" />
               </div>
               <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Symptomatic Matrix</h2>
             </div>

             <div className="grid grid-cols-2 gap-3">
                {SYMPTOMS.map((s) => (
                  <button key={s} type="button" onClick={() => toggle(s)}
                    className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 text-center leading-tight h-full flex items-center justify-center ${selectedSymptoms.includes(s) ? "bg-[#FFB800]/10 border-[#FFB800] text-[#FFB800] shadow-lg shadow-[#FFB800]/5" : "bg-foreground/[0.02] border-border text-foreground/20 hover:text-foreground hover:border-foreground/10"}`}>
                    {s}
                  </button>
                ))}
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Clinical Intelligence Notes</label>
                <textarea name="notes" rows={3} placeholder="Additional observational data..."
                  className="w-full px-5 py-4 bg-foreground/[0.03] border-2 border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#FFB800]/50 transition-all text-sm font-bold shadow-inner resize-none" />
             </div>

             <button type="submit" disabled={loading} className="w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] bg-foreground text-background hover:scale-[1.02] transition-all active:scale-[0.98] disabled:opacity-20 flex items-center justify-center gap-4 shadow-2xl">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Activity className="w-6 h-6" />}
                {loading ? "COMMITTING DATA..." : "COMMIT ENTRY"}
             </button>
          </div>

          <div className="p-8 rounded-[2rem] border-2 border-border/50 bg-foreground/[0.01] flex items-center gap-5">
             <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-foreground/10" />
             </div>
             <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest leading-relaxed">System-wide synchronization active. All entries are encrypted and transmitted via secure medical tunnels.</p>
          </div>
        </div>
      </form>
    </div>
  );
}
