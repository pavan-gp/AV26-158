export type Message =
  | { success: string }
  | { error: string }
  | { message: string };

import { ShieldCheck, ShieldAlert, Info } from "lucide-react";

export function FormMessage({ message }: { message: Message }) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-md text-xs animate-in fade-in slide-in-from-top-2 duration-300">
      {"success" in message && (
        <div className="flex items-center gap-3 bg-[#00E676]/5 border-2 border-[#00E676]/20 text-[#00E676] px-5 py-4 rounded-2xl font-bold uppercase tracking-tight">
          <ShieldCheck className="w-4 h-4 flex-shrink-0" />
          {message.success}
        </div>
      )}
      {"error" in message && (
        <div className="flex items-center gap-3 bg-[#FF3B3B]/5 border-2 border-[#FF3B3B]/20 text-[#FF3B3B] px-5 py-4 rounded-2xl font-bold uppercase tracking-tight">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          {message.error}
        </div>
      )}
      {"message" in message && (
        <div className="flex items-center gap-3 bg-foreground/[0.03] border-2 border-border text-foreground/60 px-5 py-4 rounded-2xl font-bold uppercase tracking-tight">
          <Info className="w-4 h-4 flex-shrink-0" />
          {message.message}
        </div>
      )}
    </div>
  );
}
