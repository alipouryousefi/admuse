import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

type CheckboxProps = {
  children: ReactNode;
} & Omit<ComponentProps<"input">, "type" | "children">;

export function Checkbox({ children, className, ...rest }: CheckboxProps) {
  return (
    <label
      className={cx(
        "inline-flex min-h-control-md cursor-pointer items-center gap-4 self-start md:min-h-0 has-disabled:cursor-not-allowed has-disabled:opacity-40",
        className,
      )}
    >
      <span className="relative inline-flex size-6 shrink-0">
        <input
          type="checkbox"
          className="peer size-full cursor-[inherit] appearance-none rounded-xs border border-line-strong transition checked:bg-teal hov:border-ink foc:focus-ring motion-reduce:transition-none"
          {...rest}
        />
        <Check
          aria-hidden
          className="pointer-events-none absolute inset-0.5 hidden size-5 text-white peer-checked:block"
        />
      </span>
      {children}
    </label>
  );
}
