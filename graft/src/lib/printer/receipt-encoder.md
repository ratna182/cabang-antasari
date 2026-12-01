# src/lib/printer/receipt-encoder.ts

- ReceiptTransaction · interface · L20-L34 — interface ReceiptTransaction
- centerText · function · L36-L40 — function centerText(text: string, width: number): string
- rightText · function · L42-L45 — function rightText(text: string, width: number): string
- encodeLine · function · L47-L56 — function encodeLine(text: string, bold: boolean = true, align: 'left' | 'center' | 'right' = 'left', fontSize: 1 | 2 = 1): Uint8Array
- encodeReceipt · function · L58-L147 — function encodeReceipt( data: { transaction: ReceiptTransaction cashier: string warungNama: string | null warungAlamat?: string | null username?: string warungKode?: string | null width: '58mm' | '80mm' reprint?: boolean uangDiterima?: number kembalian?: number }, ): Uint8Array
