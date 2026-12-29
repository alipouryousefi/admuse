import Image from "next/image";
import { cx } from "./cx";

type AvatarProps = {
  name: string;
  /** Without a source, the initials are shown. */
  src?: string;
  className?: string;
};

export function Avatar({ name, src, className }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span
      role="img"
      aria-label={name}
      className={cx(
        "relative inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mint font-display text-small font-medium md:size-14",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="56px" className="object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}
