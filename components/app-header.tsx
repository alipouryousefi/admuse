import { Bell, ChevronDown, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { cx } from "./ui/cx";
import { IconButton } from "./ui/icon-button";
import { Logo } from "./ui/logo";
import { Pill } from "./ui/pill";
import { TopNavLink } from "./ui/top-nav-link";

type AppHeaderProps = {
  links: { href: string; label: string; icon: ReactNode; selected?: boolean }[];
  credits: number;
  user: { name: string; photo?: string };
  className?: string;
};

export function AppHeader({ links, credits, user, className }: AppHeaderProps) {
  return (
    <header
      className={cx(
        "grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-3 rounded-2xl border border-line-strong px-3 py-3 md:px-4 lg:h-19 lg:grid-cols-[1fr_auto_1fr] lg:px-8 lg:py-0",
        className,
      )}
    >
      <Logo show="responsive" className="lg:ml-3" />
      <nav
        aria-label="Main"
        className="order-last col-span-full flex justify-center gap-2 lg:order-none lg:col-span-1 lg:gap-6"
      >
        {links.map(({ label, ...link }) => (
          <TopNavLink key={label} className="flex-1 lg:flex-none" {...link}>
            {label}
          </TopNavLink>
        ))}
      </nav>
      <div className="flex items-center gap-2 justify-self-end md:gap-6">
        <Pill variant="credits" icon={<Zap aria-hidden />}>
          {credits} CREDITS
        </Pill>
        <IconButton label="Notifications" shape="round">
          <Bell aria-hidden />
        </IconButton>
        <button
          type="button"
          aria-label="Account menu"
          className="inline-flex cursor-pointer items-center gap-3 rounded-full foc:focus-ring"
        >
          <Avatar name={user.name} src={user.photo} />
          <ChevronDown aria-hidden className="hidden size-6 md:block" />
        </button>
      </div>
    </header>
  );
}
