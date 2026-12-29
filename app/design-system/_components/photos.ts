import { existsSync } from "node:fs";
import { join } from "node:path";

/** Returns the photo's URL once the file is in public/design-system. */
export function photo(file: string) {
  const path = `/design-system/${file}`;
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}
