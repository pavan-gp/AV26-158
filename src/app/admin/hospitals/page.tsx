"use client";

import AdminLayout from "@/components/portal/AdminLayout";
import { Hospital, TrendingUp, TrendingDown, CheckCircle, AlertTriangle, Search, Plus, X, Loader2, ShieldCheck, Mail, Lock } from "lucide-react";
import { useState } from "react";
import { onboardHospitalAction } from "@/app/actions";
import { createClient } from "@/../supabase/client";
import { useEffect } from "react";
import Link from "next/link";



const statusColors: Record<string, string> = { normal: "#00E676", high_load: "#FFB800", emergency: "#FF3B3B" };
const statusLabels: Record<string, string> = { normal: "Normal", high_load: "High Load", emergency: "Emergency" };

export default function AdminHospitalsPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [hospitalList, setHospitalList] = useState<any[]>([]);
  const supabase = createClient();

  async function fetchHospitals() {
    // Joining with user_profiles to get the associated email from users table
    const { data } = await supabase
      .from('hospitals')
      .select('*, user_profiles(user_id)')
      .order('created_at', { ascending: false });

    if (data) {
       // Since Supabase JS might struggle with nested joins in some versions, 
       // let's fetch emails for these user_ids separately or use a flat join if possible.
       // Let's try the direct join first.
       const { data: complexData } = await supabase
         .from('hospitals')
         .select('*, user_profiles(users(email))')
         .order('created_at', { ascending: false });
       
       if (complexData) setHospitalList(complexData);
       else setHospitalList(data);
    }
  }

  useEffect(() => {
    fetchHospitals();
    const interval = setInterval(fetchHospitals, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleOnboard = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await onboardHospitalAction(formData);
    setLoading(false);
    if (result.success) {
      setSuccess(true);
      fetchHospitals();
      setTimeout(() => {
        setSuccess(false);
        setIsRegistering(false);
      }, 2000);
    } else {
      alert("Registration failed: " + result.error);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="font-syne text-2xl font-bold text-white">Hospital Network</h1>
            <p className="text-white/50 text-sm font-space mt-1">All connected hospitals — status, reporting, and case counts</p>
          </div>
          <button 
            onClick={() => setIsRegistering(true)}
            className="px-6 py-3 bg-[#4FC3F7] text-[#0A0F1E] rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-[1.05] transition-all flex items-center gap-2 shadow-lg shadow-[#4FC3F7]/20"
          >
            <Plus className="w-4 h-4" /> Onboard Hospital
          </button>
        </div>

        {isRegistering && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-lg jagaruka-card p-10 relative border-2 border-white/[0.05] shadow-2xl">
              <button onClick={() => setIsRegistering(false)} className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                <X className="w-4 h-4 text-white/40" />
              </button>
              
              <div className="space-y-8">
                <div className="space-y-2 text-center">
                  <div className="w-16 h-16 rounded-[2rem] bg-[#4FC3F7]/10 flex items-center justify-center mx-auto mb-4 border border-[#4FC3F7]/20">
                     <Hospital className="w-8 h-8 text-[#4FC3F7]" />
                  </div>
                  <h2 className="font-syne font-black text-2xl text-white tracking-tight uppercase">Medical Node Onboarding</h2>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Provision secure credentials for decentralized hospital access</p>
                </div>

                {success ? (
                  <div className="py-20 text-center space-y-4 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 rounded-full bg-[#00E676]/20 flex items-center justify-center mx-auto border-2 border-[#00E676]/30">
                       <ShieldCheck className="w-10 h-10 text-[#00E676]" />
                    </div>
                    <p className="text-sm font-black text-[#00E676] uppercase tracking-[0.2em]">Credential Payload Synchronized</p>
                  </div>
                ) : (
                  <form onSubmit={handleOnboard} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-white/20 uppercase tracking-widest px-1">Hospital Name</label>
                        <input name="name" required className="w-full px-5 py-4 bg-white/[0.03] border-2 border-white/[0.05] rounded-2xl text-white focus:outline-none focus:border-[#4FC3F7]/50 transition-all font-mono-data text-xs font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-white/20 uppercase tracking-widest px-1">Zone Assignment</label>
                        <select name="zone" className="w-full px-5 py-4 bg-[#0A0F1E] border-2 border-white/[0.05] rounded-2xl text-white focus:outline-none font-mono-data text-xs font-bold">
                          {["North", "South", "East", "West", "Central"].map(z => <option key={z} value={z}>{z}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-white/20 uppercase tracking-widest px-1">Secure Email Gateway</label>
                      <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input type="email" name="email" required className="w-full pl-14 pr-5 py-4 bg-white/[0.03] border-2 border-white/[0.05] rounded-2xl text-white focus:outline-none focus:border-[#4FC3F7]/50 transition-all font-mono-data text-xs font-bold" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-white/20 uppercase tracking-widest px-1">Access Protocol (Password)</label>
                      <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input type="text" name="password" required className="w-full pl-14 pr-5 py-4 bg-white/[0.03] border-2 border-white/[0.05] rounded-2xl text-white focus:outline-none focus:border-[#4FC3F7]/50 transition-all font-mono-data text-xs font-bold" />
                      </div>
                    </div>

                    <button disabled={loading} className="w-full py-5 rounded-2xl bg-white text-black font-black text-[10px] uppercase tracking-[0.4em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl flex items-center justify-center gap-3">
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "PROVISION ACCESS"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Hospitals", value: "5", color: "#4FC3F7" },
            { label: "Reporting Today", value: "5/5", color: "#00E676" },
            { label: "In Emergency", value: "2", color: "#FF3B3B" },
            { label: "Total Cases", value: "139", color: "#FFB800" },
          ].map((stat, i) => (
            <div key={i} className="jagaruka-card p-4 text-center">
              <div className="font-syne text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-xs text-white/50 font-space mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input type="text" placeholder="Search hospitals..."
            className="w-full max-w-sm pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/[0.1] rounded-xl text-white placeholder-white/30 focus:outline-none text-sm font-space" />
        </div>

        <div className="jagaruka-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Hospital", "Gateway Email", "Zone", "Capacity", "Status", "Active Cases", "Last Report", "Reporting"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-white/40 uppercase tracking-wider font-mono-data">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {hospitalList.map((hospital, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${statusColors[hospital.status || 'normal']}15` }}>
                          <Hospital className="w-4 h-4" style={{ color: statusColors[hospital.status || 'normal'] }} />
                        </div>
                        <div>
                          <Link href={`/admin/hospitals/${hospital.id}`} className="text-sm font-syne text-white hover:text-[#4FC3F7] transition-colors">{hospital.name}</Link>
                          <p className="text-xs text-white/40 font-space">{hospital.city || "Bangalore"}</p>
                        </div>
                      </div>
                    </td>
                     <td className="px-4 py-3">
                       <div className="flex items-center gap-2">
                         <Mail className="w-3 h-3 text-white/20" />
                         <span className="text-xs font-mono-data text-[#4FC3F7]">{hospital.city?.includes('@') ? hospital.city : (hospital.user_profiles?.[0]?.users?.email || "internal@node.loc")}</span>
                       </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-white/60 font-space">{hospital.zone}</td>
                    <td className="px-4 py-3 text-sm font-mono-data text-white">{hospital.beds || 0}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded font-mono-data" style={{ color: statusColors[hospital.status || 'normal'], backgroundColor: `${statusColors[hospital.status || 'normal']}15` }}>
                        {statusLabels[hospital.status || 'normal']}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-mono-data text-[#FF3B3B]">{hospital.cases || 0}</td>
                    <td className="px-4 py-3 text-xs text-white/40 font-space">Just now</td>
                    <td className="px-4 py-3">
                      <CheckCircle className="w-4 h-4 text-[#00E676]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
