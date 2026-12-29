import { Barcode } from "@/components/ui/barcode";
import { CornerFrame } from "@/components/ui/corner-frame";
import { Glow } from "@/components/ui/glow";
import { Photo } from "@/components/ui/photo";
import { photo } from "./photos";

const links = ["Components", "Tokens", "Patterns", "Guidelines"];

export function Hero() {
  return (
    <CornerFrame className="grid items-center gap-6 px-6 py-8 lg:grid-cols-2 wide:h-65 wide:grid-cols-[1fr_446px_200px] wide:gap-14 wide:px-0 wide:py-0">
      <div className="relative py-2 wide:pl-28">
        <svg
          aria-hidden
          viewBox="0 0 370 290"
          className="absolute top-1/2 left-5 hidden h-72 -translate-y-1/2 fill-none stroke-line/50 wide:block"
        >
          <circle cx="150" cy="145" r="143" />
          <path d="M40 290 330 0" />
        </svg>
        <Glow className="absolute top-3 left-11 hidden wide:block" />
        <Glow className="absolute -top-6 right-6 wide:-top-2 wide:right-20" />
        <h1 className="relative font-display text-hero-phone wide:text-hero">
          DESIGN
          <br />
          SYSTEM
        </h1>
        <p className="relative mt-2 font-display text-caption tracking-wide sm:text-lead whitespace-nowrap">
          THE VISUAL LANGUAGE OF ADMUSE
        </p>
      </div>
      <Photo
        src={photo("portrait.jpg")}
        alt="Woman with closed eyes wearing a clear visor"
        sizes="(min-width: 64rem) 480px, 100vw"
        size="xl"
        priority
        className="aspect-[446/247] w-full"
      />
      <nav aria-label="On this page" className="font-display">
        <ul className="grid grid-cols-2 gap-x-6 wide:grid-cols-1 wide:gap-y-2">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="inline-flex min-h-control-md items-center rounded-xs underline-offset-4 wide:min-h-0 hov:underline foc:focus-ring"
              >
                {link.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>
        <Glow variant="line" className="mt-4" />
      </nav>
      <Barcode
        direction="vertical"
        className="absolute top-1/2 right-2 hidden h-44 w-5 -translate-y-1/2 wide:block"
      />
    </CornerFrame>
  );
}
