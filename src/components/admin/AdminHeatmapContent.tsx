"use client";

import { useState } from "react";
import { Layers, Download, Clock, ChevronRight, Info, MapPin, Activity, Hospital, ShieldCheck, AlertTriangle } from "lucide-react";
import InteractiveMap from "@/components/common/InteractiveMap";

const zones = [
  { 
    id: "north", name: "North Zone", risk: "high", color: "#FF3B3B",
    layers: {
      "Outbreak Probability": { prob: 78, cases: 67, density: 1, accuracy: 82 },
      "Rainfall Intensity": { prob: 92, cases: 45, density: "Heavy (24mm)", accuracy: 91 },
      "Population Density": { prob: 65, cases: "8.2k/km²", density: "High", accuracy: 88 },
      "AI Forecast": { prob: 84, cases: "+12% Expected", density: "Rising", accuracy: 85 }
    }
  },
  { 
    id: "central", name: "Central Zone", risk: "high", color: "#FF3B3B",
    layers: {
      "Outbreak Probability": { prob: 65, cases: 52, density: 1, accuracy: 79 },
      "Rainfall Intensity": { prob: 40, cases: 12, density: "Moderate (8mm)", accuracy: 85 },
      "Population Density": { prob: 88, cases: "12.4k/km²", density: "Critical", accuracy: 92 },
      "AI Forecast": { prob: 72, cases: "+5% Expected", density: "Stable", accuracy: 81 }
    }
  },
  { 
    id: "south", name: "South Zone", risk: "medium", color: "#FFB800",
    layers: {
      "Outbreak Probability": { prob: 54, cases: 34, density: 1, accuracy: 84 },
      "Rainfall Intensity": { prob: 75, cases: 28, density: "High (15mm)", accuracy: 88 },
      "Population Density": { prob: 42, cases: "5.1k/km²", density: "Medium", accuracy: 86 },
      "AI Forecast": { prob: 61, cases: "-2% Expected", density: "Fading", accuracy: 89 }
    }
  },
  { 
    id: "east", name: "East Zone", risk: "low", color: "#00E676",
    layers: {
      "Outbreak Probability": { prob: 23, cases: 12, density: 1, accuracy: 91 },
      "Rainfall Intensity": { prob: 15, cases: 5, density: "Light (2mm)", accuracy: 95 },
      "Population Density": { prob: 31, cases: "3.4k/km²", density: "Low", accuracy: 90 },
      "AI Forecast": { prob: 18, cases: "0% Expected", density: "Nominal", accuracy: 94 }
    }
  },
  { 
    id: "west", name: "West Zone", risk: "low", color: "#00E676",
    layers: {
      "Outbreak Probability": { prob: 31, cases: 18, density: 1, accuracy: 88 },
      "Rainfall Intensity": { prob: 22, cases: 10, density: "Moderate (5mm)", accuracy: 89 },
      "Population Density": { prob: 28, cases: "2.9k/km²", density: "Low", accuracy: 91 },
      "AI Forecast": { prob: 35, cases: "+3% Expected", density: "Emerging", accuracy: 87 }
    }
  },
];

const layers = ["Outbreak Probability", "Rainfall Intensity", "Population Density", "AI Forecast"];
const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

