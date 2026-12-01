# src/lib/menu-sync.ts

- SharedCategory · type · L3-L7 — type SharedCategory = { nama: string sortOrder: number isAktif: boolean }
- SharedMenu · type · L9-L15 — type SharedMenu = { nama: string harga: number isAktif: boolean sortOrder: number categoryName: string }
- getMasterWarungId · function · L17-L20 — async function getMasterWarungId(): Promise<string | null>
- getSharedCategories · function · L22-L28 — async function getSharedCategories(masterId: string): Promise<SharedCategory[]>
- getSharedMenus · function · L30-L42 — async function getSharedMenus(masterId: string): Promise<SharedMenu[]>
- syncWarungCategories · function · L44-L59 — async function syncWarungCategories(warungId: string)
- syncWarungMenus · function · L61-L122 — async function syncWarungMenus(warungId: string, overwrite = false)
- syncMenusAcrossWarungs · function · L124-L137 — async function syncMenusAcrossWarungs()
