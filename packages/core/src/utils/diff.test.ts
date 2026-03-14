import { describe, expect, it } from "vitest";

import { computeTextDiff } from "./diff";

describe("computeTextDiff", () => {
  it("marks added and removed lines", () => {
    const lines = computeTextDiff("alpha\nbeta", "alpha\ngamma");

    expect(lines).toEqual([
      { kind: "unchanged", content: "alpha" },
      { kind: "removed", content: "beta" },
      { kind: "added", content: "gamma" }
    ]);
  });
});