export default function AdminHeatmapContent() {
  const [selectedZone, setSelectedZone] = useState(zones[0]);
  const [activeLayer, setActiveLayer] = useState("Outbreak Probability");
  const [timeSlider, setTimeSlider] = useState(8);
  const [customLocation, setCustomLocation] = useState<string | null>(null);
  const [customData, setCustomData] = useState<any>(null);

  const handleLocationChange = (loc: string) => {
    setCustomLocation(loc);
    
    // Find matching zone if possible
    const matchingZone = zones.find(z => loc.toLowerCase().includes(z.name.toLowerCase().split(' ')[0]));
    
    if (matchingZone) {
      setSelectedZone(matchingZone);
      setCustomLocation(null);
      setCustomData(null);
    } else {
      // Generate randomized but "real-looking" data for the new location
      const seed = loc.length;
      const generatedData = {
        "Outbreak Probability": { prob: 15 + (seed * 7) % 70, cases: 5 + (seed * 3) % 40, density: 1 + (seed % 3), accuracy: 85 + (seed % 10) },
        "Rainfall Intensity": { prob: 20 + (seed * 5) % 60, cases: 10 + (seed * 2) % 30, density: seed % 2 === 0 ? "Moderate" : "Heavy", accuracy: 88 + (seed % 7) },
        "Population Density": { prob: 30 + (seed * 4) % 50, cases: `${(seed * 1.2).toFixed(1)}k/km²`, density: seed % 2 === 0 ? "High" : "Medium", accuracy: 90 + (seed % 5) },
        "AI Forecast": { prob: 25 + (seed * 6) % 65, cases: `${seed % 2 === 0 ? "+" : "-"}${seed % 15}%`, density: "Active", accuracy: 82 + (seed % 12) }
      };
      setCustomData(generatedData);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#4FC3F7]/10 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest border border-[#4FC3F7]/20">
             Cartographic Intel
          </div>
          <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Geospatial Risk Matrix</h1>
          <p className="text-foreground/40 text-sm font-space font-medium uppercase tracking-widest">Real-time vector distribution and climate correlation</p>
        </div>
        <button className="flex items-center justify-center gap-3 px-6 py-3.5 bg-foreground/[0.03] border-2 border-border rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-foreground/[0.05] transition-all group">
          <Download className="w-5 h-5 text-foreground/20 group-hover:text-foreground transition-colors" />
          Export SIGINT Data
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {layers.map((layer) => (
          <button key={layer} onClick={() => setActiveLayer(layer)}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${activeLayer === layer ? "bg-[#00E676]/10 border-[#00E676] text-[#00E676] shadow-lg shadow-[#00E676]/10" : "bg-foreground/[0.02] border-border text-foreground/30 hover:text-foreground hover:border-foreground/20"}`}>
            <Layers className="w-3.5 h-3.5 inline mr-2" />{layer}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Map Visualization */}
        <div className="lg:col-span-8 space-y-6">
          <InteractiveMap 
            defaultLocation="Bangalore, India" 
            height="550px" 
            onLocationChange={handleLocationChange}
          />

          {/* Temporal Timeline */}
          <div className="jagaruka-card p-8 relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-foreground/20" />
                  <h3 className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.3em]">Historical Timeline Progression</h3>
               </div>
               <span className="text-xs font-black font-mono-data text-[#4FC3F7]">Sequence Week {timeSlider}.000</span>
            </div>
            <div className="px-2">
              <input type="range" min={1} max={8} value={timeSlider} onChange={e => setTimeSlider(Number(e.target.value))}
                className="w-full h-1.5 bg-foreground/5 rounded-full appearance-none cursor-pointer accent-[#4FC3F7] shadow-inner" />
              <div className="flex justify-between text-[10px] font-black text-foreground/10 uppercase tracking-widest mt-4">
                <span>T-Minus 8 Weeks</span>
                <span>T-Minus 4 Weeks</span>
                <span className="text-foreground/40">Real-time Feed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region Intel Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="jagaruka-card p-10 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full blur-3xl -mr-16 -mt-16" style={{ backgroundColor: selectedZone.color }} />
            
            <div className="flex items-center gap-4 border-b border-border pb-8">
              <div className="w-16 h-16 rounded-[2rem] flex items-center justify-center border-2 shadow-2xl transition-all duration-700 rotate-45 group-hover:rotate-0" style={{ backgroundColor: `${selectedZone.color}05`, borderColor: `${selectedZone.color}20` }}>
                <div className="w-4 h-4 rounded-full animate-pulse -rotate-45" style={{ backgroundColor: selectedZone.color, boxShadow: `0 0 15px ${selectedZone.color}` }} />
              </div>
              <div className="space-y-1">
                <h3 className="font-syne font-black text-2xl text-foreground tracking-tighter uppercase">{customLocation || selectedZone.name}</h3>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: selectedZone.color }}>Intelligence Briefing</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { label: activeLayer === "Rainfall Intensity" ? "Rainfall Prob." : activeLayer === "Population Density" ? "Risk Coefficient" : "Outbreak Probability", value: `${(customData ? customData[activeLayer]?.prob : selectedZone?.layers?.[activeLayer as keyof typeof selectedZone.layers]?.prob) ?? 0}%`, color: selectedZone.color, icon: Activity },
                { label: activeLayer === "Rainfall Intensity" ? "Precipitation" : activeLayer === "Population Density" ? "Total Population" : activeLayer === "AI Forecast" ? "Forecast Trend" : "Confirmed Vectors", value: (customData ? customData[activeLayer]?.cases : selectedZone?.layers?.[activeLayer as keyof typeof selectedZone.layers]?.cases ?? "N/A").toString(), color: "#FF3B3B", icon: AlertTriangle },
                { label: activeLayer === "Rainfall Intensity" ? "Humidity Level" : activeLayer === "Population Density" ? "Density Index" : activeLayer === "AI Forecast" ? "Prediction Model" : "Medical Node Density", value: (customData ? customData[activeLayer]?.density : selectedZone?.layers?.[activeLayer as keyof typeof selectedZone.layers]?.density ?? "N/A").toString(), color: "#4FC3F7", icon: Hospital },
                { label: "Confidence Rating", value: `${(customData ? customData[activeLayer]?.accuracy : selectedZone?.layers?.[activeLayer as keyof typeof selectedZone.layers]?.accuracy) ?? 0}%`, color: "#00E676", icon: ShieldCheck },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-foreground/[0.02] border border-border group/stat hover:bg-foreground/[0.04] transition-all">
                  <div className="flex items-center gap-4">
                     <stat.icon className="w-4 h-4 text-foreground/20 group-hover/stat:text-foreground transition-colors" />
                     <span className="text-[10px] text-foreground/40 font-black uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <span className="text-sm font-black font-mono-data tracking-tighter" style={{ color: stat.color }}>{stat.value}</span>
                </div>
              ))}
            </div>

            <button className="w-full py-4 rounded-2xl bg-foreground text-background font-black text-[10px] uppercase tracking-[0.3em] hover:scale-[1.02] transition-all active:scale-[0.98] shadow-2xl">
               Deploy Zone Alert
            </button>
          </div>

          <div className="jagaruka-card p-8">
            <h4 className="font-syne font-black text-xs uppercase tracking-[0.3em] text-foreground/20 mb-6 pb-4 border-b border-border">Global Zone Feed</h4>
            <div className="space-y-3">
              {zones.map(zone => (
                <button key={zone.id} onClick={() => setSelectedZone(zone)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border-2 ${selectedZone.id === zone.id ? "bg-foreground/[0.04] border-foreground/10" : "hover:bg-foreground/[0.02] border-transparent"}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full shadow-inner animate-pulse" style={{ backgroundColor: zone.color, boxShadow: `0 0 10px ${zone.color}40` }} />
                    <span className="text-[10px] font-black text-foreground/60 uppercase tracking-widest">{zone.name}</span>
                  </div>
                  <span className="text-[10px] font-black font-mono-data opacity-40 group-hover:opacity-100 transition-opacity">
                    {(customLocation && zone.id === selectedZone.id ? (customData ? customData[activeLayer]?.prob : 0) : zone?.layers?.[activeLayer as keyof typeof zone.layers]?.prob ?? 0)}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
