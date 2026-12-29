import type { ReactNode } from "react";
import { cx } from "./cx";

const corners = {
  tl: "top-0 left-0 rounded-tl-md border-t-(length:--stroke-width-bold) border-l-(length:--stroke-width-bold)",
  tr: "top-0 right-0 rounded-tr-md border-t-(length:--stroke-width-bold) border-r-(length:--stroke-width-bold)",
  bl: "bottom-0 left-0 rounded-bl-md border-b-(length:--stroke-width-bold) border-l-(length:--stroke-width-bold)",
  br: "right-0 bottom-0 rounded-br-md border-r-(length:--stroke-width-bold) border-b-(length:--stroke-width-bold)",
};

type Corner = keyof typeof corners;

type CornerFrameProps = {
  show?: Corner[];
  /** Small brackets suit frames under about 100 px. */
  size?: "sm" | "md";
  className?: string;
  children?: ReactNode;
};

export function CornerFrame({
  show = ["tl", "tr", "bl", "br"],
  size = "md",
  className,
  children,
}: CornerFrameProps) {
  return (
    <div className={cx("relative", className)}>
      {show.map((corner) => (
        <span
          key={corner}
          aria-hidden
          className={cx(
            "pointer-events-none absolute border-ink",
            size === "sm" ? "size-5" : "size-7",
            corners[corner],
          )}
        />
      ))}
      {children}
    </div>
  );
}
