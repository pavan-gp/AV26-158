"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Activity, ArrowLeft, Shield, Users, Globe, Award, TrendingUp } from "lucide-react";

export default function AboutPage() {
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
              <Link href="/about" className="text-sm text-white transition-colors">About</Link>
              <Link href="/features" className="text-sm text-white/60 hover:text-white transition-colors">Features</Link>
              <Link href="/alerts/public" className="text-sm text-white/60 hover:text-white transition-colors">Live Alerts</Link>
              <Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors">Contact</Link>
            </div>

            <Link href="/auth/select-portal" className="px-4 py-2 text-sm bg-[#00E676] text-[#0A0F1E] rounded-lg font-semibold hover:bg-[#00c764] transition-colors">
              Enter Portal
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-syne text-4xl md:text-6xl font-bold mb-6">
              Our Mission to <br />
              <span className="bg-gradient-to-r from-[#00E676] to-[#4FC3F7] bg-clip-text text-transparent">Protect Humanity</span>
            </h1>
            <p className="text-lg text-white/60 font-space leading-relaxed mb-8">
              Jagaruka AI was born from the vision that technology should not just treat diseases, but predict them. 
              We are building the world's most advanced disease intelligence network.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 border-t border-white/[0.04]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00E676]/10 border border-[#00E676]/20 text-[#00E676] text-xs font-semibold uppercase tracking-wider mb-6">
                Our Story
              </div>
              <h2 className="font-syne text-3xl md:text-4xl font-bold mb-6">The Jagaruka Vision</h2>
              <p className="text-white/50 font-space leading-relaxed mb-6">
                In Sanskrit, "Jagaruka" means "alert" or "watchful". This is exactly what our platform represents — a vigilant eye on public health trends that can detect outbreaks before they become crises.
              </p>
              <p className="text-white/50 font-space leading-relaxed mb-8">
                Founded by a team of epidemiologists, data scientists, and engineers, we recognized a critical gap in public health: data was siloed, and responses were reactive. Jagaruka AI bridges this gap by connecting hospitals in real-time and applying state-of-the-art machine learning to forecast disease spread.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-2xl font-bold text-[#00E676] mb-1">85%+</div>
                  <div className="text-xs text-white/40 font-space uppercase">Prediction Accuracy</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-2xl font-bold text-[#4FC3F7] mb-1">7 Days</div>
                  <div className="text-xs text-white/40 font-space uppercase">Early Warning Lead Time</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] flex items-center justify-center p-12">
                <div className="relative w-full h-full">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#00E676]/20 rounded-full blur-3xl animate-pulse" />
                  <Activity className="w-full h-full text-[#00E676]/20" strokeWidth={0.5} />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl bg-[#0D1B2A] border border-white/10 shadow-2xl max-w-[200px]">
                <Globe className="w-8 h-8 text-[#4FC3F7] mb-3" />
                <p className="text-sm font-semibold mb-1">Global Scale</p>
                <p className="text-xs text-white/40 font-space leading-tight">Ready to serve cities around the world.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-syne text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-white/50 font-space max-w-xl mx-auto">The principles that guide our development and deployment.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Privacy First", desc: "We use advanced anonymization techniques to ensure patient privacy is never compromised.", color: "#00E676" },
              { icon: Users, title: "Collective Intelligence", desc: "We believe shared data leads to shared safety. Every hospital contributes to the community's protection.", color: "#4FC3F7" },
              { icon: Award, title: "Scientific Rigor", desc: "Our models are validated against historical data and peer-reviewed epidemiological standards.", color: "#FFB800" },
            ].map((value, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] transition-all">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${value.color}15`, border: `1px solid ${value.color}25` }}>
                  <value.icon className="w-6 h-6" style={{ color: value.color }} />
                </div>
                <h3 className="font-syne font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-sm text-white/40 font-space leading-relaxed">{value.desc}</p>
              </div>
            ))}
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
          <div className="flex justify-center gap-6">
            <Link href="/about" className="text-xs text-white/40 hover:text-white">About</Link>
            <Link href="/features" className="text-xs text-white/40 hover:text-white">Features</Link>
            <Link href="/contact" className="text-xs text-white/40 hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
