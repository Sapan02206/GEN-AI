import { Heart, Volume2, VolumeX } from "lucide-react";
import { siteCopy } from "../config/personalization";
import { useSound } from "../sound";
import { TimeGreeting } from "./TimeGreeting";

interface Props {
  now: number;
  onHug?: () => void;
}

export function Header({ now, onHug }: Props) {
  const { enabled, toggle } = useSound();
  return (
    <header className="surface mx-auto flex w-full max-w-2xl items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="anim inline-flex shrink-0"
          style={{ animationName: "heartbeat", ["--d" as string]: "2.8s" }}
          aria-hidden="true"
        >
          <Heart size={26} fill="#e98aa3" stroke="#e98aa3" />
        </span>
        <div className="min-w-0">
          <h1 className="heading truncate text-[1.4rem] sm:text-2xl">{siteCopy.title}.</h1>
          <TimeGreeting now={now} variant="header" />
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {onHug && (
          <button
            type="button"
            onClick={onHug}
            aria-label="Emergency hug and 1,000 kisses"
            title="Need a hug right now?"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition-transform hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, rgba(255, 112, 166, 0.24), rgba(230, 85, 138, 0.16))",
              border: "1px solid rgba(235, 95, 145, 0.4)",
              color: "#b02659",
            }}
          >
            <span aria-hidden="true">🫂</span>
            <span>Hug</span>
          </button>
        )}
        <button
          type="button"
          onClick={toggle}
          aria-pressed={enabled}
          aria-label={enabled ? "Turn sound off" : "Turn soft sounds on"}
          title={enabled ? "Sound on" : "Sound off"}
          className="btn btn-ghost !min-h-[42px] !px-3"
        >
          {enabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
