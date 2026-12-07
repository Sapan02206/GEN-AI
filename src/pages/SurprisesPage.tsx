import { Moon, Sparkles } from "lucide-react";
import { SurpriseGenerator } from "../components/SurpriseGenerator";
import type { Phase } from "../logic/time";
import type { Route } from "../types";

interface Props {
  onNavigate: (route: Route, param?: string) => void;
  cycle?: number;
  phase?: Phase;
  ready?: boolean;
  onRefresh?: () => void;
}

export function SurprisesPage({ onNavigate, cycle = 0, phase = "day", ready = false, onRefresh }: Props) {
  const isMidnight = phase === "midnight";
  return (
    <div className="space-y-6">
      <div>
        {isMidnight && (
          <p className="chip mb-3">
            <Moon size={13} aria-hidden="true" /> 12:00 Night Special Surprises
          </p>
        )}
        <h1 className="heading text-[2.2rem] sm:text-5xl">Little surprises.</h1>
        <p className="mt-3 max-w-prose text-muted">
          {isMidnight
            ? "Special 12:00 midnight comforts, hugs, and sweet reminders waiting just for My lovely Honeyy tonight."
            : "Small things to open when you need a lift — refreshed every 45 minutes with something sweet just for you."}
        </p>
      </div>
      {ready && onRefresh && (
        <div className="flex justify-center">
          <button type="button" className="btn" onClick={onRefresh}>
            <Sparkles size={17} aria-hidden="true" /> New surprises are ready. Refresh them
          </button>
        </div>
      )}
      <SurpriseGenerator onNavigate={onNavigate} cycle={cycle} phase={phase} />
    </div>
  );
}
