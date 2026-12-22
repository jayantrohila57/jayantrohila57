import type { SearchEntry } from "./search-index";

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchSite(entries: readonly SearchEntry[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return entries;
  const tokens = phrase.split(" ");
  return entries
    .flatMap((entry) => {
      const label = normalize(entry.label);
      const context = normalize(
        [
          entry.context,
          entry.category,
          entry.subcategory,
          entry.href,
          ...(entry.keywords ?? []),
        ].join(" "),
      );
      const summary = normalize(entry.description);
      const text = normalize(entry.text ?? "");
      if (
        !tokens.every((word) =>
          [label, context, summary, text].some((field) => field.includes(word)),
        )
      )
        return [];
      const rank =
        (label === phrase ? 80 : label.includes(phrase) ? 28 : 0) +
        tokens.reduce(
          (score, word) =>
            score +
            (label.includes(word)
              ? 10
              : context.includes(word)
                ? 5
                : summary.includes(word)
                  ? 3
                  : 1),
          0,
        );
      return [{ entry, rank }];
    })
    .sort((a, b) => b.rank - a.rank)
    .map(({ entry }) => entry);
}

export function searchSummary(entry: SearchEntry, query: string) {
  const plain = (value: string) =>
    value
      .replace(/\[([^\]]+)\]\([^)]+\)/gu, "$1")
      .replace(/[`*_]/gu, "")
      .replace(/\s+/gu, " ")
      .trim();
  const body = plain(entry.text ?? "");
  const term = query.trim().toLowerCase();
  const position = term.length > 2 ? body.toLowerCase().indexOf(term) : -1;
  const start = Math.max(0, position - 26);
  const summary =
    position >= 0
      ? `${start ? "…" : ""}${body.slice(start, start + 160)}${body.length > start + 160 ? "…" : ""}`
      : plain(entry.description);
  return [entry.context, summary].filter(Boolean).join(" · ");
}
