import { AnimatePresence, motion } from "framer-motion";
import { Heart, MessageCircleHeart, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_SCENARIOS, getLiveChatSimulation } from "../data/magicSurprises";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

interface ChatLogItem {
  id: string;
  sender: "her" | "him";
  text: string;
}

/**
 * Interactive "Offline Chat With Me" simulator:
 * She picks a feeling or types her own message -> watches "Boyfriend is typing..." animate ->
 * receives 3 staggered multi-bubble replies in his affectionate voice rotating every 45 min + midnight.
 */
export function OfflineChatSimulator({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [messages, setMessages] = useState<ChatLogItem[]>(() => [
    {
      id: "welcome-0",
      sender: "him",
      text: isMidnight
        ? "🌙 12:00 Night · Hey My lovely Honeyy ❤️❤️ — even while I’m away, text me what your heart is holding tonight."
        : "Hey My Queen 👸❤️ — whenever you miss texting me or need someone right now, tap a feeling below or write to me.",
    },
  ]);
  const [customInput, setCustomInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const replyNonceRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendPrompt = (scenarioOrText: string, displayText: string) => {
    clearTimers();
    const msgId = Date.now();
    const nonce = replyNonceRef.current++;
    setMessages((prev) => [...prev, { id: `her-${msgId}`, sender: "her", text: displayText }]);
    setIsTyping(true);
    playSound("soft");

    const replies = getLiveChatSimulation(scenarioOrText, cycle, phase, nonce);
    replies.forEach((reply, idx) => {
      const t = window.setTimeout(() => {
        setMessages((prev) => [...prev, { id: `him-${msgId}-${reply.id}`, sender: "him", text: reply.text }]);
        playSound(idx === replies.length - 1 ? "reveal" : "soft");
        if (idx === replies.length - 1) {
          setIsTyping(false);
          pulseHaptic([55]);
        }
      }, reply.typingDelayMs);
      timersRef.current.push(t);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = customInput.trim();
    if (!cleaned) return;
    setCustomInput("");
    sendPrompt(cleaned, cleaned);
  };

  return (
    <section
      className="surface overflow-hidden p-5 sm:p-7"
      style={{
        background: isMidnight
          ? "radial-gradient(110% 80% at 50% 0%, rgba(185, 115, 255, 0.24), transparent 62%), rgba(24, 9, 36, 0.94)"
          : "radial-gradient(110% 80% at 50% 0%, rgba(255, 130, 175, 0.28), transparent 62%), rgba(44, 12, 34, 0.94)",
        borderColor: "rgba(255, 160, 200, 0.36)",
        color: "#fff4f8",
      }}
      aria-labelledby="offline-chat-title"
    >
      {/* Realistic Private Chat Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-3">
          <span
            className="relative flex h-11 w-11 items-center justify-center rounded-full shadow-md"
            style={{ background: "radial-gradient(circle at 35% 30%, #ffd4e3, #df3670)" }}
            aria-hidden="true"
          >
            <Heart size={20} fill="#ffffff" stroke="#ffffff" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#2c0c22] bg-emerald-400" />
          </span>
          <div>
            <h2 id="offline-chat-title" className="heading text-[1.4rem] leading-tight sm:text-2xl">
              Your Boy ❤️ (Inside My Heart)
            </h2>
            <p className="text-xs text-pink-200/80">
              {isTyping
                ? "typing lovingly to My Queen…"
                : isMidnight
                  ? "🌙 12:00 Night · always awake in spirit for you"
                  : "Fresh replies every 45 mins · never offline inside your heart"}
            </p>
          </div>
        </div>
        <span className="chip" style={{ background: "rgba(255, 130, 175, 0.18)", color: "#ffc4da" }}>
          <MessageCircleHeart size={13} aria-hidden="true" /> Live Comfort Chat
        </span>
      </div>

      {/* Chat Thread Window */}
      <div
        ref={scrollRef}
        className="max-h-80 space-y-3 overflow-y-auto rounded-2xl p-3 sm:p-4"
        style={{ background: "rgba(12, 4, 18, 0.45)", border: "1px solid rgba(255, 160, 200, 0.16)" }}
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28 }}
              className={`flex ${m.sender === "her" ? "justify-end" : "justify-start"}`}
            >
              <div
                className="max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm sm:text-[0.94rem]"
                style={
                  m.sender === "her"
                    ? {
                        background: "linear-gradient(135deg, #e0467d, #b82860)",
                        color: "#ffffff",
                        borderBottomRightRadius: 6,
                      }
                    : {
                        background: "rgba(255, 255, 255, 0.11)",
                        border: "1px solid rgba(255, 175, 205, 0.22)",
                        color: "#fff6f9",
                        borderBottomLeftRadius: 6,
                      }
                }
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Animated "Boyfriend is typing..." dots */}
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div
              className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs text-pink-200"
              style={{ background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 175, 205, 0.2)" }}
            >
              <Sparkles size={12} aria-hidden="true" />
              <span>Your Boy is typing</span>
              {[0, 0.18, 0.36].map((d, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.8, delay: d, repeat: Infinity }}
                  className="inline-block h-1.5 w-1.5 rounded-full bg-pink-300"
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick Feeling Tap Chips */}
      <div className="mt-4">
        <p className="mb-2 text-xs text-pink-200/80">Tap what’s hurting or sitting on your heart right now:</p>
        <div className="flex flex-wrap gap-2">
          {CHAT_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => sendPrompt(s.id, s.userLine)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5"
              style={{
                background: "rgba(255, 145, 190, 0.16)",
                border: "1px solid rgba(255, 175, 210, 0.32)",
                color: "#ffeef5",
              }}
            >
              <span aria-hidden="true">{s.emoji}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Message Input */}
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Ask me any question or write in your own words…"
          className="field flex-1 !border-pink-300/30 !bg-white/10 !text-white placeholder:text-pink-200/60"
          aria-label="Write a message or question to your boy"
        />
        <button
          type="submit"
          className="btn shrink-0 !min-h-[44px]"
          style={{ background: "#ff70a6", color: "#2d081c" }}
        >
          <Send size={15} aria-hidden="true" /> Send
        </button>
      </form>
    </section>
  );
}
