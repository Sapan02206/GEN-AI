import { ArrowLeft, Heart, Moon } from "lucide-react";
import { useEffect } from "react";
import { BreathingExercise } from "../components/BreathingExercise";
import { GroundingExercise } from "../components/GroundingExercise";
import { JournalPad } from "../components/JournalPad";
import { WorrySorter } from "../components/WorrySorter";
import { composeSectionComfortNote } from "../data/loveEngine";
import type { Phase } from "../logic/time";
import type { Route } from "../types";

interface Props {
  section?: string;
  cycle?: number;
  phase?: Phase;
  onNavigate: (route: Route, param?: string) => void;
}

const SLOW_LOVE_NOTES: string[] = [
  "Take your time, My lovely Honeyy ❤️. Even while I’m offline right now, I’m sitting beside you quietly while you breathe 💗.",
  "Drop your shoulders, My Sweetudi 🥹. You don’t have to solve everything at once — I’m holding your hand through every slow breath ❤️.",
  "Whenever thoughts feel loud, My Queen 👸💗, come back here and remember how deeply loved and safe you are with me 🥰.",
  "Be gentle with your sweet heart today, My Beautiful 😍. Let the breathing and grounding exercises carry some weight for you ❤️.",
];

const SLOW_MIDNIGHT_NOTES: string[] = [
  "🌙 12:00 Night · Breathe softly with me, My lovely Honeyy ❤️. Nothing at midnight needs solving — just let your body rest 💗.",
  "🌙 12:00 Night · Under this quiet night sky, My Sweetudi 🥹, let your worries settle onto paper so you can sleep peacefully ❤️.",
  "🌙 12:00 Night · Even offline at 12:00 night, my heart holds My Queen 👸 gently through every slow exhale 💋💗.",
];

function Block({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-4">
      <h2 id={`${id}-h`} className="heading mb-1 text-[1.8rem]">
        {title}
      </h2>
      <p className="mb-4 text-sm text-muted">{intro}</p>
      {children}
    </section>
  );
}

export function SlowPage({ section, cycle = 0, phase = "day", onNavigate }: Props) {
  useEffect(() => {
    if (!section) return;
    const el = document.getElementById(section);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  }, [section]);

  const isMidnight = phase === "midnight";
  const pool = isMidnight ? SLOW_MIDNIGHT_NOTES : SLOW_LOVE_NOTES;
  const note = cycle >= 0 && cycle < pool.length ? pool[cycle] : composeSectionComfortNote("slow", cycle, phase);

  return (
    <div className="space-y-10">
      <div>
        <button type="button" className="btn btn-ghost mb-4 !min-h-[40px] !text-sm" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </button>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Let’s slow those thoughts down.</h1>
        <p className="mt-3 max-w-prose text-muted">
          Whatever you’re feeling is allowed to be here. Nothing below is a test, and none of it needs to be done “right”. Use whichever part
          helps, and leave the rest.
        </p>
        <div className={`surface mt-5 p-4 sm:p-5 ${isMidnight ? "tint-midnight" : "tint-blush"}`}>
          <p className="chip mb-2">
            {isMidnight ? (
              <>
                <Moon size={13} aria-hidden="true" /> 12:00 Night Comfort
              </>
            ) : (
              <>
                <Heart size={13} aria-hidden="true" /> With you right now
              </>
            )}
          </p>
          <p className="heading text-[1.2rem] leading-snug">{note}</p>
        </div>
      </div>

      <Block id="breathe" title="Breathe with me" intro="Follow the circle. It grows as you breathe in and shrinks as you breathe out.">
        <BreathingExercise />
      </Block>

      <Block id="ground" title="5-4-3-2-1 grounding" intro="A way of coming back to the room you’re actually in, one sense at a time.">
        <GroundingExercise />
      </Block>

      <Block id="worry" title="What am I actually worried about?" intro="Sort what you know from what you’re guessing. Take your time with it.">
        <WorrySorter />
      </Block>

      <Block id="journal" title="A place to put it down" intro="A private notepad. It lives in your browser, nowhere else.">
        <JournalPad limit={3} onSeeAll={() => onNavigate("keepsakes")} />
      </Block>

      <div className="text-center">
        <button type="button" className="btn" onClick={() => onNavigate("home")}>
          <ArrowLeft size={17} aria-hidden="true" /> Return to the homepage
        </button>
      </div>
    </div>
  );
}
