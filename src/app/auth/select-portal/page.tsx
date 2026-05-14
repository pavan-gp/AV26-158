"use client";

import Link from "next/link";
import { Activity, Users, Hospital, Shield, ChevronRight, ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SelectPortalPage() {
  const portals = [
    {
      icon: Users,
      title: "Public User",
      emoji: "👤",
      description: "Check personal disease risk, report symptoms, get alerts, and access the AI health chatbot.",
      features: ["Risk Assessment", "Symptom Checker", "Nearby Hospitals", "AI Health Chatbot"],
      color: "#4FC3F7",
      loginHref: "/sign-in",
      signupHref: "/sign-up",
      badge: "Free Access",
    },
    {
      icon: Hospital,
      title: "Medical Staff",
      emoji: "🏥",
      description: "Submit case data, manage patient database, view outbreak alerts, and generate reports.",
      features: ["Data Submission", "Patient Database", "Trend Analytics", "Report Generation"],
      color: "#FFB800",
      loginHref: "/auth/hospital-login",
      signupHref: null,
      badge: "Staff Only",
    },
    {
      icon: Shield,
      title: "Admin / HQ",
      emoji: "🏛️",
      description: "Command center with live heatmaps, AI engine, alerts, and city-wide oversight.",
      features: ["Live Heatmap", "AI Prediction Engine", "Alert Broadcasting", "Audit Trail"],
      color: "#00E676",
      loginHref: "/auth/admin-login",
      signupHref: null,
      badge: "Authorized",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col jagaruka-bg">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4FC3F7] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00E676] rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-border bg-background/50 backdrop-blur-xl px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center transition-transform group-hover:scale-110">
              <Activity className="w-4 h-4 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-foreground">Jagaruka <span className="text-[#00E676]">AI</span></span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-1.5 text-sm font-bold text-foreground/40 hover:text-foreground transition-all">
              <ArrowLeft className="w-4 h-4" />
              Home
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-20 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.03] border border-border text-foreground/40 text-[10px] font-bold uppercase tracking-[0.2em]">
            Identity Verification
          </div>
          <h1 className="font-syne text-4xl md:text-6xl font-extrabold tracking-tight">
            Choose Your Portal
          </h1>
          <p className="text-foreground/40 font-space max-w-lg mx-auto">
            Access specialized tools designed for your role in the public health ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
          {portals.map((portal, i) => {
            const Icon = portal.icon;
            return (
              <div key={i} className="jagaruka-card p-8 group transition-all duration-500 hover:-translate-y-2 flex flex-col">
                <div className="flex items-start justify-between mb-8">
                  <div className="text-5xl transition-transform group-hover:scale-110 duration-500">{portal.emoji}</div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest" style={{ color: portal.color, backgroundColor: `${portal.color}10`, border: `1px solid ${portal.color}20` }}>
                    {portal.badge}
                  </span>
                </div>
                
                <h2 className="font-syne text-2xl font-extrabold mb-3 tracking-tight">{portal.title}</h2>
                <p className="text-sm text-foreground/50 font-space leading-relaxed mb-8">{portal.description}</p>

                <div className="space-y-3 mb-10 flex-1">
                  {portal.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3 text-xs font-bold text-foreground/40 font-space">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: portal.color }} />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mt-auto">
                  <Link href={portal.loginHref} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02]"
                    style={{ backgroundColor: `${portal.color}15`, border: `1px solid ${portal.color}30`, color: portal.color }}>
                    Sign In
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {portal.signupHref && (
                    <Link href={portal.signupHref} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-xs text-foreground/40 hover:text-foreground border border-border hover:bg-foreground/[0.03] transition-all">
                      Create New Account
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-20 pt-8 border-t border-border/50 w-full text-center">
          <p className="text-[10px] font-bold text-foreground/20 font-space uppercase tracking-[0.3em]">
            © 2025 Jagaruka AI • Predictive Health Network
          </p>
        </div>
      </div>
    </div>
  );
}
