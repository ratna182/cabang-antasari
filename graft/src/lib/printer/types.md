# src/lib/printer/types.ts

- PrinterConnectionType · type · L1-L1 — type PrinterConnectionType = 'bluetooth' | 'imin'
- PrinterConfig · interface · L3-L8 — interface PrinterConfig
- PrinterStatus · type · L10-L10 — type PrinterStatus = 'idle' | 'connecting' | 'connected' | 'error' | 'unsupported'
- IMinPrinterSDK · interface · L19-L25 — interface IMinPrinterSDK
- connect · method · L20-L20 — connect(): Promise<boolean>
- disconnect · method · L21-L21 — disconnect(): Promise<void>
- print · method · L22-L22 — print(data: Uint8Array): Promise<boolean>
- getStatus · method · L23-L23 — getStatus(): Promise<PrinterStatus>
- isSupported · method · L24-L24 — isSupported(): boolean
- IMinPrintJobResult · interface · L27-L32 — interface IMinPrintJobResult
