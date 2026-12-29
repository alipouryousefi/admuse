import type { ReactNode } from "react";
import { cx } from "./cx";

const variants = {
  mint: "bg-mint px-4",
  stone: "border border-line/50 bg-stone px-4",
  outline: "border border-ink px-4",
  quiet: "border border-line px-3",
  credits: "bg-mint-faint px-4 [&_svg]:fill-teal-vivid [&_svg]:text-teal-vivid",
};

type PillProps = {
  variant?: keyof typeof variants;
  icon?: ReactNode;
  /** Shows a teal status dot in place of an icon. */
  dot?: boolean;
  className?: string;
  children: ReactNode;
};

export function Pill({
  variant = "mint",
  icon,
  dot,
  className,
  children,
}: PillProps) {
  return (
    <span
      className={cx(
        "inline-flex h-control-sm items-center justify-center gap-2 rounded-full font-display text-small font-medium whitespace-nowrap [&_svg]:size-4",
        variants[variant],
        className,
      )}
    >
      {dot && <span aria-hidden className="size-4 rounded-full bg-teal" />}
      {icon}
      {children}
    </span>
  );
}
