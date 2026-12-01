# src/lib/printer/bluetooth.ts

- StatusListener · type · L5-L5 — type StatusListener = (status: PrinterStatus) => void
- BluetoothPrinter · class · L31-L361 — class BluetoothPrinter
- status · method · L38-L40 — get status(): PrinterStatus
- error · method · L42-L44 — get error(): string
- setStatus · method · L46-L49 — private setStatus(status: PrinterStatus)
- log · method · L51-L53 — private log(message: string, ...args: unknown[])
- logError · method · L55-L58 — private logError(message: string, error?: unknown)
- onStatusChange · method · L60-L63 — onStatusChange(fn: StatusListener): () => void
- isSupported · method · L65-L67 — isSupported(): boolean
- connect · method · L69-L256 — async connect(savedConfig?: PrinterConfig): Promise<boolean>
- disconnect · method · L258-L270 — async disconnect(): Promise<void>
- write · method · L272-L350 — async write(data: Uint8Array): Promise<boolean>
- autoReconnect · method · L352-L360 — async autoReconnect(): Promise<boolean>
