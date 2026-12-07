import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getFutureScratchCards, type FutureScratchCard } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

function ScratchCardItem({ card, isMidnight, resetKey }: { card: FutureScratchCard; isMidnight: boolean; resetKey: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    setRevealed(false);
    strokesRef.current = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (isMidnight) {
      grad.addColorStop(0, "#7f3668");
      grad.addColorStop(0.5, "#c96d9e");
      grad.addColorStop(1, "#5c244f");
    } else {
      grad.addColorStop(0, "#f2b880");
      grad.addColorStop(0.5, "#ffe4b8");
      grad.addColorStop(1, "#e28fb1");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = isMidnight ? "rgba(255,240,248,0.9)" : "rgba(75,25,45,0.86)";
    ctx.font = "600 15px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`✨ Scratch to reveal ${card.emoji}`, w / 2, h / 2 - 4);
    ctx.font = "500 12px Inter, system-ui, sans-serif";
    ctx.fillText(card.tag, w / 2, h / 2 + 18);
  }, [resetKey, card.emoji, card.tag, isMidnight]);

  const eraseAt = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current >= 16) {
      setRevealed(true);
      playSound("bloom");
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-4"
      style={{
        minHeight: 158,
        background: isMidnight ? "rgba(28, 8, 28, 0.92)" : "rgba(255, 251, 253, 0.96)",
        border: isMidnight ? "1px solid rgba(255, 165, 200, 0.34)" : "1px solid rgba(225, 115, 155, 0.32)",
      }}
    >
      <div className="space-y-1.5 pr-1">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">
          {card.emoji} {card.tag}
        </p>
        <h3 className="heading text-[1.25rem] leading-tight">{card.revealTitle}</h3>
        <p className="text-xs leading-relaxed opacity-90">{card.revealBody}</p>
      </div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          width={320}
          height={180}
          onPointerDown={(e) => {
            drawingRef.current = true;
            eraseAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (drawingRef.current) eraseAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          onPointerLeave={() => {
            drawingRef.current = false;
          }}
          style={{ touchAction: "none" }}
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
          aria-label={`Scratch card: ${card.tag}`}
        />
      )}

      {!revealed && (
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            playSound("bloom");
          }}
          className="absolute bottom-2 right-2 z-10 rounded-full bg-black/45 px-2.5 py-0.5 text-[0.65rem] font-medium text-white backdrop-blur-sm hover:bg-black/65"
        >
          Tap to reveal
        </button>
      )}
    </div>
  );
}

/**
 * Interactive 4-card golden foil scratch board revealing scenes from their shared future,
 * regenerating every 45 minutes with 500+ non-repeating scenes.
 */
export function FutureScratchCards({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const cards = useMemo(() => getFutureScratchCards(cycle, phase), [cycle, phase]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(110% 80% at 100% 0%, rgba(255, 195, 130, 0.2), transparent 62%), rgba(36, 9, 32, 0.9)"
          : "radial-gradient(110% 80% at 100% 0%, rgba(255, 200, 150, 0.32), transparent 62%), rgba(255, 244, 248, 0.95)",
        borderColor: isMidnight ? "rgba(255, 165, 200, 0.34)" : "rgba(230, 110, 145, 0.3)",
        color: isMidnight ? "#fff2f6" : "#40152a",
      }}
      aria-label="Our Future Scratch Cards"
    >
      <div className="mb-4 text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(255, 185, 130, 0.18)" : "rgba(230, 115, 145, 0.14)",
            color: isMidnight ? "#ffd3a8" : "#a8385d",
          }}
        >
          <Sparkles size={13} aria-hidden="true" /> Scratch Our Future Cards
        </p>
        <h2 className="heading text-[1.75rem] leading-tight sm:text-3xl">
          Rub away the gold foil to see our future 💍✨
        </h2>
        <p className="mx-auto mt-1 max-w-md text-xs opacity-80">
          4 new future scenes appear every 45 minutes — scratch gently with your finger or tap to reveal.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => (
          <ScratchCardItem key={card.id} card={card} isMidnight={isMidnight} resetKey={`${card.id}-${cycle}-${phase}`} />
        ))}
      </div>
    </motion.section>
  );
}
