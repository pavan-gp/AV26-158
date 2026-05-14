"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, Mic, Sparkles, User, ChevronRight } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  time: string;
}

const SUGGESTED = [
  "Dengue symptoms?",
  "Is my area safe?",
  "Prevention guide",
  "Nearest hospital",
  "What if I have fever?",
];

const BOT_RESPONSES: Record<string, string> = {
  default: "I'm Jagaruka AI, your health intelligence assistant. I'm here to help with dengue prevention, outbreak information, and health guidance. Based on current data, your area (North Zone) is at HIGH risk. How can I help you stay safe?",
  symptom: "Dengue symptoms typically appear 4-10 days after a mosquito bite and include:\n\n• High fever (104°F / 40°C)\n• Severe headache\n• Pain behind the eyes\n• Joint and muscle pain\n• Nausea / vomiting\n• Skin rash (appears 3-4 days after fever)\n• Mild bleeding (gums, nose)\n\n⚠️ Warning signs requiring immediate care: severe abdominal pain, persistent vomiting, bleeding, or difficulty breathing.",
  safe: "⚠️ **Current Area Status: HIGH RISK**\n\nYour location (North Zone, Metro City) currently shows:\n• Outbreak Probability: 78%\n• Active Cases: 45 (last 7 days)\n• Nearest High-Risk Zone: 0.8 km\n\nI recommend staying indoors at dawn/dusk, using repellent, and eliminating standing water. Check the Live Heatmap for real-time updates.",
  prevent: "Key dengue prevention measures:\n\n🏠 **At Home:**\n• Empty, clean, or cover water-storing containers weekly\n• Use mosquito nets and screens\n• Apply repellent with DEET\n\n👕 **Personal Protection:**\n• Wear long-sleeved clothing\n• Use fans — mosquitoes hate strong air movement\n• Stay in air-conditioned spaces when possible\n\n🌿 **Environment:**\n• Clear gutters and drains\n• Plant mosquito-repelling plants (lavender, citronella)",
  hospital: "The nearest hospitals to your location:\n\n🏥 **City General Hospital** — 1.2 km\n• Status: Normal capacity\n• Beds available: 87%\n• Dengue unit: Active\n\n🏥 **Metro Medical Center** — 2.4 km\n• Status: High load\n• Beds available: 23%\n\nFor the full map with real-time bed availability, visit the Nearby Hospitals section.",
  fever: "If you have a fever, here's what to do:\n\n✅ **Do:**\n• Take paracetamol (acetaminophen) — NOT aspirin or ibuprofen\n• Drink lots of fluids — water, juice, ORS\n• Rest completely\n• Monitor temperature every 4-6 hours\n\n🚨 **Go to hospital immediately if:**\n• Fever above 103°F / 39.4°C for more than 2 days\n• Severe abdominal pain\n• Bleeding from nose, gums, or skin\n• Rapid breathing or difficulty breathing\n\nUse the Symptom Checker for a full AI risk assessment.",
};

function getBotResponse(message: string): string {
  const msg = message.toLowerCase();
  if (msg.includes("symptom") || msg.includes("sign")) return BOT_RESPONSES.symptom;
  if (msg.includes("safe") || msg.includes("risk") || msg.includes("area") || msg.includes("zone")) return BOT_RESPONSES.safe;
  if (msg.includes("prevent") || msg.includes("protect") || msg.includes("avoid")) return BOT_RESPONSES.prevent;
  if (msg.includes("hospital") || msg.includes("clinic") || msg.includes("doctor") || msg.includes("nearest")) return BOT_RESPONSES.hospital;
  if (msg.includes("fever") || msg.includes("temperature") || msg.includes("sick") || msg.includes("ill")) return BOT_RESPONSES.fever;
  return `Thank you for your question about "${message}". Based on current outbreak data for North Zone:\n\nThe dengue risk remains HIGH (78%). I recommend using the Symptom Checker for personalized assessment, staying vigilant about prevention measures, and monitoring the Live Alerts for updates.\n\nIs there something specific about dengue prevention or symptoms I can help you with?`;
}

