"use client";

import UserLayout from "@/components/portal/UserLayout";
import { MapPin, Hospital, Phone, Navigation, ArrowRight, ShieldCheck } from "lucide-react";
import InteractiveMap from "@/components/common/InteractiveMap";

const hospitals = [
  { name: "City General Hospital", distance: "1.2 km", address: "123 Main St, North Zone", beds: 87, dengueCases: 12, status: "normal", phone: "+1 555-0101" },
  { name: "Metro Medical Center", distance: "2.4 km", address: "456 Health Ave, South Zone", beds: 23, dengueCases: 28, status: "high_load", phone: "+1 555-0102" },
  { name: "Riverside Community Hospital", distance: "3.1 km", address: "789 River Rd, East Zone", beds: 61, dengueCases: 5, status: "normal", phone: "+1 555-0103" },
  { name: "Central District Hospital", distance: "4.2 km", address: "101 Central Blvd, Central Zone", beds: 13, dengueCases: 45, status: "emergency", phone: "+1 555-0104" },
  { name: "Lakeside Health Institute", distance: "6.8 km", address: "202 Lake Dr, West Zone", beds: 72, dengueCases: 3, status: "normal", phone: "+1 555-0105" },
];

const statusColors: Record<string, string> = {
  normal: "#00E676",
  high_load: "#FFB800",
  emergency: "#FF3B3B",
};
const statusLabels: Record<string, string> = {
  normal: "Optimal",
  high_load: "Constrained",
  emergency: "Critical",
};

export default function NearbyHospitalsPage() {
  return (
    <UserLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             Facility Locator
          </div>
          <h1 className="font-syne text-4xl font-extrabold text-foreground tracking-tight">Emergency Assets</h1>
          <p className="text-foreground/40 text-sm font-space font-medium">Real-time telemetry on bed availability and pathogen load across the medical network.</p>
        </div>

        {/* Map Visualization */}
        <InteractiveMap defaultLocation="Bangalore, India" height="450px" />

        <div className="grid lg:grid-cols-2 gap-6">
          {hospitals.map((hospital, i) => (
            <div key={i} className="jagaruka-card p-6 group hover:shadow-xl hover:shadow-foreground/5 transition-all bg-background border-2 hover:border-foreground/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none group-hover:scale-150 transition-transform duration-1000 rounded-full blur-3xl" style={{ backgroundColor: statusColors[hospital.status] }} />
               
               <div className="flex justify-between gap-6 relative z-10">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm border" style={{ backgroundColor: `${statusColors[hospital.status]}10`, borderColor: `${statusColors[hospital.status]}20` }}>
                      <Hospital className="w-7 h-7" style={{ color: statusColors[hospital.status] }} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                         <p className="font-syne font-black text-lg text-foreground tracking-tight leading-tight group-hover:text-[#4FC3F7] transition-colors">{hospital.name}</p>
                      </div>
                      <p className="text-[10px] font-bold text-foreground/30 font-space uppercase tracking-widest flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        {hospital.address}
                      </p>
                      <div className="flex items-center gap-4 pt-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-foreground/40 uppercase tracking-tighter">
                          <Navigation className="w-3.5 h-3.5 text-[#4FC3F7]" />
                          {hospital.distance}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-foreground/40 uppercase tracking-tighter">
                          <Phone className="w-3.5 h-3.5 text-[#00E676]" />
                          {hospital.phone}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="font-mono-data text-3xl font-black tracking-tighter" style={{ color: statusColors[hospital.status] }}>{hospital.beds}%</div>
                    <p className="text-[8px] font-black text-foreground/20 uppercase tracking-[0.2em] leading-none">Resource Ready</p>
                    <div className="pt-2">
                       <span className="text-[9px] px-2 py-0.5 rounded-lg font-black uppercase tracking-widest border" style={{ color: statusColors[hospital.status], borderColor: `${statusColors[hospital.status]}40`, backgroundColor: `${statusColors[hospital.status]}10` }}>
                         {statusLabels[hospital.status]}
                       </span>
                    </div>
                  </div>
               </div>

               <div className="mt-8 flex gap-3 relative z-10">
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hospital.address)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-foreground/[0.03] border-2 border-border text-[10px] font-black uppercase tracking-widest text-foreground/40 hover:text-foreground hover:bg-foreground/[0.06] transition-all"
                  >
                    Engage Route
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a 
                    href={`tel:${hospital.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest border-2 transition-all hover:scale-[1.02] active:scale-[0.98]" 
                    style={{ backgroundColor: `${statusColors[hospital.status]}10`, color: statusColors[hospital.status], borderColor: `${statusColors[hospital.status]}30` }}
                  >
                    Contact Comm
                  </a>
               </div>

               <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
                    <span className="text-[9px] font-black text-foreground/20 uppercase tracking-widest">Medical Integrity Verified</span>
                  </div>
                  <span className="text-[10px] font-mono-data font-bold text-[#FF3B3B]">{hospital.dengueCases} confirmed clusters</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </UserLayout>
  );
}
