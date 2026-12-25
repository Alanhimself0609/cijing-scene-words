import dns from "node:dns/promises";
import net from "node:net";
import { AiError } from "./errors.js";
/**
 * BYOK 地址安全校验（SSRF）。
 * 用户会自己填 Base URL，服务端替他去请求，所以必须在发请求前拦住：
 * 生产环境只允许 https；任何环境都不允许把请求打向回环、私网、链路本地与云元数据地址。
 * 仅本地开发（NODE_ENV !== production）额外允许 http://localhost 与 127.0.0.1，方便接本机 Ollama。
 */
const V4_RANGES = [
    ["0.0.0.0", 8],
    ["10.0.0.0", 8],
    ["100.64.0.0", 10],
    ["127.0.0.0", 8],
    ["169.254.0.0", 16],
    ["172.16.0.0", 12],
    ["192.0.2.0", 24],
    ["192.168.0.0", 16],
    ["198.18.0.0", 15],
    ["224.0.0.0", 4],
    ["240.0.0.0", 4],
];
function v4ToInt(ip) {
    const parts = ip.split(".");
    if (parts.length !== 4)
        return null;
    let value = 0;
    for (const p of parts) {
        const n = Number(p);
        if (!Number.isInteger(n) || n < 0 || n > 255)
            return null;
        value = value * 256 + n;
    }
    return value;
}
function inV4Range(ip, base, bits) {
    const a = v4ToInt(ip);
    const b = v4ToInt(base);
    if (a === null || b === null)
        return false;
    const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
    return ((a & mask) >>> 0) === ((b & mask) >>> 0);
}
function isBlockedV4(ip) {
    return V4_RANGES.some(([base, bits]) => inV4Range(ip, base, bits));
}
/** IPv6：回环 / 未指定 / ULA / 链路本地 / IPv4 映射地址都要拦 */
function isBlockedV6(rawIp) {
    const ip = rawIp.toLowerCase().split("%")[0];
    if (ip === "::" || ip === "::1")
        return true;
    const mapped = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/.exec(ip);
    if (mapped)
        return isBlockedV4(mapped[1]);
    if (/^f[cd]/i.test(ip))
        return true; // fc00::/7
    if (/^fe[89ab]/i.test(ip))
        return true; // fe80::/10
    if (/^ff/i.test(ip))
        return true; // 组播
    return false;
}
export function isBlockedAddress(ip) {
    const family = net.isIP(ip);
    if (family === 4)
        return isBlockedV4(ip);
    if (family === 6)
        return isBlockedV6(ip);
    return true;
}
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
/** 校验一个用户提供的 URL 是否可以安全地由服务端发起请求 */
export async function assertSafeUrl(raw) {
    let url;
    try {
        url = new URL(raw);
    }
    catch {
        throw new AiError("AI_CONFIG_INVALID", "接口地址格式不正确，请填写完整的 https:// 地址", 400, false);
    }
    const isProd = process.env.NODE_ENV === "production";
    const host = url.hostname.toLowerCase();
    const isLocalHost = LOCAL_HOSTS.has(host);
    if (url.protocol === "https:") {
        // 继续往下做 IP 校验
    }
    else if (url.protocol === "http:") {
        if (isProd) {
            throw new AiError("AI_CONFIG_INVALID", "线上环境只允许 https:// 接口地址；如需本机调试请在本地运行", 400, false);
        }
        if (!isLocalHost) {
            throw new AiError("AI_CONFIG_INVALID", "本地开发只允许 http://localhost 或 http://127.0.0.1，其它域名必须用 https", 400, false);
        }
    }
    else {
        throw new AiError("AI_CONFIG_INVALID", "接口地址只支持 http(s)，其它协议一律拒绝", 400, false);
    }
    if (isLocalHost) {
        if (isProd)
            throw new AiError("AI_CONFIG_INVALID", "线上环境不允许访问本机地址", 400, false);
        // 本地开发只开一个窄口子：http://localhost / 127.0.0.1（接本机 Ollama）；
        // 非 http 的本机地址一律拒绝，避免把回环当成普通公网域名使用。
        if (url.protocol !== "http:") {
            throw new AiError("AI_CONFIG_INVALID", "本机地址只允许在本地开发用 http 接入，https 请填写真实服务商域名", 400, false);
        }
        return url;
    }
    const literal = net.isIP(host) ? host : null;
    if (literal) {
        if (isBlockedAddress(literal)) {
            throw new AiError("AI_CONFIG_INVALID", "接口地址指向内网/本机/云元数据地址，已拒绝请求", 400, false);
        }
        return url;
    }
    let addresses;
    try {
        addresses = await dns.lookup(host, { all: true, verbatim: true });
    }
    catch {
        throw new AiError("AI_CONFIG_INVALID", `接口域名解析失败：${host}`, 400, false);
    }
    if (!addresses.length)
        throw new AiError("AI_CONFIG_INVALID", `接口域名没有解析结果：${host}`, 400, false);
    const blocked = addresses.find((a) => isBlockedAddress(a.address));
    if (blocked) {
        throw new AiError("AI_CONFIG_INVALID", `接口域名解析到内网地址（${blocked.address}），已拒绝请求`, 400, false);
    }
    return url;
}
/**
 * 带校验的 fetch：先过 SSRF 校验，再禁止跨域重定向，
 * 避免 Authorization 头被 3xx 带去别的域名。
 */
export async function guardedFetch(url, init = {}) {
    const safe = await assertSafeUrl(url);
    return fetch(safe.toString(), { ...init, redirect: "error" });
}
/** 下载模型返回的图片：不带任何密钥，但仍拒绝内网地址与非法协议 */
export async function downloadRemote(url, timeoutMs) {
    const safe = await assertSafeUrl(url);
    return fetch(safe.toString(), { redirect: "follow", signal: AbortSignal.timeout(timeoutMs) });
}
