# src/lib/rate-limiter/index.ts

- RateLimitEntry · interface · L1-L4 — interface RateLimitEntry
- RateLimiterConfig · interface · L6-L9 — interface RateLimiterConfig
- RateLimiter · class · L11-L63 — class RateLimiter
- constructor · method · L15-L17 — constructor(config: RateLimiterConfig)
- check · method · L19-L49 — check(key: string): { allowed: boolean; remaining: number; resetIn: number }
- reset · method · L51-L53 — reset(key: string): void
- cleanup · method · L55-L62 — cleanup(): void
