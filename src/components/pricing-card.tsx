"use client";

import { User } from "@supabase/supabase-js";
import { Button } from "./ui/button";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "./ui/card";
import { supabase } from "../../supabase/supabase";
import { Check, ShieldCheck, Zap } from "lucide-react";

export default function PricingCard({ item, user }: {
    item: any,
    user: User | null
}) {
    const handleCheckout = async (priceId: string) => {
        if (!user) {
            window.location.href = "/login?redirect=pricing";
            return;
        }

        try {
            const { data, error } = await supabase.functions.invoke('supabase-functions-create-checkout', {
                body: {
                    price_id: priceId,
                    user_id: user.id,
                    return_url: `${window.location.origin}/dashboard`,
                },
                headers: {
                    'X-Customer-Email': user.email || '',
                }
            });

            if (error) {
                throw error;
            }

            if (data?.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (error) {
            console.error('Error creating checkout session:', error);
        }
    };

    return (
        <Card className={`w-full max-w-[400px] relative overflow-hidden transition-all duration-500 group border-2 ${item.popular ? 'border-[#00E676] shadow-[0_0_50px_rgba(0,230,118,0.1)] scale-105 z-10' : 'border-border hover:border-foreground/10'}`}>
            {item.popular && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E676]/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            )}
            
            <CardHeader className="p-8 relative z-10">
                {item.popular && (
                    <div className="px-4 py-1.5 text-[10px] font-black text-[#00E676] bg-[#00E676]/10 border border-[#00E676]/20 rounded-lg w-fit mb-6 uppercase tracking-widest">
                        Intelligence Optimized
                    </div>
                )}
                <CardTitle className="text-3xl font-black font-syne tracking-tighter text-foreground uppercase group-hover:text-[#4FC3F7] transition-colors">{item.name}</CardTitle>
                <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-5xl font-black text-foreground tracking-tighter font-mono-data">${item?.amount / 100}</span>
                    <span className="text-foreground/30 font-black text-[10px] uppercase tracking-widest">/ {item?.interval}</span>
                </div>
                <CardDescription className="text-sm font-medium font-space text-foreground/40 mt-4 leading-relaxed uppercase tracking-tight">
                    {item.popular ? "Advanced neural processing for government-grade surveillance." : "Standard monitoring for localized health nodes."}
                </CardDescription>
            </CardHeader>
            
            <div className="px-8 pb-8 space-y-4 relative z-10">
               {[
                 "Real-time Pathogen Matrix",
                 "Neural Cluster Forecasting",
                 "Decentralized Data Sync",
                 item.popular ? "Priority Node Processing" : "Standard API Access",
                 item.popular ? "Ministerial Support" : "Community Documentation"
               ].map((feature, i) => (
                 <div key={i} className="flex items-center gap-3">
                    <div className={`p-1 rounded-md ${item.popular ? 'bg-[#00E676]/20' : 'bg-foreground/5'}`}>
                       <Check className={`w-3.5 h-3.5 ${item.popular ? 'text-[#00E676]' : 'text-foreground/40'}`} />
                    </div>
                    <span className="text-[11px] font-bold text-foreground/60 uppercase tracking-tight">{feature}</span>
                 </div>
               ))}
            </div>

            <CardFooter className="p-8 pt-0 relative z-10">
                <Button
                    onClick={async () => {
                        await handleCheckout(item.id)
                    }}
                    className={`w-full py-8 text-xs font-black uppercase tracking-[0.3em] rounded-2xl transition-all active:scale-[0.95] shadow-2xl ${item.popular ? 'bg-[#00E676] text-black hover:bg-[#00c764]' : 'bg-foreground text-background hover:scale-[1.02]'}`}
                >
                    Initialize License
                </Button>
            </CardFooter>
        </Card>
    )
}