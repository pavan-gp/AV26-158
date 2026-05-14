"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Activity, Bell, Bot, Brain, ChevronRight,
  Hospital, MapPin, Menu, Shield, Users, X,
  TrendingUp, ArrowRight
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const alerts = [
  "⚠️ HIGH ALERT: Dengue surge detected in North Zone — 45 cases in 7 days",
  "🟡 MEDIUM RISK: South Zone showing elevated fever reports",
  "✅ MONITORING: East Zone under active surveillance — 12 cases",
  "🚨 CRITICAL: Central District hospitals at 87% capacity",
  "📊 AI UPDATE: Weekly prediction model run complete — 3 regions flagged",
];

const stats = [
  { value: "24", label: "Cities Monitored", suffix: "+" },
  { value: "180", label: "Hospitals Connected", suffix: "+" },
  { value: "50K", label: "Predictions Made", suffix: "+" },
  { value: "2.4M", label: "Lives Protected", suffix: "+" },
];

const features = [
  {
    icon: Brain,
    title: "AI Outbreak Prediction",
    description: "ML models analyze weather, clinical data, and symptom reports to forecast outbreaks 7 days in advance with 85%+ accuracy.",
    color: "#4FC3F7",
  },
  {
    icon: MapPin,
    title: "Live Risk Heatmap",
    description: "Real-time geographic visualization of outbreak risk zones with drill-down capabilities and historical progression tracking.",
    color: "#FF3B3B",
  },
  {
    icon: Bell,
    title: "Early Warning System",
    description: "Automated alerts broadcast to hospitals, health officials, and public when AI predicts outbreak probability exceeds thresholds.",
    color: "#FFB800",
  },
  {
    icon: Activity,
    title: "Symptom Checker",
    description: "AI-powered symptom analysis provides instant risk assessment, disease probability scores, and personalized health guidance.",
    color: "#00E676",
  },
  {
    icon: Hospital,
    title: "Multi-Hospital Database",
    description: "Centralized patient database shared across all connected hospitals, powering city-wide disease intelligence in real time.",
    color: "#CE93D8",
  },
  {
    icon: Bot,
    title: "AI Health Chatbot",
    description: "Gemini-powered conversational AI with full context awareness of local risk levels, outbreak data, and prevention guidance.",
    color: "#4FC3F7",
  },
];

const howItWorks = [
  { icon: Activity, title: "Data Collection", desc: "Hospitals submit daily case data, users report symptoms, weather APIs feed real-time environmental data." },
  { icon: Brain, title: "AI Processing", desc: "ML model aggregates all inputs — clinical, environmental, demographic — for each region." },
  { icon: TrendingUp, title: "Prediction Generation", desc: "Outbreak probability scores generated for every zone with 7-day forecasts and confidence intervals." },
  { icon: Bell, title: "Alert Broadcasting", desc: "When risk exceeds threshold, alerts are auto-generated and broadcast to all stakeholders." },
  { icon: Shield, title: "Action & Prevention", desc: "Authorities mobilize resources. Citizens get personalized guidance. Outbreak is contained early." },
];

