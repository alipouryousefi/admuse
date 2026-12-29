import { Box, Tag } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppHeader } from "@/components/app-header";
import { Hero } from "./_components/hero";
import {
  ComponentsRow,
  FoundationsRow,
  PatternsRow,
} from "./_components/overview";
import { photo } from "./_components/photos";
import { States } from "./_components/states";
import { TokenList } from "./_components/token-list";

export const metadata: Metadata = {
  title: "Design system · AdMuse",
  robots: { index: false },
};

/** Development only. Compare it with prompts/prompt-assets/admuse-design-system.png. */
export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <div className="mx-auto flex w-full max-w-360 flex-col gap-6 p-4 md:p-6">
      <AppHeader
        links={[
          { href: "#components", label: "STUDIO", icon: <Box aria-hidden /> },
          {
            href: "#patterns",
            label: "PRICING",
            icon: <Tag aria-hidden className="rotate-90" />,
            selected: true,
          },
        ]}
        credits={240}
        user={{ name: "Ad Muse", photo: photo("avatar.jpg") }}
      />
      <main className="flex flex-col gap-6">
        <Hero />
        <FoundationsRow />
        <ComponentsRow />
        <PatternsRow />
        <States />
        <TokenList />
      </main>
    </div>
  );
}
