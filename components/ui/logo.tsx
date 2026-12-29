import { cx } from "./cx";

type LogoProps = {
  /** "mark" shows only the symbol. "responsive" adds the name from tablet up. */
  show?: "full" | "mark" | "responsive";
  className?: string;
};

export function Logo({ show = "full", className }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="AdMuse"
      className={cx("inline-flex items-center gap-4", className)}
    >
      <svg
        aria-hidden
        viewBox="0 0 65 31"
        className="h-6 w-auto md:h-8 shrink-0 fill-teal-vivid"
      >
        <circle cx="9.1" cy="9" r="9" />
        <path d="M18.3 30.3V18.5C18.3 8.5 26.5 0 36 0h4.9v14.6c-1.6 1.2-2.1 2.8-3.4 5.2-3.2 5.9-7.5 10.5-13.5 10.5Z" />
        <path d="M41 30.3V19.5C41 8.5 49 0.3 58 0.3h6.9v15.5c-4 0-6 1.9-7.4 5.2-2.4 5.7-6.5 9.3-11.5 9.3Z" />
      </svg>
      {show !== "mark" && (
        <span
          aria-hidden
          className={cx(
            "font-display text-h2 font-bold",
            show === "responsive" && "hidden md:inline",
          )}
        >
          AdMuse
        </span>
      )}
    </span>
  );
}
