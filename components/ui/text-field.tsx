"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { cx } from "./cx";

type TextFieldProps = {
  label: string;
  /** Shows the label above the field. Hidden labels are still read out. */
  showLabel?: boolean;
  icon?: ReactNode;
  error?: string;
} & Omit<ComponentProps<"input">, "id">;

/** A password field gets a button that shows or hides what was typed. */
export function TextField({
  label,
  showLabel = false,
  icon,
  error,
  type = "text",
  className,
  ...rest
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";
  // `data-show` belongs on the box that changes, not on the input inside it.
  const { "data-show": show, ...input } = rest as typeof rest & {
    "data-show"?: string;
  };

  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <label
        htmlFor={id}
        className={showLabel ? "text-small font-medium" : "sr-only"}
      >
        {label}
      </label>
      <div
        data-show={show}
        className={cx(
          "flex h-control-md items-center gap-4 rounded-lg border px-4 transition foc:focus-ring off:opacity-40 motion-reduce:transition-none [&_svg]:size-5 [&_svg]:shrink-0",
          error ? "border-danger" : "border-line-strong hov:border-ink",
        )}
      >
        {icon}
        <input
          id={id}
          type={isPassword && revealed ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-muted disabled:cursor-not-allowed"
          {...input}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={revealed ? "Hide password" : "Show password"}
            disabled={rest.disabled}
            onClick={() => setRevealed(!revealed)}
            className="-mr-3 inline-flex h-full w-11 cursor-pointer items-center justify-center rounded-md foc:focus-ring disabled:cursor-not-allowed"
          >
            {revealed ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
