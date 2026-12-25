/** AI 管线统一错误：code 直接映射到前端可读的失败态 */
export class AiError extends Error {
  code: AiErrorCode;
  status: number;
  retryable: boolean;
  constructor(code: AiErrorCode, message: string, status = 400, retryable = false) {
    super(message);
    this.code = code;
    this.status = status;
    this.retryable = retryable;
  }
}

export type AiErrorCode =
  | "AI_NOT_CONFIGURED"
  | "AI_CONFIG_INVALID"
  | "INVALID_INPUT"
  | "NEED_CLARIFY"
  | "CONTENT_BLOCKED"
  | "DRAFT_NOT_FOUND"
  | "EMPTY_WORDBANK"
  | "PROVIDER_FAILED"
  | "PROVIDER_TIMEOUT"
  | "IMAGE_REJECTED"
  | "VISION_UNSUPPORTED"
  | "JOB_CONFLICT"
  | "JOB_NOT_FOUND"
  | "TOO_MANY_ATTEMPTS";

export function asAiError(err: unknown): AiError {
  if (err instanceof AiError) return err;
  return new AiError("PROVIDER_FAILED", err instanceof Error ? err.message : String(err), 502, true);
}
