export type ScorePayload = { gameSlug: string; value: number };

export type ScoreValidation =
  | { success: true; data: ScorePayload }
  | { success: false; error: string };

export function validateScorePayload(input: unknown): ScoreValidation {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { success: false, error: "Invalid JSON body" };
  }

  const data = input as Record<string, unknown>;
  if (typeof data.gameSlug !== "string" || !/^[a-z0-9-]{2,40}$/.test(data.gameSlug)) {
    return { success: false, error: "Invalid gameSlug" };
  }

  if (
    typeof data.value !== "number" ||
    !Number.isSafeInteger(data.value) ||
    data.value < 0 ||
    data.value > 1_000_000
  ) {
    return {
      success: false,
      error: "Score must be a whole number between 0 and 1,000,000",
    };
  }

  return { success: true, data: { gameSlug: data.gameSlug, value: data.value } };
}
