import { cx } from "./cx";

type DividerProps = {
  direction?: "horizontal" | "vertical";
  className?: string;
};

export function Divider({ direction = "horizontal", className }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={direction}
      className={cx(
        "shrink-0 border-line",
        direction === "horizontal" ? "w-full border-t" : "self-stretch border-l",
        className,
      )}
    />
  );
}
