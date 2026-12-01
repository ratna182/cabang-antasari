# src/lib/printer/laporan-encoder.ts

- LaporanRekapItem · interface · L15-L20 — interface LaporanRekapItem
- LaporanTransaksi · interface · L22-L27 — interface LaporanTransaksi
- LaporanAktivitasKasir · interface · L29-L34 — interface LaporanAktivitasKasir
- LaporanData · interface · L36-L48 — interface LaporanData
- centerText · function · L50-L54 — function centerText(text: string, width: number): string
- encodeLine · function · L56-L65 — function encodeLine(text: string, bold: boolean = true, align: 'left' | 'center' | 'right' = 'left', fontSize: 1 | 2 = 1): Uint8Array
- encodeLaporan · function · L67-L191 — function encodeLaporan( data: LaporanData, cashierName: string, warungAlamat: string | null, width: '58mm' | '80mm', kasirSesi?: { ditutupPada: string; ditutupOleh: string } | null, ): Uint8Array
