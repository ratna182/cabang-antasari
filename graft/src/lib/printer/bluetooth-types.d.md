# src/lib/printer/bluetooth-types.d.ts

- BluetoothDevice · interface · L1-L6 — interface BluetoothDevice
- addEventListener · method · L5-L5 — addEventListener(type: string, listener: EventListener): void
- BluetoothRemoteGATTServer · interface · L8-L14 — interface BluetoothRemoteGATTServer
- connect · method · L10-L10 — connect(): Promise<BluetoothRemoteGATTServer>
- disconnect · method · L11-L11 — disconnect(): void
- getPrimaryService · method · L12-L12 — getPrimaryService(service: string): Promise<BluetoothRemoteGATTService>
- getPrimaryServices · method · L13-L13 — getPrimaryServices(): Promise<BluetoothRemoteGATTService[]>
- BluetoothRemoteGATTService · interface · L16-L19 — interface BluetoothRemoteGATTService
- getCharacteristic · method · L17-L17 — getCharacteristic(characteristic: string): Promise<BluetoothRemoteGATTCharacteristic>
- getCharacteristics · method · L18-L18 — getCharacteristics(): Promise<BluetoothRemoteGATTCharacteristic[]>
- BluetoothRemoteGATTCharacteristic · interface · L21-L24 — interface BluetoothRemoteGATTCharacteristic
- writeValueWithResponse · method · L23-L23 — writeValueWithResponse(value: BufferSource): Promise<void>
- BluetoothRequestDeviceOptions · interface · L26-L35 — interface BluetoothRequestDeviceOptions
- NavigatorBluetooth · interface · L37-L39 — interface NavigatorBluetooth
- requestDevice · method · L38-L38 — requestDevice(options: BluetoothRequestDeviceOptions): Promise<BluetoothDevice>
- Navigator · interface · L42-L44 — interface Navigator
