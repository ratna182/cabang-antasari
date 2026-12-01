# src/lib/activity-log.ts

- ActivityDb · type · L1-L5 — type ActivityDb = { activityLog?: { create: (args: { data: { userId: string; warungId: string | null; aktivitas: string; detail: string | null } }) => Promise<unknown> } }
- recordActivity · function · L7-L21 — async function recordActivity( db: ActivityDb, data: { userId: string; warungId?: string | null; aktivitas: string; detail?: string }, )
