import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

const shapes = {
  square: "h-control-md w-12 rounded-md [&_svg]:size-6",
  round: "size-12 rounded-full [&_svg]:size-6",
};

type IconButtonProps = {
  /** Read out by screen readers, because the button has no visible text. */
  label: string;
  shape?: keyof typeof shapes;
  children: ReactNode;
} & Omit<ComponentProps<"button">, "aria-label">;

export function IconButton({
  label,
  shape = "square",
  className,
  type = "button",
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(
        "inline-flex shrink-0 cursor-pointer items-center justify-center border border-line transition hov:border-ink hov:bg-mint-faint foc:focus-ring press:scale-98 off:cursor-not-allowed off:opacity-40 motion-reduce:transition-none motion-reduce:press:scale-100",
        shapes[shape],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
