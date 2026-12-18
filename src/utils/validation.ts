interface IDecimalRatingValidation {
  valid: boolean;
  value: number | null;
  error?: string;
}

const DECIMAL_RATING_PATTERN = /^\d{1,2}(\.\d{1,2})?$/;

function parseDecimalRating(raw: string): IDecimalRatingValidation {
  const trimmed = raw.trim().replace(",", ".");
  if (!trimmed) {
    return { valid: true, value: null };
  }

  if (!DECIMAL_RATING_PATTERN.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Ingresa un número válido con máximo dos decimales (ej. 8.50).",
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > 10) {
    return {
      valid: false,
      value: null,
      error: "La calificación debe estar entre 1 y 10.",
    };
  }

  const normalized = Math.round(parsed * 100) / 100;
  return { valid: true, value: normalized };
}

export { parseDecimalRating };
export type { IDecimalRatingValidation };
