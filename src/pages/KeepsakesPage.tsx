import { Download, Heart, Moon, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { formatWhen, KIND_LABEL } from "../components/JournalPad";
import { KissHugJar } from "../components/KissHugJar";
import { Modal } from "../components/Modal";
import { personalization } from "../config/personalization";
import { composeSectionComfortNote } from "../data/loveEngine";
import type { Phase } from "../logic/time";
import { eraseAll, gardenStore, journalStore, lanternStore, usePersistent, wishStore } from "../state";

interface Props {
  cycle?: number;
  phase?: Phase;
}

const KEEPSAKE_LOVE_NOTES: string[] = [
  "Every wish you plant and every feeling you keep here belongs to My lovely Honeyy ❤️ — safe, private, and treasured 💗.",
  "Thank you for keeping your heart honest and gentle, My Sweetudi 🥹. You make every memory worth holding forever ❤️.",
  "My Queen 👸💗: whether today was soft or messy, I’m always grateful to walk beside you in life 😍.",
  "Even when I’m offline, My Sweet Heart ❤️, your little wishes and planted flowers stay growing right here for you 🥰.",
];

const KEEPSAKE_MIDNIGHT_NOTES: string[] = [
  "🌙 12:00 Night · Every midnight wish written here by My lovely Honeyy ❤️ is held warmly in my heart too 🥹💗.",
  "🌙 12:00 Night · Looking back at your notes under the 12:00 night sky, remember how deeply My Queen 👸 is adored ❤️💋.",
  "🌙 12:00 Night · Sleep softly after writing down whatever sits on your chest, My Sweetudi 💗 — tomorrow is gentler ❤️.",
];

export function KeepsakesPage({ cycle = 0, phase = "day" }: Props) {
  const [entries, setEntries] = usePersistent(journalStore);
  const [wishes] = usePersistent(wishStore);
  const [garden] = usePersistent(gardenStore);
  const [lanterns] = usePersistent(lanternStore);
  const [confirm, setConfirm] = useState(false);
  const memories = personalization.memories;

  const isMidnight = phase === "midnight";
  const pool = isMidnight ? KEEPSAKE_MIDNIGHT_NOTES : KEEPSAKE_LOVE_NOTES;
  const loveNote = cycle >= 0 && cycle < pool.length ? pool[cycle] : composeSectionComfortNote("keepsakes", cycle, phase);

  const download = () => {
    const text = entries
      .map((e) => `${formatWhen(e.ts)} · ${KIND_LABEL[e.kind]}\n${e.text}`)
      .join("\n\n----------\n\n");
    const url = URL.createObjectURL(new Blob([text || "Nothing saved yet."], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-notes.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Keepsakes.</h1>
        <p className="mt-3 max-w-prose text-muted">Everything you’ve chosen to keep, plus a few things that are just for you.</p>
        <div className={`surface mt-5 p-4 sm:p-5 ${isMidnight ? "tint-midnight" : "tint-blush"}`}>
          <p className="chip mb-2">
            {isMidnight ? (
              <>
                <Moon size={13} aria-hidden="true" /> 12:00 Night Note
              </>
            ) : (
              <>
                <Heart size={13} aria-hidden="true" /> A note for My Sweetudi
              </>
            )}
          </p>
          <p className="heading text-[1.2rem] leading-snug">{loveNote}</p>
        </div>
      </div>

      <KissHugJar cycle={cycle} phase={phase} />

      <section aria-labelledby="mem-h">
        <h2 id="mem-h" className="heading mb-3 text-[1.8rem]">Our memories</h2>
        {memories.length === 0 ? (
          <div className="surface p-5 text-sm text-muted">
            Nothing here yet. Real memories can be added in <code>src/config/personalization.ts</code>, so this space only ever holds true things.
          </div>
        ) : (
          <ul className="space-y-3">
            {memories.map((m) => (
              <li key={m.title} className="surface tint-dusk p-5">
                {m.date && <p className="chip mb-2">{m.date}</p>}
                <h3 className="heading text-[1.4rem]">{m.title}</h3>
                <p className="mt-1 whitespace-pre-line leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="notes-h">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 id="notes-h" className="heading text-[1.8rem]">My notes</h2>
          {entries.length > 0 && (
            <button type="button" className="btn btn-ghost !min-h-[40px] !text-sm" onClick={download}>
              <Download size={16} aria-hidden="true" /> Download
            </button>
          )}
        </div>
        {entries.length === 0 ? (
          <div className="surface p-5 text-sm text-muted">No notes yet. Anything you save from the journal, worry sorter or surprises will appear here.</div>
        ) : (
          <ul className="space-y-3">
            {entries.map((e) => (
              <li key={e.id} className="surface p-5">
                <div className="mb-1 flex items-center justify-between text-xs text-muted">
                  <span>{KIND_LABEL[e.kind]} · {formatWhen(e.ts)}</span>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-accentsoft"
                    aria-label="Delete this note"
                    onClick={() => setEntries((p) => p.filter((x) => x.id !== e.id))}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
                <p className="whitespace-pre-line leading-relaxed">{e.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="wish-h">
        <h2 id="wish-h" className="heading mb-3 text-[1.8rem]">Wishes, lanterns and garden</h2>
        {wishes.length === 0 && garden.length === 0 && lanterns.length === 0 ? (
          <div className="surface p-5 text-sm text-muted">Wishes you make, sky lanterns you release, and flowers you plant will show up here.</div>
        ) : (
          <div className="surface space-y-3 p-5">
            {garden.length > 0 && <p className="text-xl" aria-label={`${garden.length} flowers planted`}>{garden.length} flowers planted 🌷</p>}
            {lanterns.map((l) => (
              <div key={l.id} className="rounded-xl bg-accentsoft p-3 text-[0.95rem]">
                <p className="text-xs text-muted">🏮 {formatWhen(l.ts)} · {l.text}</p>
                <p className="mt-1 italic opacity-90">{l.reply}</p>
              </div>
            ))}
            {wishes.map((w) => (
              <p key={w.ts} className="text-[0.98rem]">
                <span className="text-xs text-muted">{formatWhen(w.ts)} · </span>
                {w.text}
              </p>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="priv-h" className="surface p-6">
        <h2 id="priv-h" className="heading mb-2 flex items-center gap-2 text-[1.6rem]">
          <ShieldCheck size={22} aria-hidden="true" /> Privacy
        </h2>
        <p className="leading-relaxed text-muted">
          Your journal entries, wishes, garden, opened letters and visit history are stored only in this browser, on this device. There’s
          no account, no tracking and nothing sent to a server. Clearing your browser data, or using a different browser or device, will
          start fresh.
        </p>
        <button type="button" className="btn btn-ghost mt-4" onClick={() => setConfirm(true)}>
          <Trash2 size={16} aria-hidden="true" /> Erase everything stored here
        </button>
      </section>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Erase everything?">
        <p className="mb-5 text-muted">This removes your notes, wishes, garden, opened letters and visit history from this browser. It can’t be undone.</p>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn"
            onClick={() => {
              eraseAll();
              setConfirm(false);
              window.location.reload();
            }}
          >
            Yes, erase it
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setConfirm(false)}>
            Keep it
          </button>
        </div>
      </Modal>
    </div>
  );
}
