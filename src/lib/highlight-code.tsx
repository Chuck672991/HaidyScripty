import type { ReactNode } from "react";

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "let",
  "var",
  "await",
  "console",
  "export",
  "function",
  "return",
  "if",
  "else",
  "for",
  "of",
  "new",
]);

const TOKEN_PATTERN = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b([A-Za-z_$][A-Za-z0-9_$]*)\b/g;

/**
 * Minimal, dependency-free token highlighter for the one fixed snippet
 * shown in the homepage's proof band. Deliberately not a real
 * tokenizer/parser, and not shared with `CodePreview` (which stays plain
 * on script detail pages) — this exists for exactly one known, short,
 * static excerpt, so pulling in a real syntax-highlighting library would
 * be more machinery than the job needs.
 *
 * Color rule: keywords -> Vice Cyan, string literals -> Miami Peach,
 * except the FIRST string literal encountered, which gets Sunset Pink —
 * a single deliberate accent, not a second color role for strings.
 */
export function highlightCode(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let usedPink = false;
  let key = 0;
  let match: RegExpExecArray | null;

  TOKEN_PATTERN.lastIndex = 0;
  while ((match = TOKEN_PATTERN.exec(code))) {
    const [full, stringLiteral, word] = match;

    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }

    if (stringLiteral) {
      const colorClass = usedPink ? "text-accent-peach" : "text-accent-signal";
      usedPink = true;
      nodes.push(
        <span key={key++} className={colorClass}>
          {stringLiteral}
        </span>,
      );
    } else if (word && KEYWORDS.has(word)) {
      nodes.push(
        <span key={key++} className="text-accent-link">
          {word}
        </span>,
      );
    } else {
      nodes.push(full);
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}
