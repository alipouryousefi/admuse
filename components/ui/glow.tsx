import { cx } from "./cx";

type GlowProps = {
  variant?: "streak" | "line";
  className?: string;
};

/** Decoration only. Place a streak with `absolute` inside a relative parent. */
export function Glow({ variant = "streak", className }: GlowProps) {
  return (
    <span
      aria-hidden
      className={cx(
        "pointer-events-none block",
        variant === "streak"
          ? "glow-streak h-48 w-6 rotate-35"
          : "glow-line h-0.75 w-20 rounded-full",
        className,
      )}
    />
  );
}
