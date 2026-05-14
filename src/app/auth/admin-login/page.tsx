"use client";

import Link from "next/link";
import { Activity, Shield, ArrowLeft, Lock, Eye } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col jagaruka-bg">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[#00E676] rounded-full blur-[120px]" />
      </div>

      <nav className="relative z-10 border-b border-border bg-background/50 backdrop-blur-xl px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E676] to-[#4FC3F7] flex items-center justify-center transition-transform group-hover:scale-110">
              <Activity className="w-4 h-4 text-[#0A0F1E]" />
            </div>
            <span className="font-syne font-bold text-foreground">Jagaruka <span className="text-[#00E676]">AI</span></span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/auth/select-portal" className="flex items-center gap-1.5 text-sm font-bold text-foreground/40 hover:text-foreground transition-all">
              <ArrowLeft className="w-4 h-4" />
              Portal Select
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl" style={{ backgroundColor: "#00E67610", border: "1px solid #00E67620" }}>
              <Shield className="w-10 h-10 text-[#00E676]" />
            </div>
            <h1 className="font-syne text-3xl font-extrabold text-foreground mb-3 tracking-tight">Admin Headquarters</h1>
            <p className="text-foreground/40 text-sm font-space max-w-xs mx-auto leading-relaxed uppercase tracking-tighter font-bold">Authorized officials only. All activities are audited and logged.</p>
          </div>

          <div className="jagaruka-card p-8">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FFB800]/5 border border-[#FFB800]/20 mb-8">
              <Eye className="w-5 h-5 text-[#FFB800] flex-shrink-0" />
              <p className="text-[10px] text-[#FFB800] font-bold uppercase tracking-widest leading-none">Security Protocol: Active Recording</p>
            </div>
            
            <form action="/admin/dashboard" method="get" className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-foreground/40 mb-2 uppercase tracking-[0.2em] font-space px-1">Official ID</label>
                <input type="text" placeholder="admin@health.gov" defaultValue="admin@health.gov"
                  className="w-full px-5 py-4 bg-foreground/[0.03] border border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#00E676]/50 transition-all font-medium text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-foreground/40 mb-2 uppercase tracking-[0.2em] font-space px-1">Master Key</label>
                <input type="password" placeholder="••••••••" defaultValue="demo"
                  className="w-full px-5 py-4 bg-foreground/[0.03] border border-border rounded-2xl text-foreground placeholder-foreground/20 focus:outline-none focus:border-[#00E676]/50 transition-all font-medium text-sm" />
              </div>
              <button type="submit" className="w-full py-4 rounded-2xl font-bold text-sm bg-[#00E676] text-[#0A0F1E] hover:scale-[1.02] hover:shadow-xl hover:shadow-[#00E676]/20 transition-all active:scale-[0.98]">
                Access Command Center
              </button>
            </form>
            
            <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-foreground/20 uppercase tracking-widest font-space justify-center">
              <Lock className="w-3 h-3" />
              AES-256 Encrypted Connection
            </div>
          </div>
          
          <p className="text-center mt-8 text-xs font-bold text-foreground/30 uppercase tracking-widest">
            Wrong Portal? <Link href="/auth/select-portal" className="text-[#00E676] hover:underline">Go Back</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
