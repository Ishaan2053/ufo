import { describe, expect, test } from "vitest";
import { toASCII } from "../src/punycode";
import toAsciiTests from "./fixture/toascii.json";

const ignoredTests = new Set(["a­b", "a%C2%ADb"]);

describe("punycode (toASCII)", () => {
  const tests = toAsciiTests
    .splice(1)
    .filter((t) => t.output && !ignoredTests.has(t.input));

  for (const t of tests) {
    test(t.input + (t.comment ? ": " + t.comment : ""), () => {
      expect(toASCII(t.input)).toBe(t.output);
    });
  }
});

describe("punycode (toASCII) overflow handling", () => {
  test("encodes delta exactly at the overflow boundary", () => {
    // 2047 basic chars + U+10007F: (0x10007F - 128) * 2048 + 2047 === 2 ** 31 - 1
    const input = "a".repeat(2047) + String.fromCodePoint(0x10_00_7f);
    const output = toASCII(input);
    expect(output.startsWith("xn--" + "a".repeat(2047) + "-")).toBe(true);
    expect(output.slice(4 + 2048)).toBe("w416146o");
  });

  test("throws when the first delta overflows", () => {
    const input = String.fromCodePoint(0x10_ff_ff) + "a".repeat(2100);
    expect(() => toASCII(input)).toThrow(new RangeError("Overflow Error"));
  });

  test("throws when a later delta overflows", () => {
    // second round: i = 1, a = 2048, delta = 2 ** 20 > (2 ** 31 - 2) / 2048
    const input =
      String.fromCodePoint(0x10_00_81) + "a".repeat(2046) + "\u0080";
    expect(() => toASCII(input)).toThrow(new RangeError("Overflow Error"));
  });
});
