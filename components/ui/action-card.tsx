import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

type ActionCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  /** Renders a link instead of a button. */
  href?: string;
} & Omit<ComponentProps<"button">, "title" | "children">;

/** The whole card is one target. */
export function ActionCard({
  title,
  description,
  icon,
  href,
  disabled,
  className,
  type = "button",
  ...rest
}: ActionCardProps) {
  const classes = cx(
    "group flex min-h-27 w-full cursor-pointer items-center gap-3 rounded-xl border border-line-strong p-3 text-left transition hov:border-ink hov:bg-mint-faint foc:focus-ring press:scale-98 off:cursor-not-allowed off:opacity-40 motion-reduce:transition-none motion-reduce:press:scale-100",
    className,
  );
  const content = (
    <>
      <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-lg bg-mint [&_svg]:size-8 [&_svg]:stroke-icon">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-semibold">{title}</span>
        <span className="text-caption">{description}</span>
      </span>
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong">
        <ArrowRight aria-hidden className="size-5" />
      </span>
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {content}
    </button>
  );
}
