import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

type NavItemProps = {
  icon: ReactNode;
  selected?: boolean;
} & ComponentProps<typeof Link>;

/** A row in the side navigation. */
export function NavItem({
  icon,
  selected = false,
  className,
  children,
  ...rest
}: NavItemProps) {
  return (
    <Link
      aria-current={selected ? "page" : undefined}
      className={cx(
        "flex h-control-md items-center gap-6 rounded-full border px-5 font-display text-body font-medium transition md:h-control-sm foc:focus-ring press:scale-98 motion-reduce:transition-none motion-reduce:press:scale-100 [&_svg]:size-5 [&_svg]:shrink-0",
        selected
          ? "border-yellow bg-yellow"
          : "border-line-strong hov:border-ink hov:bg-mint-faint",
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </Link>
  );
}
