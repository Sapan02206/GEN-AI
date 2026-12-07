import type { CategoryId, Experience, ExperienceAction, TimeTag, VisualStyle } from "../../types";

interface Options {
  action?: ExperienceAction;
  style?: VisualStyle;
  times?: TimeTag[];
}

/** Creates a factory that stamps out experiences with stable ids like "lr-07". */
export function factory(prefix: string, category: CategoryId, defaultStyle: VisualStyle) {
  return (n: number, title: string, message: string, opts: Options = {}): Experience => ({
    id: `${prefix}-${String(n).padStart(2, "0")}`,
    category,
    title,
    message,
    style: opts.style ?? defaultStyle,
    action: opts.action,
    times: opts.times,
  });
}

export const tryThis = (text: string): ExperienceAction => ({ label: "A tiny thing to try", text });
export const goTo = (label: string, route: ExperienceAction["route"], letterId?: string): ExperienceAction => ({
  label,
  route,
  letterId,
});
