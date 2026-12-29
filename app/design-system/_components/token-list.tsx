import type { ReactNode } from "react";
import { Glow } from "@/components/ui/glow";
import { Panel } from "@/components/ui/panel";
import { readTokens } from "./read-tokens";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-semibold">{title}</h3>
      <ul className="flex flex-wrap items-end gap-6">{children}</ul>
    </div>
  );
}

function Label({ name, value }: { name: string; value?: string }) {
  return (
    <p className="text-caption">
      <span className="font-semibold">{name}</span>
      {value && <span className="block text-ink-muted">{value}</span>}
    </p>
  );
}

export function TokenList() {
  const tokens = readTokens();
  const textSizes = tokens
    .group("text-")
    .filter(({ name }) => !name.includes("--"));

  return (
    <Panel id="tokens" title="TOKENS" className="scroll-mt-6 gap-8">
      <Group title="Colors">
        {tokens.group("color-").map(({ name, value }) => (
          <li key={name} className="flex w-28 flex-col gap-2">
            <span
              className="h-14 rounded-lg border border-line"
              style={{ background: `var(--${name})` }}
            />
            <Label
              name={name.replace("color-", "")}
              value={value.startsWith("#") ? value.toUpperCase() : "mixed"}
            />
          </li>
        ))}
      </Group>

      <Group title="Text sizes">
        {textSizes.map(({ name, value }) => (
          <li key={name} className="flex flex-col gap-2">
            <span
              className="font-display"
              style={{
                fontSize: `var(--${name})`,
                lineHeight: `var(--${name}--line-height)`,
                fontWeight: `var(--${name}--font-weight, 400)`,
              }}
            >
              AdMuse
            </span>
            <Label
              name={name.replace("text-", "")}
              value={`${parseFloat(value) * 16} px`}
            />
          </li>
        ))}
      </Group>

      <Group title="Radii">
        {tokens.group("radius-").map(({ name, value }) => (
          <li key={name} className="flex flex-col gap-2">
            <span
              className="h-16 w-24 border border-line-strong"
              style={{ borderRadius: `var(--${name})` }}
            />
            <Label name={name.replace("radius-", "")} value={value} />
          </li>
        ))}
      </Group>

      <Group title="Control heights">
        {tokens.group("spacing-control").map(({ name, value }) => (
          <li key={name} className="flex flex-col gap-2">
            <span
              className="w-24 rounded-full border border-line-strong"
              style={{ height: `var(--${name})` }}
            />
            <Label name={name.replace("spacing-", "")} value={value} />
          </li>
        ))}
      </Group>

      <Group title="Strokes">
        {tokens.group("stroke-width-").map(({ name, value }) => (
          <li key={name} className="flex flex-col gap-2">
            <span
              className="w-24 bg-ink"
              style={{ height: `var(--${name})` }}
            />
            <Label name={name.replace("stroke-width-", "")} value={value} />
          </li>
        ))}
      </Group>

      <Group title="Glows">
        <li className="flex flex-col gap-2">
          <span className="inline-flex h-44 w-36 items-center justify-center">
            <Glow />
          </span>
          <Label name="glow-streak" />
        </li>
        <li className="flex flex-col gap-2">
          <Glow variant="line" />
          <Label name="glow-line" />
        </li>
      </Group>
    </Panel>
  );
}
