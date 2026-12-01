# src/lib/session.ts

- SessionUser · interface · L3-L11 — interface SessionUser
- getSessionSecret · function · L13-L23 — function getSessionSecret(): string
- getCookieNameForRole · function · L31-L33 — function getCookieNameForRole(role: string): string
- encodeSession · function · L35-L40 — function encodeSession(data: SessionUser): string
- decodeSession · function · L42-L55 — function decodeSession(token: string): SessionUser | null
- decodeSessionToken · function · L57-L59 — function decodeSessionToken(token: string): SessionUser | null
- getSession · function · L62-L96 — async function getSession(): Promise<SessionUser | null>
- decode · function · L68-L68 — decode = (value: string | null)
- getSessionByRole · function · L99-L105 — async function getSessionByRole(role: 'OWNER' | 'KASIR'): Promise<SessionUser | null>
- createSession · function · L107-L109 — async function createSession(user: SessionUser): Promise<string>
- getSessionCookieName · function · L111-L114 — function getSessionCookieName(role?: string): string
- encodeSessionToken · function · L116-L118 — function encodeSessionToken(user: SessionUser): string
- requireAuth · function · L120-L126 — async function requireAuth(): Promise<SessionUser>
- verifyTenantAccess · function · L128-L131 — async function verifyTenantAccess(warungId: string): Promise<boolean>
