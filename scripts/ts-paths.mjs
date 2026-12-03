// Lets plain Node (type stripping) run scripts that import app code: maps the tsconfig
// aliases (@/ → src/, @content/ → content/) and resolves extensionless .ts imports.
// Used via `node --import ./scripts/ts-paths.mjs`; no extra dependency.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const aliases = [
  ["@/", new URL("src/", root)],
  ["@content/", new URL("content/", root)],
];

/** The .ts file a specifier points to (as-is, + ".ts", or "/index.ts"), or undefined. */
function tsFile(url) {
  const path = fileURLToPath(url);
  for (const candidate of [path, `${path}.ts`, `${path}/index.ts`]) {
    if (candidate.endsWith(".ts") && existsSync(candidate)) return pathToFileURL(candidate).href;
  }
  return undefined;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    const alias = aliases.find(([prefix]) => specifier.startsWith(prefix));
    if (alias) {
      const target = new URL(specifier.slice(alias[0].length), alias[1]).href;
      return nextResolve(tsFile(target) ?? target, context);
    }
    // Only our TypeScript sources use extensionless relative imports; leave node_modules alone.
    if (/^\.\.?\//.test(specifier) && context.parentURL?.endsWith(".ts")) {
      const target = tsFile(new URL(specifier, context.parentURL).href);
      if (target) return nextResolve(target, context);
    }
    return nextResolve(specifier, context);
  },
});
