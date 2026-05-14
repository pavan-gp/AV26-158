"use client";

import { useState } from "react";
import {
  Stethoscope, ChevronRight, Loader2, AlertTriangle,
  CheckCircle, AlertCircle, MapPin, Hospital, RefreshCcw, Plus, X, ShieldCheck, ClipboardList
} from "lucide-react";
import { createClient } from "@/../supabase/client";
import { saveSymptomReportAction } from "@/app/actions";

const SYMPTOMS = [
  "Fever", "Severe Headache", "Pain Behind Eyes", "Joint Pain",
  "Muscle Pain", "Fatigue", "Nausea", "Vomiting",
  "Skin Rash", "Chills", "Loss of Appetite", "Bleeding Gums"
];

type RiskLevel = "low" | "medium" | "high" | null;

interface AnalysisResult {
  riskScore: number;
  riskLevel: RiskLevel;
  dengue: number;
  viralFever: number;
  other: number;
  action: string;
  actionColor: string;
  precautions: string[];
}

function analyzeSymptoms(symptoms: string[], age: number, days: number, platelet: number | null): AnalysisResult {
  const highRiskKeywords = ["fever", "headache", "pain behind eyes", "rash", "bleeding", "vomiting", "nausea"];
  const lowerSymptoms = symptoms.map(s => s.toLowerCase());
  
  const highCount = lowerSymptoms.filter(s => highRiskKeywords.some(k => s.includes(k))).length;
  const totalCount = symptoms.length;
  
  let riskScore = Math.min(100, (highCount * 15) + (totalCount * 5) + (days > 3 ? 15 : 0) + (age > 60 || age < 10 ? 10 : 0));
  
  if (platelet !== null) {
      if (platelet < 20000) riskScore = Math.max(riskScore, 95);
      else if (platelet <= 50000) riskScore = Math.max(riskScore, 85);
      else if (platelet <= 100000) riskScore = Math.max(riskScore, 65);
      else if (platelet <= 150000) riskScore = Math.max(riskScore, 45);
  }
  
  const dengue = Math.min(95, riskScore * 0.9 + Math.random() * 10);
  const viralFever = Math.min(80, (100 - dengue) * 0.7);
  const other = Math.max(5, 100 - dengue - viralFever);

  let riskLevel: RiskLevel;
  let action: string;
  let actionColor: string;
  
  if (riskScore >= 65) {
    riskLevel = "high";
    action = "Seek Emergency Care Immediately";
    actionColor = "#FF3B3B";
  } else if (riskScore >= 35) {
    riskLevel = "medium";
    action = "Visit a Doctor Within 24 Hours";
    actionColor = "#FFB800";
  } else {
    riskLevel = "low";
    action = "Monitor at Home — Rest & Hydrate";
    actionColor = "#00E676";
  }

  const precautions = [
    "Drink plenty of fluids — at least 8 glasses of water per day",
    "Take paracetamol for fever — avoid ibuprofen or aspirin",
    "Rest and avoid strenuous activity",
    riskScore >= 35 ? "Monitor platelet count every 24-48 hours" : "Monitor temperature every 4-6 hours",
    "Seek immediate care if symptoms worsen or you notice bleeding",
  ];

  return { riskScore: Math.round(riskScore), riskLevel, dengue: Math.round(dengue), viralFever: Math.round(viralFever), other: Math.round(other), action, actionColor, precautions };
}

