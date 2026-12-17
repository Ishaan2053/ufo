import { describe, expect, test } from "vitest";
import { withoutBase } from "../src";

describe("withoutBase (slashes inside the query)", () => {
  const tests = [
    // Only leading slashes are collapsed, the query must be left untouched
    { base: "/api", input: "/api?to=/home", out: "/?to=/home" },
    {
      base: "/api/",
      input: "/api?url=https://test.com/a",
      out: "/?url=https://test.com/a",
    },
  ];

  for (const t of tests) {
    test(JSON.stringify(t.input) + "-" + JSON.stringify(t.base), () => {
      expect(withoutBase(t.input, t.base)).toBe(t.out);
    });
  }
});
