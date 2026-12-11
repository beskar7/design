import * as React from "react";
import { cn } from "../../lib/cn.ts";

export type PhaseState = "done" | "current" | "failed" | "pending";

export interface PhaseItem {
  label: string;
  /** A short line under the label: a duration, a host, a reason. */
  detail?: React.ReactNode;
  /** Set the state directly instead of deriving it from `current`. */
  state?: PhaseState;
}

/** The PhysicalHost provisioning path, as the controller walks it. */
export const PROVISIONING_PHASES = ["Enrolling", "Inspecting", "Deploying", "Ready"] as const;

export interface PhasesProps extends React.OlHTMLAttributes<HTMLOListElement> {
  /** The phases in order. The provisioning path by default. */
  phases?: ReadonlyArray<string | PhaseItem>;
  /** The phase under way, by label or index. Phases before it are done, phases after it pending. */
  current?: string | number;
  /** The current phase failed. */
  failed?: boolean;
  /** Every phase is done: the host reached the last one. */
  complete?: boolean;
  /** What the path tracks ("Provisioning bmh-r12-04"). */
  "aria-label"?: string;
}

const stateText: Record<PhaseState, string> = {
  done: "done",
  current: "in progress",
  failed: "failed",
  pending: "not started",
};

const barTone: Record<Exclude<PhaseState, "pending">, string> = {
  done: "bg-status-ready",
  current: "bg-accent",
  failed: "bg-status-error",
};

/**
 * The provisioning path of a host: numbered segments in a row, done ones
 * underlined in the ready green, the current one in the accent, a failed one
 * on the danger tint. The state is written out for assistive technology.
 * The React twin of `.b7-phases`.
 */
export const Phases = React.forwardRef<HTMLOListElement, PhasesProps>(
  (
    {
      phases = PROVISIONING_PHASES,
      current,
      failed = false,
      complete = false,
      className,
      "aria-label": label = "Provisioning phases",
      ...props
    },
    ref,
  ) => {
    const items = phases.map((p) => (typeof p === "string" ? { label: p } : p));
    const at =
      typeof current === "number" ? current : current == null ? -1 : items.findIndex((p) => p.label === current);
    return (
      <ol ref={ref} aria-label={label} className={cn("m-0 flex list-none gap-[2px] p-0", className)} {...props}>
        {items.map((item, i) => {
          const state: PhaseState =
            item.state ?? (complete || i < at ? "done" : i === at ? (failed ? "failed" : "current") : "pending");
          return (
            <li
              key={`${i}-${item.label}`}
              data-state={state}
              aria-current={state === "current" || state === "failed" ? "step" : undefined}
              className={cn(
                "relative min-w-0 flex-1 px-3 pt-2 pb-3 text-label font-medium first:rounded-l-base last:rounded-r-base",
                state === "pending" && "bg-raised text-muted",
                (state === "done" || state === "current") && "bg-surface text-ink",
                state === "failed" && "bg-danger-bg text-danger",
              )}
            >
              <span aria-hidden="true" className="block font-mono text-min text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="block truncate">{item.label}</span>
              {item.detail && <span className="block truncate text-min font-regular text-sub">{item.detail}</span>}
              <span className="sr-only">, {stateText[state]}</span>
              {state !== "pending" && (
                <span aria-hidden="true" className={cn("absolute inset-x-0 bottom-0 h-[3px]", barTone[state])} />
              )}
            </li>
          );
        })}
      </ol>
    );
  },
);
Phases.displayName = "Phases";
