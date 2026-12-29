import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

const variants = {
  primary: "bg-ink text-cream hov:bg-ink-hover",
  action: "bg-yellow hov:bg-yellow-hover",
  outline: "border border-line-strong hov:border-ink hov:bg-mint-faint",
  ghost: "bg-mint-soft hov:bg-mint-soft-hover",
};

type ButtonProps = {
  variant?: keyof typeof variants;
  icon?: ReactNode;
  /** Shows a spinner and blocks a second press. */
  loading?: boolean;
  disabled?: boolean;
  /** Renders a link instead of a button. */
  href?: string;
} & Omit<ComponentProps<"button">, "disabled">;

export function Button({
  variant = "primary",
  icon,
  loading = false,
  disabled = false,
  href,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const inactive = disabled || loading;
  const classes = cx(
    "inline-flex h-control-md cursor-pointer items-center justify-center gap-4 rounded-full px-6 font-display text-body font-medium whitespace-nowrap transition foc:focus-ring press:scale-98 off:cursor-not-allowed off:opacity-40 motion-reduce:transition-none motion-reduce:press:scale-100 [&_svg]:size-5 [&_svg]:shrink-0",
    variants[variant],
    className,
  );
  const content = (
    <>
      {loading ? (
        <LoaderCircle aria-hidden className="animate-spin" />
      ) : (
        icon
      )}
      {children}
    </>
  );

  if (href && !inactive) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={inactive}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}
