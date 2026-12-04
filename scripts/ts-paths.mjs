import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const aliases = [
  ["@/", new URL("src/", root)],
  ["@content/", new URL("content/", root)],
];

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
    if (/^\.\.?\//.test(specifier) && context.parentURL?.endsWith(".ts")) {
      const target = tsFile(new URL(specifier, context.parentURL).href);
      if (target) return nextResolve(target, context);
    }
    return nextResolve(specifier, context);
  },
});
