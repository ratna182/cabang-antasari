# src/lib/auth.ts

- AuthContext · interface · L5-L8 — interface AuthContext
- Role · type · L10-L10 — type Role = 'OWNER' | 'KASIR'
- getAuthContext · function · L15-L36 — function getAuthContext(request: NextRequest): AuthContext | null
- hasRole · function · L41-L43 — function hasRole(context: AuthContext | null, role: Role): boolean
- isOwner · function · L48-L50 — function isOwner(context: AuthContext | null): boolean
- isKasir · function · L55-L57 — function isKasir(context: AuthContext | null): boolean
- hasWarungAccess · function · L62-L68 — function hasWarungAccess(context: AuthContext | null, warungId: string): boolean
- unauthorized · function · L73-L78 — function unauthorized(message = 'Unauthorized')
- forbidden · function · L83-L88 — function forbidden(message = 'Forbidden')
- requireRole · function · L93-L97 — function requireRole(context: AuthContext | null, role: Role): NextResponse | null
- requireKasirAccess · function · L100-L110 — async function requireKasirAccess(context: AuthContext | null): Promise<NextResponse | null>
- getKasirWarungId · function · L112-L117 — async function getKasirWarungId(context: AuthContext | null)
- requireWarungAccess · function · L122-L126 — function requireWarungAccess(context: AuthContext | null, warungId: string): NextResponse | null
