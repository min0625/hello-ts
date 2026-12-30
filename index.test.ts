import { describe, expect, it } from "bun:test";
import { greet } from "./index";

describe("greet", () => {
  it("should greet by name", () => {
    expect(greet("TypeScript")).toBe("Hello, TypeScript!");
  });
});
