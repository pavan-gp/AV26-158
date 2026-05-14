"use client";

import HospitalLayout from "@/components/portal/HospitalLayout";
import { useState, useEffect } from "react";
import { 
  User, Hospital, Mail, Phone, MapPin, 
  Settings, Shield, Bell, Save, Camera, Loader2, Activity, ShieldCheck, Zap
} from "lucide-react";
import { createClient } from "@/../supabase/client";
import { updateUserProfileAction } from "@/app/actions";

export default function HospitalProfilePage() {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hospitalData, setHospitalData] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchHospital() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();
        
        setHospitalData({
          ...user,
          ...profile,
          name: profile?.full_name || 'City General Hospital'
        });
      }
      setLoading(false);
    }
    fetchHospital();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      address: formData.get('address'),
    };
    const { data: { session } } = await supabase.auth.getSession();
    const result = await updateUserProfileAction(data, session?.access_token);
    if (result.success) {
      setHospitalData({ ...hospitalData, ...data });
      setEditing(false);
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <HospitalLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#FFB800] opacity-50" />
          <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Accessing Facility Credentials...</p>
        </div>
      </HospitalLayout>
    );
  }

  return (
    <HospitalLayout>
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
        <form onSubmit={handleSave}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="flex items-center gap-8">
              <div className="relative group">
                <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-[#FFB800] to-[#FF3B3B] flex items-center justify-center border-4 border-background shadow-2xl overflow-hidden relative">
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                   <Hospital className="w-14 h-14 text-white relative z-10" />
                </div>
                <button type="button" className="absolute -bottom-2 -right-2 p-3 bg-foreground text-background rounded-2xl hover:scale-110 transition-all shadow-xl">
                  <Camera className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFB800]/10 text-[#FFB800] text-[10px] font-bold uppercase tracking-widest border border-[#FFB800]/20 mb-2">
                   Medical Node Principal
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold font-syne text-foreground tracking-tighter">{hospitalData?.name}</h1>
                <p className="text-foreground/30 text-[10px] font-black uppercase tracking-[0.3em]">Facility Core ID: {hospitalData?.id?.slice(0, 12)}</p>
              </div>
            </div>
            <div className="flex gap-4">
              {editing ? (
                <button 
                  type="submit"
                  disabled={saving}
                  className="px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 bg-[#00E676] text-black transition-all shadow-xl shadow-[#00E676]/20 active:scale-[0.95]"
                >
                  {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  {saving ? "SYNCING..." : "COMMIT CHANGES"}
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={() => setEditing(true)}
                  className="px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 bg-foreground text-background hover:scale-[1.05] transition-all shadow-xl active:scale-[0.95]"
                >
                  <Settings className="w-5 h-5" />
                  Configure Node
                </button>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#FFB800] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB800]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                
                <h3 className="font-black font-syne text-xl text-foreground tracking-tight uppercase flex items-center gap-3 relative z-10">
                   <div className="p-2 rounded-xl bg-[#FFB800]/10">
                      <Zap className="w-6 h-6 text-[#FFB800]" />
                   </div>
                   Node Identity Stream
                </h3>
                
                <div className="grid sm:grid-cols-2 gap-8 relative z-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Institutional Name</label>
                    <input name="name" type="text" defaultValue={hospitalData?.name} disabled={!editing} 
                      className="w-full bg-foreground/[0.03] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#FFB800]/50 transition-all shadow-inner disabled:opacity-50" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Classification</label>
                    <input type="text" defaultValue="Tertiary Care Command Center" disabled 
                      className="w-full bg-foreground/[0.01] border-2 border-border/50 rounded-2xl px-5 py-4 text-sm font-bold cursor-not-allowed opacity-30" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Operational Channel (Email)</label>
                    <input type="email" defaultValue={hospitalData?.email} disabled 
                      className="w-full bg-foreground/[0.01] border-2 border-border/50 rounded-2xl px-5 py-4 text-sm font-bold cursor-not-allowed opacity-30" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Emergency Signal (Phone)</label>
                    <input name="phone" type="text" defaultValue={hospitalData?.phone || "+91 (555) 000-0000"} disabled={!editing} 
                      className="w-full bg-foreground/[0.03] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#FFB800]/50 transition-all shadow-inner disabled:opacity-50" />
                  </div>
                  <div className="sm:col-span-2 space-y-3">
                    <label className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] font-space px-1">Geographic Coordinates (Address)</label>
                    <textarea name="address" defaultValue={hospitalData?.address || "Building 45, Healthcare District, Metro Alpha 7, Central Territory"} disabled={!editing} rows={3} 
                      className="w-full bg-foreground/[0.03] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#FFB800]/50 transition-all shadow-inner disabled:opacity-50 resize-none"></textarea>
                  </div>
                </div>
              </div>

              <div className="jagaruka-card p-10 space-y-8 border-t-[6px] border-t-[#00E676]">
                <h3 className="font-black font-syne text-xl text-foreground tracking-tight uppercase flex items-center gap-3">
                   <div className="p-2 rounded-xl bg-[#00E676]/10">
                      <Shield className="w-6 h-6 text-[#00E676]" />
                   </div>
                   Encryption & Logic
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Two-Factor Authentication", sub: "Secure your portal access with hardware-backed keys.", icon: Shield, color: "#00E676", active: true },
                    { label: "Neural Alert Stream", sub: "Direct push notifications for anomalous outbreak clusters.", icon: Bell, color: "#4FC3F7", active: true },
                  ].map((pref, i) => (
                    <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-foreground/[0.02] border-2 border-border group hover:border-foreground/10 transition-all">
                      <div className="flex gap-6">
                        <div className="p-3 rounded-xl bg-background border-2 border-border group-hover:scale-110 transition-transform">
                           <pref.icon className="w-6 h-6" style={{ color: pref.color }} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-black text-foreground uppercase tracking-tight">{pref.label}</p>
                          <p className="text-[10px] text-foreground/30 font-bold uppercase tracking-widest leading-relaxed max-w-[250px]">{pref.sub}</p>
                        </div>
                      </div>
                      <button type="button" className={`w-14 h-7 rounded-full transition-all relative shadow-inner ${pref.active ? "bg-[#00E676]" : "bg-foreground/10"}`}>
                        <div className={`absolute top-1 w-5 h-5 rounded-lg bg-white transition-all shadow-md ${pref.active ? "right-1" : "left-1"}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="jagaruka-card p-8 space-y-8">
                <h3 className="font-black text-xs uppercase tracking-[0.3em] text-foreground/20 pb-4 border-b border-border">Operational Metrics</h3>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Resource Load</span>
                      <span className="text-xl font-black font-mono-data text-[#FF3B3B]">87%</span>
                    </div>
                    <div className="w-full h-3 bg-foreground/5 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-gradient-to-r from-[#FFB800] to-[#FF3B3B] transition-all duration-1000" style={{ width: "87%" }} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Node Personnel</span>
                      <span className="text-xl font-black font-mono-data text-[#00E676]">92%</span>
                    </div>
                    <div className="w-full h-3 bg-foreground/5 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-gradient-to-r from-[#00E676] to-[#4FC3F7] transition-all duration-1000" style={{ width: "92%" }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="jagaruka-card p-8 bg-[#FFB800]/5 border-[#FFB800]/10 border-2 flex items-start gap-4">
                 <Activity className="w-6 h-6 text-[#FFB800] mt-1" />
                 <div>
                   <h4 className="text-[10px] font-black text-[#FFB800] uppercase tracking-[0.2em] mb-2">Protocol Notice</h4>
                   <p className="text-[11px] font-bold text-foreground/40 font-space uppercase leading-relaxed tracking-tighter">
                     Critical modifications to facility metadata (Node Name/Geo-Location) require direct authorization from the Central Ministry.
                   </p>
                 </div>
              </div>

              <div className="p-8 rounded-[2.5rem] bg-foreground/5 border-2 border-border flex flex-col items-center text-center gap-4">
                 <ShieldCheck className="w-10 h-10 text-foreground/10" />
                 <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em] leading-relaxed">System-wide medical node encryption is active. Your data is protected by quantum-safe protocols.</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </HospitalLayout>
  );
}
