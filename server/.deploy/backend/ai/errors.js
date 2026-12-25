/** AI 管线统一错误：code 直接映射到前端可读的失败态 */
export class AiError extends Error {
    code;
    status;
    retryable;
    constructor(code, message, status = 400, retryable = false) {
        super(message);
        this.code = code;
        this.status = status;
        this.retryable = retryable;
    }
}
export function asAiError(err) {
    if (err instanceof AiError)
        return err;
    return new AiError("PROVIDER_FAILED", err instanceof Error ? err.message : String(err), 502, true);
}
