import type { PrinterConfig } from './types'
import { CHAR_WIDTHS } from './types'
import {
  initPrinter,
  feedAndCut,
  setText,
  setAlign,
  setBold,
  setFontSize,
  setLineSpacing,
  compose,
  padRight,
  drawLine,
  formatRupiah,
  setCharset,
  setCodePage,
  setPrintDensity,
} from './escpos'

export interface ReceiptTransaction {
  id: string
  nomorMeja: string
  total: number
  createdAt: string
  metodePembayaran?: string | null
  items: Array<{
    namaMenu: string
    hargaSatuan: number
    diskonSatuan?: number
    catatan?: string | null
    qty: number
    subtotal: number
  }>
}

function centerText(text: string, width: number): string {
  if (text.length >= width) return text.slice(0, width)
  const pad = Math.floor((width - text.length) / 2)
  return ' '.repeat(pad) + text
}

function rightText(text: string, width: number): string {
  if (text.length >= width) return text.slice(0, width)
  return ' '.repeat(width - text.length) + text
}

function encodeLine(text: string, bold: boolean = true, align: 'left' | 'center' | 'right' = 'left', fontSize: 1 | 2 = 1): Uint8Array {
  const parts: Uint8Array[] = []
  parts.push(setBold(bold))
  if (align !== 'left') parts.push(setAlign(align))
  if (fontSize > 1) parts.push(setFontSize(fontSize, fontSize))
  parts.push(setText(text + '\n'))
  if (fontSize > 1) parts.push(setFontSize(1, 1))
  if (align !== 'left') parts.push(setAlign('left'))
  return compose(...parts)
}

export function encodeReceipt(
  data: {
    transaction: ReceiptTransaction
    cashier: string
    warungNama: string | null
    warungAlamat?: string | null
    username?: string
    warungKode?: string | null
    width: '58mm' | '80mm'
    reprint?: boolean
    uangDiterima?: number
    kembalian?: number
  },
): Uint8Array {
  const w = CHAR_WIDTHS[data.width]
  const t = data.transaction
  const parts: Uint8Array[] = []

  // Initialize printer with better compatibility settings
  parts.push(initPrinter())
  parts.push(setCharset(0)) // USA character set
  parts.push(setCodePage(0)) // CP437 code page
  parts.push(setPrintDensity(7)) // Default density
  parts.push(setLineSpacing(20))
  parts.push(setFontSize(1, 1))

  if (data.reprint) {
    parts.push(encodeLine(centerText('*** CETAK ULANG STRUK RESMI ***', w), true, 'center', 1))
  }

  parts.push(encodeLine(centerText('Seafood Vian Jaya 08', w), true, 'center', 2))
  parts.push(encodeLine(centerText('Cabang Antasari', w), true, 'center'))
  if (data.warungAlamat) {
    parts.push(encodeLine(centerText(data.warungAlamat, w), true, 'center'))
  }
  parts.push(encodeLine(centerText('IG : Seafood08vianjaya.id', w), true, 'center'))
  parts.push(encodeLine(centerText('FB : Seafood08vianjaya', w), true, 'center'))
  parts.push(encodeLine(centerText('TT : Seafood08vianjaya', w), true, 'center'))

  parts.push(encodeLine(drawLine(w), true))

  const date = new Date(t.createdAt)
  const dateStr = date.toLocaleDateString('sv-SE')
  const timeStr = date.toLocaleTimeString('id-ID')
  const meta = `${dateStr}  ${timeStr}`
  const kasir = `Kasir : ${data.cashier}`
  if (meta.length + kasir.length + 2 <= w) {
    parts.push(encodeLine(meta + ' '.repeat(w - meta.length - kasir.length) + kasir, true))
  } else {
    parts.push(encodeLine(meta, true))
    parts.push(encodeLine(rightText(kasir, w), true))
  }

  parts.push(encodeLine(drawLine(w), true))

  for (const item of t.items) {
    const price = formatRupiah(item.subtotal)
    const nameLine = padRight(item.namaMenu, w - price.length) + price
    parts.push(encodeLine(nameLine, true))

    const detail = `${item.qty} X ${formatRupiah(item.hargaSatuan)}${item.diskonSatuan ? ` - diskon ${formatRupiah(item.diskonSatuan)}` : ''}`
    parts.push(encodeLine(detail, true))

    if (item.catatan) {
      parts.push(encodeLine(item.catatan, true))
    }
  }

  parts.push(encodeLine(drawLine(w), true))

  const totalQty = t.items.reduce((acc, item) => acc + item.qty, 0)
  const totalAmount = formatRupiah(t.total)
  parts.push(encodeLine(`Total QTY : ${totalQty}`, true))
  parts.push(encodeLine(padRight('Sub Total', w - totalAmount.length) + totalAmount, true))
  parts.push(encodeLine(padRight('Total', w - totalAmount.length) + totalAmount, true))

  const method = t.metodePembayaran
  if (method && method !== 'CASH') {
    const label = method === 'TRANSFER' ? 'Transfer' : method === 'QRIS' ? 'QRIS' : method
    const bayar = `Bayar (${label})`
    parts.push(encodeLine(padRight(bayar, w - totalAmount.length) + totalAmount, true))
  }

  const isCash = method === 'CASH'
  if (isCash && data.uangDiterima !== undefined) {
    parts.push(encodeLine(`Tunai      ${formatRupiah(data.uangDiterima)}`, true))
    parts.push(encodeLine(`Kembali    ${formatRupiah(data.kembalian ?? 0)}`, true))
  }

  parts.push(encodeLine(drawLine(w), true))

  parts.push(encodeLine(centerText('Terima Kasih', w), true, 'center'))
  parts.push(encodeLine(centerText('Selamat Datang Kembali', w), true, 'center'))
  const contact = 'Kritik dan Saran WA: 0852-8000-4508'
  if (contact.length <= w) {
    parts.push(encodeLine(centerText(contact, w), true, 'center'))
  } else {
    parts.push(encodeLine(centerText('Kritik dan Saran', w), true, 'center'))
    parts.push(encodeLine(centerText('WA: 0852-8000-4508', w), true, 'center'))
  }
  // The cutter sits above the print head; feed like EscPosReceiptBuilder so the footer clears it.
  parts.push(setText('\n\n\n\n'))

  // Reset spacing before cutting so the printer does not feed a large blank margin.
  parts.push(setLineSpacing(20))
  parts.push(feedAndCut(0))

  return compose(...parts)
}