export default function ChatbotContent() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: "assistant", content: BOT_RESPONSES.default, time: "Just now" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: Message = { id: Date.now(), role: "user", content: messageText, time: "Just now" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    await new Promise(r => setTimeout(r, 1000 + Math.random() * 1000));
    
    const response = getBotResponse(messageText);
    const botMsg: Message = { id: Date.now() + 1, role: "assistant", content: response, time: "Just now" };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-4xl mx-auto animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6 p-6 jagaruka-card relative overflow-hidden group border-2">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#4FC3F7]/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
        
        <div className="w-14 h-14 rounded-2xl bg-[#4FC3F7]/10 border border-[#4FC3F7]/25 flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform relative z-10">
          <Bot className="w-7 h-7 text-[#4FC3F7]" />
        </div>
        <div className="flex-1 relative z-10">
          <h2 className="font-syne font-black text-xl text-foreground tracking-tight uppercase">Intelligence Assistant</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 bg-[#00E676] rounded-full animate-pulse shadow-[0_0_8px_#00E676]" />
               <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Real-time Node Linked</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-foreground/[0.03] border border-border relative z-10">
          <Sparkles className="w-3.5 h-3.5 text-[#4FC3F7]" />
          <span className="text-[10px] text-foreground/40 font-black uppercase tracking-widest">Gen-AI Active</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-4 mb-6 custom-scrollbar px-1">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 border-2 ${msg.role === "assistant" ? "bg-[#4FC3F7]/10 border-[#4FC3F7]/20" : "bg-foreground/[0.03] border-border shadow-inner"}`}>
              {msg.role === "assistant" ? <Bot className="w-5 h-5 text-[#4FC3F7]" /> : <User className="w-5 h-5 text-foreground/20" />}
            </div>
            <div className={`max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-2`}>
              <div className={`p-5 rounded-3xl text-sm font-space leading-relaxed whitespace-pre-line shadow-sm border-2 ${
                msg.role === "assistant"
                  ? "bg-background border-border text-foreground/70"
                  : "bg-foreground text-background border-foreground font-bold"
              }`}>
                {msg.content}
              </div>
              <span className="text-[10px] font-black text-foreground/20 uppercase tracking-widest px-2">{msg.time}</span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#4FC3F7]/10 border-2 border-[#4FC3F7]/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#4FC3F7]" />
            </div>
            <div className="p-5 rounded-3xl bg-background border-2 border-border shadow-sm">
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2.5 h-2.5 bg-[#4FC3F7]/30 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length < 5 && (
        <div className="mb-6 flex flex-wrap gap-2 px-2">
          {SUGGESTED.map((q, i) => (
            <button key={i} onClick={() => sendMessage(q)}
              className="text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl bg-foreground/[0.03] border-2 border-border text-foreground/40 hover:text-foreground hover:border-foreground/20 hover:bg-foreground/[0.05] transition-all flex items-center gap-2 group">
              {q}
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="relative group px-1">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4FC3F7]/20 to-[#00E676]/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
        <div className="relative flex gap-3 p-2 bg-background border-2 border-border rounded-[2rem] shadow-2xl group-focus-within:border-[#4FC3F7]/50 transition-all">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Interrogate the AI intelligence..."
            className="flex-1 px-6 py-4 bg-transparent text-foreground placeholder-foreground/20 focus:outline-none text-sm font-bold uppercase tracking-tight"
          />
          <button className="hidden sm:flex w-14 h-14 rounded-2xl bg-foreground/[0.03] border-2 border-border items-center justify-center text-foreground/20 hover:text-foreground transition-all hover:bg-foreground/[0.05]">
            <Mic className="w-5 h-5" />
          </button>
          <button onClick={() => sendMessage()} disabled={!input.trim() || loading}
            className="px-8 py-4 bg-foreground text-background rounded-2xl font-black text-xs uppercase tracking-[0.2em] disabled:opacity-20 hover:scale-[1.05] transition-all active:scale-[0.95] flex items-center gap-3 shadow-xl">
            <Send className="w-5 h-5" />
            <span className="hidden sm:inline">Dispatch</span>
          </button>
        </div>
      </div>
    </div>
  );
}