export default function JagarukaLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentAlert, setCurrentAlert] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlert((prev) => (prev + 1) % alerts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden jagaruka-bg">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center shadow-lg shadow-[#00E676]/20">
                <Activity className="w-5 h-5 text-[#0A0F1E]" />
              </div>
              <span className="font-syne font-bold text-xl tracking-tight">Jagaruka <span className="text-[#00E676]">AI</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/about" className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors font-space">About</Link>
              <Link href="/features" className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors font-space">Features</Link>
              <Link href="/alerts/public" className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors font-space">Live Alerts</Link>
              <Link href="/contact" className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors font-space">Contact</Link>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <Link href="/auth/select-portal" className="px-5 py-2.5 text-sm bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold hover:scale-[1.02] hover:shadow-lg hover:shadow-[#00E676]/20 transition-all active:scale-[0.98]">
                Enter Portal
              </Link>
            </div>

            <button className="md:hidden p-2 rounded-lg bg-foreground/5" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-300">
            <Link href="/about" className="text-foreground/70 font-medium px-4 py-2 hover:bg-foreground/5 rounded-lg">About</Link>
            <Link href="/features" className="text-foreground/70 font-medium px-4 py-2 hover:bg-foreground/5 rounded-lg">Features</Link>
            <Link href="/alerts/public" className="text-foreground/70 font-medium px-4 py-2 hover:bg-foreground/5 rounded-lg">Live Alerts</Link>
            <Link href="/contact" className="text-foreground/70 font-medium px-4 py-2 hover:bg-foreground/5 rounded-lg">Contact</Link>
            <div className="h-px bg-border my-2" />
            <Link href="/auth/select-portal" className="px-4 py-3 text-center bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold">Enter Portal</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
          backgroundImage: "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
        
        <div className="relative z-10 text-center max-w-5xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/[0.03] border border-border text-xs font-bold text-foreground/60 uppercase tracking-widest animate-in fade-in slide-in-from-top-4 duration-1000">
            <span className="w-2 h-2 bg-[#00E676] rounded-full animate-pulse-risk shadow-[0_0_8px_#00E676]" />
            Live Outbreak Intelligence
          </div>

          <h1 className="font-syne text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Predicting Outbreaks
            <br />
            <span className="bg-gradient-to-r from-[#00E676] via-[#4FC3F7] to-[#CE93D8] bg-clip-text text-transparent">
              Before They Spread
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/50 max-w-2xl mx-auto font-space leading-relaxed animate-in fade-in duration-1000 delay-300">
            Jagaruka AI combines machine learning, real-time environmental data, and city-wide medical intelligence
            to deliver early disease warnings — protecting millions through predictive analysis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in duration-1000 delay-500">
            <Link href="/user/dashboard" className="group px-8 py-4 rounded-2xl bg-foreground/5 border border-border hover:bg-foreground/10 hover:border-[#4FC3F7]/30 transition-all font-bold flex items-center gap-3 justify-center">
              <Users className="w-5 h-5 text-[#4FC3F7]" />
              User Portal
              <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/hospital/dashboard" className="group px-8 py-4 rounded-2xl bg-foreground/5 border border-border hover:bg-foreground/10 hover:border-[#FFB800]/30 transition-all font-bold flex items-center gap-3 justify-center">
              <Hospital className="w-5 h-5 text-[#FFB800]" />
              Hospital Portal
              <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/admin/dashboard" className="group px-8 py-4 rounded-2xl bg-[#00E676]/10 border border-[#00E676]/30 hover:bg-[#00E676]/20 transition-all font-bold text-[#00E676] flex items-center gap-3 justify-center shadow-lg shadow-[#00E676]/5">
              <Shield className="w-5 h-5" />
              Admin Portal
              <ChevronRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex items-center gap-3 justify-center pt-8">
            <span className="px-2 py-0.5 text-[10px] font-bold bg-[#FF3B3B] text-white rounded uppercase tracking-tighter">Live</span>
            <p className="text-xs text-foreground/40 font-medium font-space transition-all duration-500 h-4 flex items-center italic">{alerts[currentAlert]}</p>
          </div>
        </div>
      </section>

      {/* Alert Marquee */}
      <div className="bg-[#FF3B3B]/5 border-y border-[#FF3B3B]/10 py-4 overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...alerts, ...alerts, ...alerts].map((alert, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-10 text-xs font-bold text-foreground/40 font-space uppercase tracking-widest">
              {alert}
              <Activity className="w-3 h-3 text-[#FF3B3B]/30" />
            </span>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="font-syne text-5xl lg:text-6xl font-extrabold tracking-tighter">
                  {stat.value}<span className="text-[#00E676]">{stat.suffix}</span>
                </div>
                <div className="text-[10px] text-foreground/30 font-bold uppercase tracking-[0.3em] font-space">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-foreground/[0.02]" id="features">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4FC3F7]/10 border border-[#4FC3F7]/20 text-[#4FC3F7] text-[10px] font-bold uppercase tracking-widest">
              Intelligence Layers
            </div>
            <h2 className="font-syne text-4xl md:text-5xl font-extrabold tracking-tight">
              Six Modules, One Intelligence
            </h2>
            <p className="text-foreground/40 font-space leading-relaxed">
              Jagaruka AI is the world's most advanced public health platform, integrating climate data, clinical history, and predictive models.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="jagaruka-card p-8 group transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110 shadow-lg"
                    style={{ backgroundColor: `${feature.color}10`, border: `1px solid ${feature.color}20` }}>
                    <Icon className="w-7 h-7" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-syne font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-sm text-foreground/50 font-space leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00E676]/10 border border-[#00E676]/20 text-[#00E676] text-[10px] font-bold uppercase tracking-widest">
              Architecture
            </div>
            <h2 className="font-syne text-4xl md:text-5xl font-extrabold tracking-tight">Data to Lifeline</h2>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
              {howItWorks.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex flex-col items-center text-center group relative z-10">
                    <div className="w-24 h-24 rounded-[2rem] bg-background border-2 border-border flex items-center justify-center mb-6 group-hover:border-[#00E676] group-hover:shadow-[0_0_30px_#00E67620] transition-all duration-500">
                      <Icon className="w-10 h-10 text-foreground/30 group-hover:text-[#00E676] transition-colors" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-xs font-bold text-[#00E676] shadow-sm">
                        {i + 1}
                      </div>
                    </div>
                    <h3 className="font-syne font-bold mb-3">{step.title}</h3>
                    <p className="text-xs text-foreground/40 font-space leading-relaxed max-w-[200px]">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Portal Cards CTA */}
      <section className="py-32 bg-foreground/[0.02] border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-syne text-4xl md:text-5xl font-extrabold tracking-tight">Choose Your Access</h2>
            <p className="text-foreground/40 font-space">Specific dashboards designed for public, medical, and administrative needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Users, title: "Public User", desc: "Check personal risk, track symptoms, and access AI health chatbot for free.", color: "#4FC3F7", href: "/user/dashboard", badge: "Personal Access" },
              { icon: Hospital, title: "Hospital Staff", desc: "Submit medical data, manage patients, and view city-wide advisories.", color: "#FFB800", href: "/hospital/dashboard", badge: "Medical Facility" },
              { icon: Shield, title: "Administrator", desc: "Command center with heatmaps, prediction engine, and alert management.", color: "#00E676", href: "/admin/dashboard", badge: "System Control" },
            ].map((portal, i) => {
              const Icon = portal.icon;
              return (
                <Link key={i} href={portal.href} className="jagaruka-card p-10 hover:shadow-2xl hover:shadow-foreground/5 transition-all group flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner"
                    style={{ backgroundColor: `${portal.color}10`, border: `1px solid ${portal.color}20` }}>
                    <Icon className="w-8 h-8" style={{ color: portal.color }} />
                  </div>
                  <span className="text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest mb-4" style={{ color: portal.color, backgroundColor: `${portal.color}10`, border: `1px solid ${portal.color}20` }}>
                    {portal.badge}
                  </span>
                  <h3 className="font-syne font-extrabold text-2xl mb-4 tracking-tight">{portal.title}</h3>
                  <p className="text-sm text-foreground/50 font-space leading-relaxed mb-8 flex-1">{portal.desc}</p>
                  <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all" style={{ color: portal.color }}>
                    Launch Portal <ArrowRight className="w-5 h-5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center">
                  <Activity className="w-4 h-4 text-[#0A0F1E]" />
                </div>
                <span className="font-syne font-bold text-xl">Jagaruka <span className="text-[#00E676]">AI</span></span>
              </div>
              <p className="text-sm text-foreground/40 font-space leading-relaxed max-w-xs">Building the future of predictive public health through AI and real-time medical intelligence.</p>
            </div>
            <div>
              <h4 className="font-syne font-bold mb-6 text-sm uppercase tracking-widest text-foreground/40">Navigation</h4>
              <ul className="space-y-4">
                {[["About", "/about"], ["Features", "/features"], ["Live Alerts", "/alerts/public"], ["Contact", "/contact"]].map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-syne font-bold mb-6 text-sm uppercase tracking-widest text-foreground/40">Ecosystem</h4>
              <ul className="space-y-4">
                {[["User Dashboard", "/user/dashboard"], ["Medical Portal", "/hospital/dashboard"], ["System Admin", "/admin/dashboard"]].map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-sm font-medium text-foreground/60 hover:text-[#4FC3F7] transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-syne font-bold text-sm uppercase tracking-widest text-foreground/40">Emergency Hotline</h4>
              <div className="p-6 rounded-2xl bg-[#FF3B3B]/5 border border-[#FF3B3B]/10">
                <p className="text-[10px] font-bold text-[#FF3B3B] uppercase tracking-widest mb-1">24/7 Outbreak Response</p>
                <p className="text-2xl font-mono-data font-bold tracking-tighter">1-800-JAGARUKA</p>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-xs text-foreground/30 font-space">© 2025 Jagaruka AI Platform. All predictions are generated by experimental AI models.</p>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00E676]/10 text-[#00E676] text-[10px] font-bold">
                 <div className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-pulse" />
                 SERVER STATUS: NOMINAL
               </div>
               <div className="flex items-center gap-4 text-foreground/30">
                 <div className="w-px h-4 bg-border" />
                 <ThemeToggle />
               </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
