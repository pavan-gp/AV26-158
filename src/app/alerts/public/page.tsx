import Link from "next/link";
import { Activity, AlertTriangle, AlertCircle, CheckCircle, Clock, ChevronLeft, Bell } from "lucide-react";

const alerts = [
  { id: 1, region: "North Zone", city: "Metro City", level: "high", message: "Dengue outbreak confirmed — 45 cases in 7 days. Residents are advised to eliminate standing water, use mosquito repellent, and seek medical care if experiencing symptoms.", time: "2 hours ago", status: "active" },
  { id: 2, region: "Central Zone", city: "Metro City", level: "high", message: "Central District hospitals operating at 87% capacity. Dengue cases up 34% week-over-week. Additional resources being deployed.", time: "4 hours ago", status: "active" },
  { id: 3, region: "South Zone", city: "Metro City", level: "medium", message: "Elevated fever reports in South Zone. AI model predicts 54% outbreak probability. Enhanced surveillance underway.", time: "6 hours ago", status: "active" },
  { id: 4, region: "East Zone", city: "Riverside", level: "low", message: "Routine dengue advisory for East Zone residents. Standard preventive measures recommended.", time: "1 day ago", status: "active" },
  { id: 5, region: "West Zone", city: "Lakeside", level: "low", message: "No significant outbreak activity detected. Continue routine preventive measures.", time: "2 days ago", status: "active" },
  { id: 6, region: "North Zone", city: "Metro City", level: "medium", message: "Fogging operations completed in North Zone sectors 4-7. Residents should continue to maintain preventive measures.", time: "3 days ago", status: "resolved" },
];

const riskColors: Record<string, string> = { high: "#FF3B3B", medium: "#FFB800", low: "#00E676" };

export default function PublicAlertsPage() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/[0.06] px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center">
              <Activity className="w-4 h-4 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-white">Jagaruka <span className="text-[#00E676]">AI</span></span>
          </Link>
          <Link href="/" className="flex items-center gap-1 text-sm text-white/50 hover:text-white transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#FF3B3B]/15 border border-[#FF3B3B]/25 flex items-center justify-center">
            <Bell className="w-6 h-6 text-[#FF3B3B] animate-pulse-risk" />
          </div>
          <div>
            <h1 className="font-syne text-3xl font-bold text-white">Live Outbreak Alerts</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 bg-[#FF3B3B] rounded-full animate-pulse" />
              <span className="text-sm text-white/50 font-space">Updated in real-time — no login required</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Active Alerts", count: alerts.filter(a => a.status === "active").length, color: "#FF3B3B" },
            { label: "High Risk", count: alerts.filter(a => a.level === "high").length, color: "#FFB800" },
            { label: "Regions Monitored", count: 5, color: "#00E676" },
          ].map((stat, i) => (
            <div key={i} className="jagaruka-card p-4 text-center">
              <div className="font-syne text-2xl font-bold" style={{ color: stat.color }}>{stat.count}</div>
              <div className="text-xs text-white/50 font-space mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-5 rounded-2xl border transition-all" style={{ backgroundColor: `${riskColors[alert.level]}07`, borderColor: `${riskColors[alert.level]}25` }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${riskColors[alert.level]}15` }}>
                  {alert.level === "high" ? <AlertTriangle className="w-5 h-5" style={{ color: riskColors[alert.level] }} /> :
                   alert.level === "medium" ? <AlertCircle className="w-5 h-5" style={{ color: riskColors[alert.level] }} /> :
                   <CheckCircle className="w-5 h-5" style={{ color: riskColors[alert.level] }} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <span className="font-syne font-bold text-white">{alert.region}</span>
                    <span className="text-xs text-white/40 font-space">{alert.city}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-mono-data uppercase" style={{ color: riskColors[alert.level], backgroundColor: `${riskColors[alert.level]}15` }}>
                      {alert.level} risk
                    </span>
                    {alert.status === "resolved" && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/40 font-mono-data">resolved</span>
                    )}
                  </div>
                  <p className="text-sm text-white/70 font-space leading-relaxed">{alert.message}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-white/30 font-space">
                    <Clock className="w-3 h-3" />
                    {alert.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center">
          <p className="text-white/60 font-space text-sm mb-3">Want personalized alerts for your area?</p>
          <Link href="/auth/select-portal" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00E676] text-[#0A0F1E] rounded-xl font-semibold text-sm hover:bg-[#00c764] transition-all">
            Create Free Account
          </Link>
        </div>
      </div>
    </div>
  );
}
