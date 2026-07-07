const SITEVERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';
const DEFAULT_MIN_SCORE = 0.5;

export interface RecaptchaResult {
  success: boolean;
  score?: number;
  error?: string;
  skipped?: boolean;
}

/**
 * Verifies a Google reCAPTCHA v3 token server-side.
 *
 * If RECAPTCHA_SECRET_KEY is not configured, verification is skipped (fail-open)
 * so local/dev environments without keys keep working. Set the key in production
 * to actually enforce the check.
 */
export async function verifyRecaptcha(
  token: string | null | undefined,
  expectedAction?: string
): Promise<RecaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;

  if (!secret) {
    console.warn('[reCAPTCHA] RECAPTCHA_SECRET_KEY not set — skipping verification');
    return { success: true, skipped: true };
  }

  if (!token) {
    return { success: false, error: 'missing-token' };
  }

  try {
    const params = new URLSearchParams({ secret, response: token });
    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });

    const data = (await res.json()) as {
      success: boolean;
      score?: number;
      action?: string;
      'error-codes'?: string[];
    };

    if (!data.success) {
      return { success: false, error: (data['error-codes'] || []).join(', ') || 'verification-failed' };
    }

    if (expectedAction && data.action && data.action !== expectedAction) {
      return { success: false, score: data.score, error: 'action-mismatch' };
    }

    const minScore = Number(process.env.RECAPTCHA_MIN_SCORE ?? DEFAULT_MIN_SCORE);
    if (typeof data.score === 'number' && data.score < minScore) {
      return { success: false, score: data.score, error: 'low-score' };
    }

    return { success: true, score: data.score };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { success: false, error: `request-failed: ${message}` };
  }
}
