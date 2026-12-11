import * as React from "react";
import { cn } from "../../lib/cn.ts";

export type TerminalLineKind = "command" | "comment" | "output";

export interface TerminalLine {
  text: string;
  /** "command" starts with the prompt, "comment" is muted, "output" is plain. */
  kind?: TerminalLineKind;
}

export interface TerminalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /**
   * The lines. A string that starts with "$ " is a command and one that
   * starts with "# " a comment; anything else is output. Rendered as text,
   * never as HTML.
   */
  lines?: ReadonlyArray<string | TerminalLine>;
  /** The title bar's text ("capi-system"). Pass null to drop the bar. */
  title?: React.ReactNode;
  /** The prompt shown before a command. */
  prompt?: string;
}

function normalise(line: string | TerminalLine): Required<TerminalLine> {
  if (typeof line !== "string") return { text: line.text, kind: line.kind ?? "output" };
  if (line.startsWith("$ ")) return { text: line.slice(2), kind: "command" };
  if (line.startsWith("# ")) return { text: line, kind: "comment" };
  return { text: line, kind: "output" };
}

/**
 * A terminal: the code ground in both themes, a title bar with the plate
 * glyph, commands after a prompt in the key colour, comments in the muted
 * code ink. Give it `lines`, or children for a block you set yourself. The
 * React twin of `.b7-terminal`.
 */
export const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(
  ({ lines, title = "terminal", prompt = "$", className, children, ...props }, ref) => (
    <div
      ref={ref}
      role={props["aria-label"] ? "region" : undefined}
      className={cn("overflow-hidden rounded-base bg-code font-mono text-mono text-code-ink", className)}
      {...props}
    >
      {title !== null && (
        <div className="flex items-center gap-2 bg-code-bar px-4 py-2 text-min text-code-muted">
          <svg
            aria-hidden="true"
            focusable="false"
            width="12"
            height="7"
            viewBox="0 0 16 9.8"
            className="shrink-0 fill-code-muted"
          >
            <polygon points="8,0 16,4.9 8,9.8 0,4.9" />
          </svg>
          <span className="truncate">{title}</span>
        </div>
      )}
      <pre className="m-0 overflow-x-auto p-4">
        {lines ? (
          <code>
            {lines.map(normalise).map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && "\n"}
                {line.kind === "command" ? (
                  <span data-kind="command">
                    <span className="select-none text-code-key">{prompt} </span>
                    {line.text}
                  </span>
                ) : line.kind === "comment" ? (
                  <span data-kind="comment" className="text-code-muted">
                    {line.text}
                  </span>
                ) : (
                  <span data-kind="output">{line.text}</span>
                )}
              </React.Fragment>
            ))}
          </code>
        ) : (
          children
        )}
      </pre>
    </div>
  ),
);
Terminal.displayName = "Terminal";

/** The prompt glyph for a Terminal whose body you set as children. */
export function TerminalPrompt({ children = "$" }: { children?: React.ReactNode }) {
  return <span className="select-none text-code-key">{children} </span>;
}

/** A muted comment line for a Terminal whose body you set as children. */
export function TerminalComment({ children }: { children: React.ReactNode }) {
  return <span className="text-code-muted">{children}</span>;
}
