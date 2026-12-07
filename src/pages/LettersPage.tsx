import { motion } from "framer-motion";
import { Moon, Sparkles } from "lucide-react";
import { useCallback, useMemo } from "react";
import { LoveLetter } from "../components/LoveLetter";
import { personalization } from "../config/personalization";
import { getLettersForCycle } from "../data/letters";
import type { Phase } from "../logic/time";
import { openedLettersStore, usePersistent } from "../state";
import type { Letter } from "../types";

interface Props {
  openId?: string;
  cycle?: number;
  phase?: Phase;
  ready?: boolean;
  onRefresh?: () => void;
}

export function LettersPage({ openId, cycle = 0, phase = "day", ready = false, onRefresh }: Props) {
  const [opened, setOpened] = usePersistent(openedLettersStore);

  const all: Letter[] = useMemo(
    () => [
      ...getLettersForCycle(cycle, phase),
      ...personalization.customLetters.map<Letter>((c) => ({
        id: `custom-${c.id}`,
        occasion: c.occasion,
        title: c.title,
        body: c.body,
        accent: "blush",
        custom: true,
      })),
    ],
    [cycle, phase],
  );

  const openedKey = useCallback((l: Letter) => (l.custom ? l.id : `${l.id}@${phase}@${cycle}`), [cycle, phase]);

  const markOpened = useCallback(
    (id: string) => {
      const target = all.find((l) => l.id === id);
      const key = target ? openedKey(target) : id;
      setOpened((prev) => (prev.includes(key) ? prev : [...prev, key]));
    },
    [all, openedKey, setOpened],
  );

  const isMidnight = phase === "midnight";

  return (
    <div className="space-y-6">
      <div>
        {isMidnight && (
          <p className="chip mb-3">
            <Moon size={13} aria-hidden="true" /> 12:00 Night Special Letters
          </p>
        )}
        <h1 className="heading text-[2.2rem] sm:text-5xl">Open when…</h1>
        <p className="mt-3 max-w-prose text-muted">
          {isMidnight
            ? "Special 12:00 midnight letters written just for these quiet hours — so My lovely Honeyy always feels me right beside her."
            : "Letters for different moments, refreshed every 45 minutes with something new so you always feel me right beside you."}
        </p>
      </div>
      {ready && onRefresh && (
        <div className="flex justify-center">
          <button type="button" className="btn" onClick={onRefresh}>
            <Sparkles size={17} aria-hidden="true" /> Fresh letters are ready. Open them
          </button>
        </div>
      )}
      <ul className="space-y-3">
        {all.map((l, i) => (
          <motion.li
            key={`${l.id}-${phase}-${cycle}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
          >
            <LoveLetter letter={l} opened={opened.includes(openedKey(l))} autoOpen={openId === l.id} onOpened={markOpened} />
          </motion.li>
        ))}
      </ul>
      <p className="text-center text-xs text-muted">
        {opened.filter((k) => all.some((l) => openedKey(l) === k)).length} of {all.length} opened
      </p>
    </div>
  );
}