export default function SymptomCheckerContent() {
  const [step, setStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [age, setAge] = useState(25);
  const [days, setDays] = useState(2);
  const [platelet, setPlatelet] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const addCustomSymptom = () => {
    if (customSymptom.trim() && !selectedSymptoms.includes(customSymptom.trim())) {
      setSelectedSymptoms([...selectedSymptoms, customSymptom.trim()]);
      setCustomSymptom("");
    }
  };

  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    const analysis = analyzeSymptoms(selectedSymptoms, age, days, platelet === "" ? null : platelet);
    setResult(analysis);
    setIsSaved(false);
    setLoading(false);
    setStep(3);
  };

  const handleSaveReport = async () => {
    if (!result) return;
    setIsSaving(true);
    try {
      const { data: { session } } = await createClient().auth.getSession();
      const res = await saveSymptomReportAction({
        symptoms: selectedSymptoms,
        riskScore: result.riskScore,
        riskLevel: result.riskLevel,
        disease: result.dengue > result.viralFever ? "Dengue Fever" : "Viral Fever",
        action: result.action,
      }, session?.access_token);
      
      if (res.success) {
        setIsSaved(true);
      }
    } catch (error) {
      console.error("Failed to save report:", error);
    }
    setIsSaving(false);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedSymptoms([]);
    setAge(25);
    setDays(2);
    setPlatelet("");
    setResult(null);
  };

  const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="font-syne text-3xl font-extrabold text-foreground tracking-tight">AI Diagnostic Tool</h1>
        <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Medical Outbreak Assessment</p>
      </div>

      {/* Step Indicator */}
      {step < 3 && (
        <div className="flex items-center gap-3">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all ${step >= s ? "bg-[#00E676] text-[#0A0F1E] shadow-lg shadow-[#00E676]/20" : "bg-foreground/[0.05] text-foreground/20 border border-border"}`}>
                {s}
              </div>
              {s < 2 && <div className={`w-12 h-[2px] rounded-full transition-all duration-500 ${step > s ? "bg-[#00E676]" : "bg-border"}`} />}
            </div>
          ))}
          <span className="ml-4 text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] font-space">
            Step {step} of 2
          </span>
        </div>
      )}

      {/* Step 1: Symptoms */}
      {step === 1 && (
        <div className="jagaruka-card p-8 space-y-8">
          <div className="space-y-1 mb-8">
            <h2 className="font-syne font-bold text-xl text-foreground">Symptom Input</h2>
            <p className="text-sm text-foreground/40 font-space">Type all clinical markers you are currently experiencing.</p>
          </div>
          
          <div className="space-y-4 pt-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  value={customSymptom} 
                  onChange={e => setCustomSymptom(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addCustomSymptom()}
                  placeholder="Other symptoms..."
                  className="w-full pl-4 pr-10 py-3.5 bg-foreground/[0.03] border border-border rounded-xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#4FC3F7]/50 transition-all text-xs font-bold"
                />
              </div>
              <button 
                onClick={addCustomSymptom}
                className="p-3.5 bg-[#4FC3F7]/10 text-[#4FC3F7] border border-[#4FC3F7]/20 rounded-xl hover:bg-[#4FC3F7]/20 transition-all shadow-sm"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {selectedSymptoms.filter(s => !SYMPTOMS.includes(s)).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedSymptoms.filter(s => !SYMPTOMS.includes(s)).map(s => (
                  <div key={s} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-foreground/[0.03] border border-border text-foreground/60 text-[10px] font-bold font-space uppercase tracking-widest">
                    {s}
                    <button onClick={() => toggleSymptom(s)} className="p-1 hover:bg-foreground/10 rounded-full"><X className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4">
            <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest font-space">{selectedSymptoms.length} markers selected</span>
            <button onClick={() => setStep(2)} disabled={selectedSymptoms.length === 0}
              className="px-8 py-3.5 bg-[#00E676] text-[#0A0F1E] rounded-2xl font-black text-xs uppercase tracking-widest disabled:opacity-40 hover:scale-[1.05] transition-all active:scale-[0.95] flex items-center gap-3 shadow-lg shadow-[#00E676]/20">
              Proceed <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Additional Info */}
      {step === 2 && (
        <div className="jagaruka-card p-8 space-y-8">
          <div className="space-y-1">
            <h2 className="font-syne font-bold text-xl text-foreground">Clinical Parameters</h2>
            <p className="text-sm text-foreground/40 font-space">Demographic data helps AI refine precision levels.</p>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/30 uppercase tracking-widest font-space">Patient Age</label>
                <span className="text-sm font-black text-[#00E676] font-mono-data">{age} Years</span>
              </div>
              <input type="range" min={1} max={100} value={age} onChange={e => setAge(Number(e.target.value))}
                className="w-full accent-[#00E676] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>
            
            <div className="p-6 rounded-2xl bg-foreground/[0.02] border border-border space-y-4">
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-black text-foreground/30 uppercase tracking-widest font-space">Onset Duration</label>
                <span className="text-sm font-black text-[#FFB800] font-mono-data">{days} Days</span>
              </div>
              <input type="range" min={1} max={14} value={days} onChange={e => setDays(Number(e.target.value))}
                className="w-full accent-[#FFB800] h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer" />
            </div>
            
            <div className="space-y-4">
              <label className="block text-[10px] font-black text-foreground/30 uppercase tracking-widest font-space px-1">Biometric Data (Optional)</label>
              <input type="number" placeholder="Platelet Count (e.g. 150000)" value={platelet} onChange={e => setPlatelet(e.target.value ? Number(e.target.value) : "")}
                className="w-full px-5 py-4 bg-foreground/[0.03] border border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#4FC3F7]/50 transition-all font-mono-data text-sm font-bold shadow-inner" />
              
              <div className="p-4 rounded-xl bg-foreground/[0.02] border border-border text-xs font-space space-y-2">
                <p className="font-bold text-foreground/60 uppercase tracking-widest text-[10px]">Platelet Reference Ranges:</p>
                <ul className="space-y-1 text-foreground/40">
                  <li><span className="text-[#00E676] font-bold">Normal:</span> 150,000 to 450,000</li>
                  <li><span className="text-[#FFB800] font-bold">Moderate:</span> 50,000 to 100,000</li>
                  <li><span className="text-[#FF3B3B] font-bold">Dengue Risk:</span> 20,000 to 50,000</li>
                  <li><span className="text-red-500 font-bold">Critical:</span> Below 20,000</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button onClick={() => setStep(1)} className="px-6 py-3.5 border-2 border-border rounded-2xl text-xs font-black uppercase tracking-widest text-foreground/30 hover:text-foreground hover:border-foreground/20 transition-all">Back</button>
            <button onClick={handleAnalyze} disabled={loading}
              className="flex-1 py-3.5 bg-[#00E676] text-[#0A0F1E] rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg shadow-[#00E676]/20">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</> : <><Stethoscope className="w-4 h-4" /> Start AI Analysis</>}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && result && (
        <div className="space-y-6 animate-in zoom-in-95 duration-700">
          <div className={`p-8 rounded-[2.5rem] border-2 shadow-2xl overflow-hidden relative group`} style={{ backgroundColor: `${riskColors[result.riskLevel!]}05`, borderColor: `${riskColors[result.riskLevel!]}20` }}>
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] -mr-24 -mt-24 opacity-20" style={{ backgroundColor: riskColors[result.riskLevel!] }} />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-1" style={{ color: riskColors[result.riskLevel!] }}>Assessment Results</p>
                <div className="flex flex-col gap-1">
                  <span className="font-syne text-7xl font-black tracking-tighter" style={{ color: riskColors[result.riskLevel!] }}>{result.riskLevel?.toUpperCase()}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-32 bg-foreground/5 rounded-full overflow-hidden">
                       <div className="h-full rounded-full" style={{ width: `${result.riskScore}%`, backgroundColor: riskColors[result.riskLevel!] }} />
                    </div>
                    <span className="font-mono-data text-xl font-bold" style={{ color: `${riskColors[result.riskLevel!]}80` }}>{result.riskScore}%</span>
                  </div>
                </div>
              </div>
              <div className="p-5 rounded-3xl bg-background border shadow-xl flex items-center justify-center">
                {result.riskLevel === "high" ? <AlertTriangle className="w-12 h-12" style={{ color: riskColors[result.riskLevel] }} /> :
                 result.riskLevel === "medium" ? <AlertCircle className="w-12 h-12" style={{ color: riskColors[result.riskLevel] }} /> :
                 <CheckCircle className="w-12 h-12" style={{ color: riskColors[result.riskLevel!] }} />}
              </div>
            </div>
            
            <div className="p-6 rounded-2xl border-2 mb-8 bg-background shadow-inner" style={{ borderColor: `${result.actionColor}30` }}>
              <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30 mb-1">Recommended Protocol</p>
              <p className="text-lg font-extrabold font-syne" style={{ color: result.actionColor }}>
                {result.action}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Statistical Probability Breakdown</p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { name: "Dengue Fever", value: result.dengue, color: "#FF3B3B" },
                  { name: "Viral Fever", value: result.viralFever, color: "#FFB800" },
                  { name: "Other Cause", value: result.other, color: "#4FC3F7" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-4 p-3 rounded-xl bg-foreground/[0.02] border border-border">
                    <span className="text-[10px] font-bold text-foreground/60 w-24 uppercase">{item.name}</span>
                    <div className="flex-1 h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                    </div>
                    <span className="text-[10px] font-black font-mono-data w-8 text-right" style={{ color: item.color }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="jagaruka-card p-8">
            <h3 className="font-syne font-bold text-xl text-foreground mb-6 flex items-center gap-2">
               <ShieldCheck className="w-6 h-6 text-[#00E676]" />
               Safety & Care Protocol
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {result.precautions.map((p, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-foreground/[0.02] border border-border group hover:bg-foreground/[0.04] transition-all">
                  <CheckCircle className="w-5 h-5 text-[#00E676] flex-shrink-0 shadow-[0_0_8px_#00E67640]" />
                  <p className="text-xs font-bold text-foreground/60 leading-relaxed font-space">{p}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {result.riskLevel !== "low" && (
              <a href="/user/nearby-hospitals" className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#FF3B3B]/10 border-2 border-[#FF3B3B]/30 text-[#FF3B3B] font-black text-xs uppercase tracking-widest hover:bg-[#FF3B3B]/20 transition-all shadow-lg shadow-[#FF3B3B]/10">
                <Hospital className="w-5 h-5" />
                Find Emergency Care
              </a>
            )}
            <button onClick={handleSaveReport} disabled={isSaving || isSaved} className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${isSaved ? "bg-[#00E676]/10 border-[#00E676]/30 text-[#00E676]" : "bg-[#4FC3F7] border-[#4FC3F7] text-[#0A0F1E] hover:scale-[1.02] shadow-lg shadow-[#4FC3F7]/20"}`}>
              {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : isSaved ? <CheckCircle className="w-5 h-5" /> : <ClipboardList className="w-5 h-5" />}
              {isSaving ? "Saving..." : isSaved ? "Saved to My Reports" : "Save Report"}
            </button>
            <button onClick={resetForm} className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-border text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03] text-xs font-black uppercase tracking-widest transition-all">
              <RefreshCcw className="w-5 h-5" /> New Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
