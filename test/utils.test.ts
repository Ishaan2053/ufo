import { describe, expect, test } from "vitest";
import { withBase } from "../src";

describe("withBase with query directly after base", () => {
  const tests = [
    { base: "/api", input: "/api?test", out: "/api?test" },
    { base: "/api/", input: "/api?foo=bar", out: "/api?foo=bar" },
    { base: "/admin", input: "/admin?tab=1#top", out: "/admin?tab=1#top" },
  ];

  for (const t of tests) {
    test(JSON.stringify(t.base) + " + " + JSON.stringify(t.input), () => {
      expect(withBase(t.input, t.base)).toBe(t.out);
    });
  }
});
