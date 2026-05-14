"use client";

import UserLayout from "@/components/portal/UserLayout";
import { useState, useEffect, useRef } from "react";
import { 
  User as UserIcon, Mail, Phone, MapPin, 
  Settings, Shield, Bell, Save, Camera,
  Calendar, Heart, Activity, Loader2, CheckCircle2, AlertTriangle, ShieldCheck
} from "lucide-react";
import { createClient } from "@/../supabase/client";
import { updateUserProfileAction } from "@/app/actions";

export default function UserProfilePage() {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchUser() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('user_id', user.id)
            .single();
          
          const { data: userRecord } = await supabase
            .from('users')
            .select('name')
            .eq('id', user.id)
            .single();

          setUserData({
            id: user.id,
            email: user.email,
            name: userRecord?.name || user.user_metadata?.full_name || 'User',
            phone: profile?.phone || '',
            address: profile?.address || '',
            dob: profile?.dob || '',
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSaving(true);
    const formData = new FormData(formRef.current);
    const data = {
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
    };

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const result = await updateUserProfileAction(data, session?.access_token);
      if (result.success) {
        setUserData((prev: any) => ({ ...prev, ...data }));
        setEditing(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert(result.error || "Failed to update profile");
      }
    } catch (error) {
      alert("An error occurred while saving.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[#4FC3F7] opacity-20" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/20 animate-pulse">Syncing Profile Data</p>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-700">
        <form ref={formRef} onSubmit={handleSave} className="space-y-10">
          {/* Profile Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <div className="flex items-center gap-8">
              <div className="relative group">
                <div className="w-28 h-28 rounded-[2.5rem] bg-gradient-to-br from-[#4FC3F7] to-[#00E676] flex items-center justify-center border-4 border-background shadow-2xl overflow-hidden transform group-hover:scale-105 transition-all duration-500">
                  <UserIcon className="w-14 h-14 text-white" />
                </div>
                <button type="button" className="absolute -bottom-2 -right-2 p-2.5 bg-background border-2 border-border rounded-2xl hover:bg-foreground/[0.03] transition-all shadow-xl group/btn">
                  <Camera className="w-4 h-4 text-foreground/40 group-hover/btn:text-[#4FC3F7]" />
                </button>
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-black uppercase tracking-widest border border-[#4FC3F7]/20 mb-2">
                   Verified Citizen
                </div>
                <h1 className="text-4xl font-black font-syne text-foreground tracking-tighter">{userData?.name}</h1>
                <p className="text-foreground/40 text-[10px] font-bold font-space uppercase tracking-[0.2em] mt-1">
                  SECURE ID: <span className="font-mono-data text-[#4FC3F7]">{userData?.id?.slice(0, 16).toUpperCase()}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto">
              {success && (
                <div className="flex items-center gap-2 text-[#00E676] font-black text-[10px] uppercase tracking-widest animate-in zoom-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Records Updated</span>
                </div>
              )}
              {editing ? (
                <div className="flex gap-3 w-full sm:w-auto">
                  <button 
                    type="button"
                    onClick={() => setEditing(false)}
                    className="flex-1 sm:flex-none px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest bg-foreground/[0.03] border-2 border-border hover:bg-foreground/[0.05] transition-all"
                  >
                    Discard
                  </button>
                  <button 
                    type="submit"
                    disabled={saving}
                    className="flex-1 sm:flex-none px-10 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest bg-[#00E676] text-[#0A0F1E] hover:scale-[1.05] transition-all active:scale-[0.95] shadow-lg shadow-[#00E676]/20 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {saving ? "Processing..." : "Commit Changes"}
                  </button>
                </div>
              ) : (
                <button 
                  type="button"
                  onClick={() => setEditing(true)}
                  className="w-full lg:w-auto px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 bg-background border-2 border-border hover:border-[#4FC3F7]/30 transition-all group"
                >
                  <Settings className="w-4 h-4 text-foreground/40 group-hover:rotate-180 transition-transform duration-700" />
                  Configure Profile
                </button>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-8 space-y-8">
              <div className="jagaruka-card p-10 border-t-[6px] border-t-[#4FC3F7] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#4FC3F7]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                
                <h3 className="font-black font-syne text-xl mb-10 flex items-center gap-3 text-foreground tracking-tight uppercase">
                  <div className="p-2 rounded-xl bg-[#4FC3F7]/10">
                    <UserIcon className="w-5 h-5 text-[#4FC3F7]" />
                  </div>
                  Core Identity
                </h3>

                <div className="grid sm:grid-cols-2 gap-8 relative z-10">
                  <div className="space-y-3">
                    <label className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space px-1">Legal Full Name</label>
                    <input 
                      name="name" 
                      type="text" 
                      defaultValue={userData?.name} 
                      disabled={!editing} 
                      className="w-full bg-foreground/[0.02] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all disabled:opacity-40" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space px-1">Primary Email</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        defaultValue={userData?.email} 
                        disabled 
                        className="w-full bg-foreground/[0.01] border-2 border-border/50 rounded-2xl px-5 py-4 text-sm font-bold opacity-30 cursor-not-allowed pl-14" 
                      />
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space px-1">Secure Contact</label>
                    <div className="relative">
                      <input 
                        name="phone" 
                        type="text" 
                        defaultValue={userData?.phone} 
                        disabled={!editing} 
                        className="w-full bg-foreground/[0.02] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all pl-14" 
                      />
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space px-1">Date of Birth</label>
                    <div className="relative">
                      <input 
                        name="dob"
                        type="date" 
                        defaultValue={userData?.dob} 
                        disabled={!editing} 
                        className="w-full bg-foreground/[0.02] border-2 border-border rounded-2xl px-5 py-4 text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2 space-y-3">
                    <label className="text-[10px] text-foreground/20 font-black uppercase tracking-[0.2em] font-space px-1">Geographic Deployment Address</label>
                    <div className="relative">
                      <textarea 
                        name="address" 
                        defaultValue={userData?.address} 
                        disabled={!editing} 
                        rows={3} 
                        className="w-full bg-foreground/[0.02] border-2 border-border rounded-2xl px-14 py-4 text-sm font-bold focus:outline-none focus:border-[#4FC3F7]/50 resize-none transition-all"
                      ></textarea>
                      <MapPin className="absolute left-5 top-5 w-5 h-5 text-foreground/20" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Preferences Card */}
              <div className="jagaruka-card p-10 border-t-[6px] border-t-[#00E676] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E676]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                
                <h3 className="font-black font-syne text-xl mb-10 flex items-center gap-3 text-foreground tracking-tight uppercase">
                  <div className="p-2 rounded-xl bg-[#00E676]/10">
                    <Shield className="w-5 h-5 text-[#00E676]" />
                  </div>
                  Privacy & Network
                </h3>

                <div className="space-y-4 relative z-10">
                  {[
                    { icon: Shield, label: "Citizen Intel Participation", desc: "Contribute anonymized data to global AI models.", color: "#00E676" },
                    { icon: Bell, label: "Real-time Proximity Alerts", desc: "Receive immediate notifications for nearby risk clusters.", color: "#4FC3F7" },
                  ].map((pref, i) => (
                    <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-foreground/[0.02] border-2 border-border/50 hover:border-foreground/10 transition-all group">
                      <div className="flex gap-5">
                        <div className="p-4 rounded-2xl bg-background border shadow-sm group-hover:scale-110 transition-transform">
                          <pref.icon className="w-6 h-6" style={{ color: pref.color }} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-foreground tracking-tight uppercase">{pref.label}</p>
                          <p className="text-[10px] font-bold text-foreground/30 mt-1 uppercase tracking-tighter">{pref.desc}</p>
                        </div>
                      </div>
                      <div className="w-14 h-7 rounded-full relative cursor-pointer shadow-inner overflow-hidden" style={{ backgroundColor: pref.color }}>
                         <div className="absolute inset-0 bg-black/10" />
                         <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-lg" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Status */}
            <div className="lg:col-span-4 space-y-8">
              <div className="jagaruka-card p-10 bg-background border-2 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-foreground/[0.01]" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/20 mb-10 border-b border-border pb-4 font-space">Bio-Metadata</h3>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="p-4 rounded-2xl bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/10">
                      <Heart className="w-6 h-6 text-[#FF3B3B]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-foreground/20 font-black uppercase tracking-widest mb-1">Blood Type</p>
                      <p className="text-2xl font-black font-mono-data text-foreground tracking-tighter">O Rh+</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-5">
                    <div className="p-4 rounded-2xl bg-[#00E676]/5 border-2 border-[#00E676]/10">
                      <Activity className="w-6 h-6 text-[#00E676]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-foreground/20 font-black uppercase tracking-widest mb-1">Last Sync</p>
                      <p className="text-2xl font-black font-mono-data text-foreground tracking-tighter">12/05/25</p>
                    </div>
                  </div>

                  <div className="pt-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Health Integrity</span>
                      <span className="text-sm font-black text-[#00E676] font-mono-data">94%</span>
                    </div>
                    <div className="h-2 w-full bg-foreground/5 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-gradient-to-r from-[#00E676] to-[#4FC3F7] rounded-full w-[94%]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Advisory */}
              <div className="jagaruka-card p-8 bg-[#FFB800]/5 border-2 border-[#FFB800]/20 space-y-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-[#FFB800]" />
                  <p className="text-xs font-black text-[#FFB800] uppercase tracking-widest">Priority Advisory</p>
                </div>
                <p className="text-[11px] font-bold text-foreground/50 font-space leading-relaxed uppercase tracking-tighter">
                  Location data indicates proximity to a viral cluster in <span className="text-foreground">North Zone</span>. 
                  Synchronize your clinical markers every 12 hours for maximum prediction accuracy.
                </p>
              </div>

              {/* Encryption Badge */}
              <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-foreground/[0.03] border-2 border-border justify-center">
                <ShieldCheck className="w-5 h-5 text-[#4FC3F7]" />
                <span className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em] font-space text-center">AES-256 Cloud Encryption Enabled</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </UserLayout>
  );
}
