import { describe, expect, it } from 'vitest'
import { encodeReceipt } from '../receipt-encoder'

describe('encodeReceipt', () => {
  it('cuts immediately after the final receipt line', () => {
    const output = encodeReceipt({
      transaction: {
        id: 'tx-1',
        nomorMeja: '1',
        total: 10000,
        createdAt: '2026-01-01T10:00:00.000Z',
        items: [{ namaMenu: 'Nasi', hargaSatuan: 10000, qty: 1, subtotal: 10000 }],
      },
      cashier: 'Kasir',
      warungNama: 'Vian Jaya 08',
      width: '80mm',
    })

    expect(Array.from(output.slice(-6))).toEqual([0x1B, 0x33, 20, 0x1D, 0x56, 0x00])
  })

  it('feeds four lines before cutting so the footer clears the cutter', () => {
    const output = encodeReceipt({
      transaction: {
        id: 'tx-1',
        nomorMeja: '1',
        total: 10000,
        createdAt: '2026-01-01T10:00:00.000Z',
        items: [{ namaMenu: 'Nasi', hargaSatuan: 10000, qty: 1, subtotal: 10000 }],
      },
      cashier: 'Kasir',
      warungNama: 'Vian Jaya 08',
      width: '80mm',
    })

    expect(Array.from(output.slice(-10))).toEqual([
      0x0A, 0x0A, 0x0A, 0x0A, 0x1B, 0x33, 20, 0x1D, 0x56, 0x00,
    ])
  })

  it('matches the neat 80mm receipt layout', () => {
    const output = encodeReceipt({
      transaction: {
        id: 'tx-2',
        nomorMeja: '1',
        total: 110000,
        createdAt: '2026-12-07T18:18:54.000Z',
        metodePembayaran: 'TRANSFER',
        items: [{ namaMenu: 'Baronang asam manis', hargaSatuan: 95000, qty: 1, subtotal: 95000 }],
      },
      cashier: 'Kranggan',
      warungNama: 'Seafood Vian Jaya 08 (Kranggan)',
      warungAlamat: 'Jl. Raya Kranggan No. 18',
      width: '80mm',
    })

    const text = new TextDecoder().decode(output)
    expect(text).toContain('Seafood Vian Jaya 08')
    expect(text).toContain('Cabang Antasari')
    expect(text).toContain('Kasir : Kranggan')
    expect(text).toContain('Sub Total')
    expect(text).toContain('Bayar (Transfer)')
    expect(text).toContain('Terima Kasih')
    expect(text).toContain('Kritik dan Saran WA: 0852-8000-4508')
  })
})
