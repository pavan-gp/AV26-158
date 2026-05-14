import Link from 'next/link';
import { Twitter, Linkedin, Github, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border mt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center transition-transform group-hover:rotate-12">
                 <ShieldCheck className="w-6 h-6 text-background" />
              </div>
              <span className="text-2xl font-black font-syne tracking-tighter text-foreground uppercase">Jagaruka AI</span>
            </Link>
            <p className="text-foreground/40 text-sm font-space font-medium leading-relaxed max-w-xs mb-8 uppercase tracking-tight">
              Advanced epidemiological surveillance and vector-borne pathogen intelligence matrix.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-3 rounded-xl bg-foreground/[0.03] border border-border text-foreground/40 hover:text-foreground hover:bg-foreground/[0.08] transition-all">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Column */}
          <div className="space-y-6">
            <h3 className="font-black text-xs text-foreground/20 uppercase tracking-[0.3em]">Operational</h3>
            <ul className="space-y-4">
              <li><Link href="#features" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Features</Link></li>
              <li><Link href="#pricing" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Pricing</Link></li>
              <li><Link href="/auth/select-portal" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Portal Access</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Node API</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h3 className="font-black text-xs text-foreground/20 uppercase tracking-[0.3em]">Network</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">About Core</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Intelligence</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Careers</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Press Feed</Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="space-y-6">
            <h3 className="font-black text-xs text-foreground/20 uppercase tracking-[0.3em]">Security</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Privacy Protocol</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Terms of Use</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Encryption</Link></li>
              <li><Link href="#" className="text-sm font-bold text-foreground/40 hover:text-foreground transition-colors uppercase tracking-tight">Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t-2 border-border/50">
          <div className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.4em] mb-6 md:mb-0">
            © {currentYear} JAGARUKA NEURAL NETWORK. ALL RIGHTS RESERVED.
          </div>
          
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
                <span className="text-[10px] font-black text-[#00E676] uppercase tracking-widest">Global Status: Nominal</span>
             </div>
             <div className="h-4 w-px bg-border" />
             <span className="text-[10px] font-black text-foreground/10 uppercase tracking-widest">Version 1.0.42-STABLE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
