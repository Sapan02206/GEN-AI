import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useCallback, useMemo } from "react";
import { LoveLetter } from "../components/LoveLetter";
import { personalization } from "../config/personalization";
import { getLettersForCycle } from "../data/letters";
import { openedLettersStore, usePersistent } from "../state";
import type { Letter } from "../types";

interface Props {
  openId?: string;
  cycle?: number;
  ready?: boolean;
  onRefresh?: () => void;
}

export function LettersPage({ openId, cycle = 0, ready = false, onRefresh }: Props) {
  const [opened, setOpened] = usePersistent(openedLettersStore);

  const all: Letter[] = useMemo(
    () => [
      ...getLettersForCycle(cycle),
      ...personalization.customLetters.map<Letter>((c) => ({
        id: `custom-${c.id}`,
        occasion: c.occasion,
        title: c.title,
        body: c.body,
        accent: "blush",
        custom: true,
      })),
    ],
    [cycle],
  );

  const openedKey = useCallback((l: Letter) => (l.custom ? l.id : `${l.id}@${cycle}`), [cycle]);

  const markOpened = useCallback(
    (id: string) => {
      const target = all.find((l) => l.id === id);
      const key = target ? openedKey(target) : id;
      setOpened((prev) => (prev.includes(key) ? prev : [...prev, key]));
    },
    [all, openedKey, setOpened],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Open when…</h1>
        <p className="mt-3 max-w-prose text-muted">
          Letters for different moments, refreshed every 45 minutes so you always feel me right beside you. Pick the one that sounds like right
          now.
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
            key={`${l.id}-${cycle}`}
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
