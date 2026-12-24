import type { ReactNode } from "react";
import { Mark } from "@ds";

/**
 * Returns the text with each listed phrase wrapped in Mark: facts in lilac, findings in bright yellow.
 * A phrase that is not in the text is ignored.
 */
export function withMarks(text: string, facts: string[], findings: string[] = []): ReactNode[] {
  let parts: ReactNode[] = [text];
  const all = [...findings.map((p) => [p, "result"] as const), ...facts.map((p) => [p, "fact"] as const)];
  all.forEach(([phrase, tone], n) => {
    parts = parts.flatMap((part, i) => {
      if (typeof part !== "string" || !part.includes(phrase)) return [part];
      const at = part.indexOf(phrase);
      return [part.slice(0, at), <Mark key={`${n}-${i}`} tone={tone}>{phrase}</Mark>, part.slice(at + phrase.length)];
    });
  });
  return parts;
}
