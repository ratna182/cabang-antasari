# src/app/menu/MenuManager.tsx

- Category · interface · L6-L12 — interface Category
- MenuItem · interface · L14-L21 — interface MenuItem
- MenuManager · function · L23-L396 — function MenuManager()
- loadAll · function · L42-L67 — async function loadAll()
- handleSyncMenus · function · L71-L87 — async function handleSyncMenus()
- showFeedback · function · L89-L92 — function showFeedback(type: 'success' | 'error', message: string)
- openAddCat · function · L96-L96 — function openAddCat()
- openEditCat · function · L97-L97 — function openEditCat(cat: Category)
- saveCat · function · L99-L123 — async function saveCat()
- deleteCat · function · L125-L137 — async function deleteCat(cat: Category)
- moveCat · function · L139-L149 — async function moveCat(cat: Category, direction: 'up' | 'down')
- openAddMenu · function · L153-L158 — function openAddMenu(categoryId: string)
- openEditMenu · function · L160-L165 — function openEditMenu(menu: MenuItem)
- saveMenu · function · L167-L191 — async function saveMenu(e: React.FormEvent)
- toggleMenuStatus · function · L193-L200 — async function toggleMenuStatus(menu: MenuItem)
- deleteMenu · function · L202-L212 — async function deleteMenu(menu: MenuItem)
- moveMenu · function · L214-L225 — async function moveMenu(menu: MenuItem, direction: 'up' | 'down')
