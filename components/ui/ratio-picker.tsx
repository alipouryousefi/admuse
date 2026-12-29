import { useId, type ComponentProps } from "react";
import { cx } from "./cx";

type RatioOptionProps = Omit<ComponentProps<"input">, "type" | "value"> & {
  value: string;
};

/** One choice. Use RatioPicker, unless you need to place options yourself. */
export function RatioOption({ value, className, ...rest }: RatioOptionProps) {
  // `data-show` belongs on the pill that changes, not on the hidden input.
  const { "data-show": show, ...input } = rest as typeof rest & {
    "data-show"?: string;
  };

  return (
    <label
      data-show={show}
      className={cx(
        "relative inline-flex h-control-md min-w-18 cursor-pointer items-center justify-center rounded-full border border-line px-4 font-display text-small font-medium transition md:h-control-sm hov:border-ink hov:bg-mint-faint foc:focus-ring has-checked:border-mint has-checked:bg-mint off:cursor-not-allowed off:opacity-40 motion-reduce:transition-none",
        className,
      )}
    >
      <input type="radio" value={value} className="sr-only" {...input} />
      {value}
    </label>
  );
}

type RatioPickerProps = {
  options: string[];
  defaultValue?: string;
  /** Form field name. */
  name?: string;
  label?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function RatioPicker({
  options,
  defaultValue,
  name,
  label = "Aspect ratio",
  onChange,
  className,
}: RatioPickerProps) {
  const fallbackName = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("flex flex-wrap justify-between gap-2", className)}
    >
      {options.map((option) => (
        <RatioOption
          key={option}
          name={name ?? fallbackName}
          value={option}
          defaultChecked={option === defaultValue}
          onChange={
            onChange ? (event) => onChange(event.target.value) : undefined
          }
        />
      ))}
    </div>
  );
}
