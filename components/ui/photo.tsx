import Image from "next/image";
import { cx } from "./cx";

type PhotoProps = {
  /** Without a source, a mint block holds the same space. */
  src?: string;
  alt: string;
  /** Rendered width for the browser, for example "(min-width: 64rem) 446px, 100vw". */
  sizes: string;
  size?: "md" | "xl";
  priority?: boolean;
  /** Sets the width and height. The photo fills them. */
  className?: string;
};

export function Photo({
  src,
  alt,
  sizes,
  size = "md",
  priority,
  className,
}: PhotoProps) {
  return (
    <div
      className={cx(
        "relative overflow-hidden bg-mint",
        size === "md" ? "rounded-xl" : "rounded-2xl",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover"
        />
      ) : (
        <span role="img" aria-label={`${alt} (placeholder)`} />
      )}
    </div>
  );
}
