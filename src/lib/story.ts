/**
 * Inside the immersive museum the future is told as lived history, by the AI that comes from it:
 * the "in this scenario" framing of speculative records is taken out there (the text pages keep it).
 */
const prefixes: [RegExp, string][] = [
  [/^In this scenario,\s*/u, ""],
  [/^In this imagined (\d{4}),\s*/u, "In $1, "],
  [/^Dans ce scénario,\s*/u, ""],
  [/^Dans ce (\d{4}) imaginé,\s*/u, "En $1, "],
];
const inline: [RegExp, string][] = [
  [/\bthis scenario\b/gu, "this future"],
  [/\bce scénario\b/gu, "cet avenir"],
];

const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1);

export function asLived(text: string): string {
  let out = text;
  for (const [pattern, replacement] of prefixes) {
    if (!pattern.test(out)) continue;
    out = capitalize(out.replace(pattern, replacement));
    break;
  }
  for (const [pattern, replacement] of inline) out = out.replace(pattern, replacement);
  return out;
}
