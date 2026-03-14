import type { VersionDiffLine } from "@promptforge/types";

export function computeTextDiff(previous: string, current: string): VersionDiffLine[] {
  const a = previous.split("\n");
  const b = current.split("\n");
  const lcs = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));

  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const lines: VersionDiffLine[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      lines.push({ kind: "unchanged", content: a[i] });
      i += 1;
      j += 1;
      continue;
    }

    if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      lines.push({ kind: "removed", content: a[i] });
      i += 1;
    } else {
      lines.push({ kind: "added", content: b[j] });
      j += 1;
    }
  }

  while (i < a.length) {
    lines.push({ kind: "removed", content: a[i] });
    i += 1;
  }

  while (j < b.length) {
    lines.push({ kind: "added", content: b[j] });
    j += 1;
  }

  return lines;
}
