"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  Activity, Mail, Phone, MapPin, Send, 
  MessageSquare, HelpCircle, PhoneCall
} from "lucide-react";

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("sent"), 1500);
  };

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
              <Link href="/features" className="text-sm text-white/60 hover:text-white transition-colors">Features</Link>
              <Link href="/alerts/public" className="text-sm text-white/60 hover:text-white transition-colors">Live Alerts</Link>
              <Link href="/contact" className="text-sm text-white transition-colors">Contact</Link>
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
          <h1 className="font-syne text-4xl md:text-6xl font-bold mb-6">
            Get in <span className="bg-gradient-to-r from-[#00E676] to-[#4FC3F7] bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-lg text-white/50 font-space max-w-xl mx-auto">
            Have questions about Jagaruka AI? Whether you're a hospital administrator or a health official, we're here to help.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="font-syne text-3xl font-bold mb-6">Contact Information</h2>
                <p className="text-white/50 font-space mb-8 leading-relaxed">
                  Our team is available for system integrations, technical support, and partnership inquiries.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00E676]/10 border border-[#00E676]/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#00E676]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/30 font-space uppercase tracking-wider mb-1">Email Us</p>
                      <p className="text-lg font-semibold">contact@jagaruka.ai</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#4FC3F7]/10 border border-[#4FC3F7]/20 flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5 text-[#4FC3F7]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/30 font-space uppercase tracking-wider mb-1">Call Us</p>
                      <p className="text-lg font-semibold">+1 (800) JAGARUKA</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#FFB800]" />
                    </div>
                    <div>
                      <p className="text-sm text-white/30 font-space uppercase tracking-wider mb-1">Headquarters</p>
                      <p className="text-lg font-semibold">123 Innovation Drive, Tech City</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#FF3B3B]/5 border border-[#FF3B3B]/20">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-[#FF3B3B]" />
                  <h3 className="font-syne font-bold text-[#FF3B3B]">Emergency Hotline</h3>
                </div>
                <p className="text-sm text-white/60 font-space mb-2">For immediate outbreak reporting or critical system failure:</p>
                <p className="text-2xl font-bold font-mono-data">1-800-OUTBREAK</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.08] relative">
              {formStatus === "sent" ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-[#00E676]/20 border border-[#00E676]/40 flex items-center justify-center mx-auto mb-6 glow-green">
                    <Send className="w-8 h-8 text-[#00E676]" />
                  </div>
                  <h3 className="font-syne text-2xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-white/50 font-space mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button onClick={() => setFormStatus("idle")} className="text-[#00E676] font-semibold hover:underline">Send another message</button>
                </div>
              ) : (
                <>
                  <h3 className="font-syne text-2xl font-bold mb-8 text-center">Send us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs text-white/40 font-space uppercase">Full Name</label>
                        <input type="text" required className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#00E676]/50 focus:outline-none transition-all" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-white/40 font-space uppercase">Email Address</label>
                        <input type="email" required className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#00E676]/50 focus:outline-none transition-all" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-white/40 font-space uppercase">Organization</label>
                      <input type="text" required className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#00E676]/50 focus:outline-none transition-all" placeholder="City General Hospital" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-white/40 font-space uppercase">Message</label>
                      <textarea required rows={5} className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#00E676]/50 focus:outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="submit" disabled={formStatus === "sending"} className="w-full py-4 bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2">
                      {formStatus === "sending" ? "Sending..." : "Send Message"}
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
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
