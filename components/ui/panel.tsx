import { useId, type ReactNode } from "react";
import { cx } from "./cx";

type PanelProps = {
  title: string;
  /** Light text after the title. */
  note?: string;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, note, id, className, children }: PanelProps) {
  const titleId = useId();

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cx(
        "flex min-w-0 flex-col gap-4 rounded-xl border border-line-strong px-6 pt-3 pb-6",
        className,
      )}
    >
      <h2 id={titleId} className="font-display text-h2">
        {title}
        {note && <span className="text-body font-normal"> {note}</span>}
      </h2>
      {children}
    </section>
  );
}
