import { Sparkles } from "lucide-react";
import { SurpriseGenerator } from "../components/SurpriseGenerator";
import type { Route } from "../types";

interface Props {
  onNavigate: (route: Route, param?: string) => void;
  cycle?: number;
  ready?: boolean;
  onRefresh?: () => void;
}

export function SurprisesPage({ onNavigate, cycle = 0, ready = false, onRefresh }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Little surprises.</h1>
        <p className="mt-3 max-w-prose text-muted">
          Small things to open when you need a lift — refreshed every 45 minutes with something sweet just for you.
        </p>
      </div>
      {ready && onRefresh && (
        <div className="flex justify-center">
          <button type="button" className="btn" onClick={onRefresh}>
            <Sparkles size={17} aria-hidden="true" /> New surprises are ready. Refresh them
          </button>
        </div>
      )}
      <SurpriseGenerator onNavigate={onNavigate} cycle={cycle} />
    </div>
  );
}
