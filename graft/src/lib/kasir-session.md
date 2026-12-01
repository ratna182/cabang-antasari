# src/lib/kasir-session.ts

- KasirSessionDb · type · L3-L3 — type KasirSessionDb = Pick<Prisma.TransactionClient, 'kasirSesi'>
- getTodayRange · function · L5-L11 — function getTodayRange(now = new Date())
- getKasirSessionState · function · L13-L35 — async function getKasirSessionState(db: KasirSessionDb, warungId: string, kasirId: string, now = new Date())
