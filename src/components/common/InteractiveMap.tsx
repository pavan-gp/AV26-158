"use client";

import { useState } from "react";
import { Search, MapPin, Navigation, Activity, Flame } from "lucide-react";
import { useEffect } from "react";

interface InteractiveMapProps {
  defaultLocation?: string;
  height?: string;
  onLocationChange?: (location: string) => void;
}

export default function InteractiveMap({ 
  defaultLocation = "Bangalore, India", 
  height = "400px",
  onLocationChange
}: InteractiveMapProps) {
  const [location, setLocation] = useState(defaultLocation);
  const [searchQuery, setSearchQuery] = useState("");
  const [hotspots, setHotspots] = useState<{ x: number, y: number, intensity: 'high' | 'medium' | 'low' }[]>([]);

  // Simulate heatmap hotspots based on location
  const generateHotspots = () => {
    const newHotspots = Array.from({ length: 6 }).map(() => ({
      x: 20 + Math.random() * 60, // Percentage based
      y: 20 + Math.random() * 60,
      intensity: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
    }));
    setHotspots(newHotspots as any);
  };

  useEffect(() => {
    generateHotspots();
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(searchQuery);
      onLocationChange?.(searchQuery);
    }
  };

  const handleReset = () => {
    const defaultLoc = "Bangalore, India";
    setLocation(defaultLoc);
    onLocationChange?.(defaultLoc);
  };

  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_YOUR_GOOGLE_MAPS_API_KEY&q=${encodeURIComponent(location)}`;
  
  // For demo purposes without API key, we use the standard search embed
  const demoMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <form onSubmit={handleSearch} className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-[#4FC3F7] transition-colors" />
          <input
            type="text"
            placeholder="Search location (e.g. Whitefield, Bangalore)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-foreground/[0.03] border-2 border-border rounded-2xl py-3.5 pl-12 pr-4 text-xs font-bold text-foreground focus:outline-none focus:border-[#4FC3F7]/50 transition-all"
          />
        </form>
        <button 
          onClick={handleReset}
          className="px-6 rounded-2xl bg-foreground/[0.03] border-2 border-border text-[10px] font-black uppercase tracking-widest text-foreground/40 hover:text-foreground hover:bg-foreground/[0.05] transition-all flex items-center gap-2"
        >
          <Navigation className="w-4 h-4" />
          Reset to Bangalore
        </button>
      </div>

      <div className="jagaruka-card overflow-hidden relative group border-2" style={{ height }}>
        <iframe
          width="100%"
          height="100%"
          id="gmap_canvas"
          src={demoMapUrl}
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          className="grayscale-[0.2] invert-[0.9] hue-rotate-[180deg] brightness-[0.8] contrast-[1.2] opacity-50"
        />
        
        {/* Heatmap Overlay Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {hotspots.map((spot, i) => (
            <div 
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 animate-pulse"
              style={{ 
                left: `${spot.x}%`, 
                top: `${spot.y}%`,
                width: spot.intensity === 'high' ? '200px' : spot.intensity === 'medium' ? '140px' : '80px',
                height: spot.intensity === 'high' ? '200px' : spot.intensity === 'medium' ? '140px' : '80px',
                background: `radial-gradient(circle, ${
                  spot.intensity === 'high' ? 'rgba(255, 59, 59, 0.4)' : 
                  spot.intensity === 'medium' ? 'rgba(255, 184, 0, 0.3)' : 
                  'rgba(0, 230, 118, 0.2)'
                } 0%, transparent 70%)`,
                filter: 'blur(20px)',
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}

          {/* Epicenter markers for all levels */}
          {hotspots.map((spot, i) => (
            <div 
              key={`marker-${i}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <div className={`w-2 h-2 rounded-full shadow-[0_0_15px] ${
                spot.intensity === 'high' ? 'bg-[#FF3B3B] shadow-[#FF3B3B]' : 
                spot.intensity === 'medium' ? 'bg-[#FFB800] shadow-[#FFB800]' : 
                'bg-[#00E676] shadow-[#00E676]'
              }`} />
              <div className={`px-2 py-0.5 text-white text-[6px] font-black uppercase rounded border border-white/20 ${
                spot.intensity === 'high' ? 'bg-[#FF3B3B]' : 
                spot.intensity === 'medium' ? 'bg-[#FFB800]' : 
                'bg-[#00E676]'
              }`}>
                {spot.intensity === 'high' ? 'Hotspot Alpha' : 
                 spot.intensity === 'medium' ? 'Cluster Bravo' : 
                 'Zone Gamma'}
              </div>
            </div>
          ))}
        </div>

        {/* Tactical Legend */}
        <div className="absolute top-4 right-4 p-4 bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl space-y-3">
           <div className="flex items-center gap-2">
             <Activity className="w-3 h-3 text-[#4FC3F7]" />
             <p className="text-[8px] font-black text-white uppercase tracking-widest">Outbreak Heatmap</p>
           </div>
           <div className="space-y-2">
             {[
               { label: "Critical Outbreak", color: "#FF3B3B" },
               { label: "High Risk Cluster", color: "#FFB800" },
               { label: "Monitoring Area", color: "#00E676" },
             ].map((item, i) => (
               <div key={i} className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                 <p className="text-[7px] font-bold text-white/60 uppercase tracking-tighter">{item.label}</p>
               </div>
             ))}
           </div>
        </div>
        
        <div className="absolute bottom-4 left-4 p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-3 pointer-events-none">
          <div className="w-8 h-8 rounded-xl bg-[#4FC3F7]/10 flex items-center justify-center">
             <MapPin className="w-4 h-4 text-[#4FC3F7]" />
          </div>
          <div>
            <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Active Focus</p>
            <p className="text-xs font-black text-white uppercase tracking-tight">{location}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
