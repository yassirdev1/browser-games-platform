import { describe, expect, it } from "vitest";
import { validateScorePayload } from "../src/lib/score-validation";

describe("validateScorePayload", () => {
  it("accepts a valid score payload", () => {
    expect(validateScorePayload({ gameSlug: "pong-pro", value: 42 })).toEqual({
      success: true,
      data: { gameSlug: "pong-pro", value: 42 },
    });
  });

  it("rejects payloads with missing required fields", () => {
    expect(validateScorePayload({ gameSlug: "pong-pro" })).toMatchObject({
      success: false,
      error: "Score must be a whole number between 0 and 1,000,000",
    });
  });

  it("rejects malformed game slugs", () => {
    expect(validateScorePayload({ gameSlug: "Pong Pro!", value: 10 })).toMatchObject({
      success: false,
      error: "Invalid gameSlug",
    });
  });

  it("rejects negative scores", () => {
    expect(validateScorePayload({ gameSlug: "tic-tac-toe", value: -1 })).toMatchObject({
      success: false,
      error: "Score must be a whole number between 0 and 1,000,000",
    });
  });
});
