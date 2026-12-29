import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

type TopNavLinkProps = {
  icon: ReactNode;
  selected?: boolean;
} & ComponentProps<typeof Link>;

/** A link in the header bar. */
export function TopNavLink({
  icon,
  selected = false,
  className,
  children,
  ...rest
}: TopNavLinkProps) {
  return (
    <Link
      aria-current={selected ? "page" : undefined}
      className={cx(
        "inline-flex h-control-lg items-center justify-center gap-4 rounded-full px-8 font-display text-body font-medium whitespace-nowrap transition foc:focus-ring motion-reduce:transition-none [&_svg]:size-6 [&_svg]:shrink-0 [&_svg]:stroke-icon",
        selected ? "bg-ink text-cream" : "hov:bg-mint-faint",
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </Link>
  );
}
