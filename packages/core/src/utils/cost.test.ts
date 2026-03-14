import { describe, expect, it } from "vitest";

import { estimateCost } from "./cost";

describe("estimateCost", () => {
  it("returns token and cost breakdown", () => {
    const result = estimateCost("gpt-4o-mini", "hello world", "done");

    expect(result.tokens).toBeGreaterThan(0);
    expect(result.estimatedCostUsd).toBeGreaterThanOrEqual(0);
  });
});
