import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads the tokens straight from globals.css, so this page can never show a
 * value the app does not use. Only the development page calls it.
 */
export function readTokens() {
  const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
  const theme = css.slice(css.indexOf("@theme"), css.indexOf("@layer base"));
  const all = [...theme.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(
    ([, name, value]) => ({ name, value: value.replace(/\s+/g, " ").trim() }),
  );

  return {
    value: (name: string) => all.find((token) => token.name === name)?.value,
    group: (prefix: string) =>
      all.filter(
        ({ name, value }) => name.startsWith(prefix) && value !== "initial",
      ),
  };
}
