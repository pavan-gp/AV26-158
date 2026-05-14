"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  Activity, Brain, MapPin, Bell, Hospital, Bot, 
  ChevronRight, ArrowRight, Shield, Zap, Database, BarChart
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Outbreak Prediction",
    description: "Our core engine uses advanced neural networks to analyze environmental variables and clinical patterns, forecasting outbreaks with unprecedented accuracy.",
    details: ["Weather & climate integration", "Historical pattern matching", "7-day future forecasting", "Confidence interval reporting"],
    color: "#4FC3F7",
  },
  {
    icon: MapPin,
    title: "Live Risk Heatmap",
    description: "Visualize public health risks geographically in real-time. Navigate through different layers of data to see how diseases are moving.",
    details: ["Real-time case plotting", "Environmental risk layers", "Historical playback", "Drill-down to neighborhood level"],
    color: "#FF3B3B",
  },
  {
    icon: Bell,
    title: "Multi-Channel Alerts",
    description: "Automated warning system that broadcasts critical information to authorities and the public when risk thresholds are exceeded.",
    details: ["Emergency SMS broadcasting", "Push notifications", "Government portal integration", "Automated email summaries"],
    color: "#FFB800",
  },
  {
    icon: Bot,
    title: "AI Health Chatbot",
    description: "Gemini-powered health assistant available 24/7 to answer symptoms questions and provide localized health guidance.",
    details: ["Context-aware analysis", "Local risk level integration", "Symptom checker logic", "Multi-language support"],
    color: "#00E676",
  },
  {
    icon: Database,
    title: "Centralized Intelligence",
    description: "A shared database that connects all hospitals, enabling them to see the bigger picture and prepare collectively.",
    details: ["Cross-hospital data sharing", "Automated synchronization", "HIPAA compliant storage", "Anonymized record sharing"],
    color: "#CE93D8",
  },
  {
    icon: BarChart,
    title: "Predictive Analytics",
    description: "Deep analytics for health officials to understand resource needs and plan medical logistics before the surge arrives.",
    details: ["Bed capacity forecasting", "Medical supply tracking", "Symptom trend analysis", "Regional performance reports"],
    color: "#F48FB1",
  },
];

export default function FeaturesPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0A0F1E]/95 backdrop-blur-xl border-b border-white/[0.06]" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center">
                <Activity className="w-4 h-4 text-[#0A0F1E]" />
              </div>
              <span className="font-syne font-bold text-lg text-white">Jagaruka <span className="text-[#00E676]">AI</span></span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/about" className="text-sm text-white/60 hover:text-white transition-colors">About</Link>
              <Link href="/features" className="text-sm text-white transition-colors">Features</Link>
              <Link href="/alerts/public" className="text-sm text-white/60 hover:text-white transition-colors">Live Alerts</Link>
              <Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors">Contact</Link>
            </div>

            <Link href="/auth/select-portal" className="px-4 py-2 text-sm bg-[#00E676] text-[#0A0F1E] rounded-lg font-semibold hover:bg-[#00c764] transition-colors">
              Enter Portal
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden text-center">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-syne text-4xl md:text-6xl font-bold mb-6">
              Advanced <br />
              <span className="bg-gradient-to-r from-[#4FC3F7] to-[#00E676] bg-clip-text text-transparent">Capabilities</span>
            </h1>
            <p className="text-lg text-white/50 font-space mb-10">
              Jagaruka AI integrates six powerful modules to create the world's most resilient public health defense system.
            </p>
          </div>
        </div>
      </section>

      {/* Features Detail Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {features.map((feature, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0" 
                  style={{ backgroundColor: `${feature.color}15`, border: `1px solid ${feature.color}25` }}>
                  <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
                </div>
                <div>
                  <h3 className="font-syne text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-white/50 font-space mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {feature.details.map((detail, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-white/30 font-space">
                        <Zap className="w-3 h-3 text-[#00E676]" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/[0.04] bg-[#00E676]/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-[#0A0F1E] border border-[#00E676]/20 text-center">
            <h2 className="font-syne text-3xl font-bold mb-6">Ready to see it in action?</h2>
            <p className="text-white/50 font-space mb-10 max-w-xl mx-auto">
              Join the network of hospitals and health officials using Jagaruka AI to save lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/select-portal" className="px-8 py-4 bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all">
                Enter Admin Portal
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white/[0.05] border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12">
        <div className="container mx-auto px-4 text-center">
          <Link href="/" className="flex items-center gap-2 justify-center mb-6">
            <div className="w-6 h-6 rounded-lg bg-[#00E676] flex items-center justify-center">
              <Activity className="w-3 h-3 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-white">Jagaruka <span className="text-[#00E676]">AI</span></span>
          </Link>
          <p className="text-xs text-white/30 font-space mb-4">© 2025 Jagaruka AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
