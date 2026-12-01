# src/app/riwayat/RiwayatClient.tsx

- RekapItem · interface · L11-L16 — interface RekapItem
- TransaksiItem · interface · L18-L23 — interface TransaksiItem
- KasirSesi · interface · L25-L45 — interface KasirSesi
- RiwayatClientProps · interface · L47-L51 — interface RiwayatClientProps
- RiwayatClient · function · L53-L136 — function RiwayatClient({ initialKasirSesis, initialStartDate, initialEndDate }: RiwayatClientProps)
- LaporanCard · function · L138-L446 — function LaporanCard({ sesi, printerWidth }: { sesi: KasirSesi; printerWidth: '58mm' | '80mm' })
- buildLaporanData · function · L149-L163 — function buildLaporanData(): LaporanData
- handlePrint · function · L165-L175 — function handlePrint()
- handlePrintThermal · function · L177-L190 — async function handlePrintThermal()
