---
slug: bluetooth
title: Bluetooth
description: "Open the CHESTER shell over Bluetooth LE in HARDWARIO Monitor without a J-Link: find the device, pair with the passkey, and fix pairing problems."
---

# Bluetooth

CHESTER offers its command shell over Bluetooth LE. HARDWARIO Monitor reaches it without a J-Link or a cable, in the
app and with `hwio ble`. The console works as over the J-Link: commands, suggestions, history, search, batch files and
console files ([Console](./console.md)). Log messages appear when the firmware sends them.

---

## Connect

1. Open a new tab (<kbd>Ctrl</kbd>+<kbd>T</kbd>) and switch **Connect via** to **Bluetooth**. The app remembers the
   choice for the next tab.
2. The list shows the CHESTER devices nearby, the strongest signal first. Filter it by name, or tick **Show all
   devices** to see every Bluetooth device.
3. Choose the device and click **Connect** (or double-click it).

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-device-choice-bluetooth.webp" alt="The New device tab with Bluetooth selected, the list filtered by name to two CHESTER devices with their addresses and signal strength" width="800" height="500" loading="lazy" />

What differs from a J-Link tab:

- **Flash** is disabled: flashing needs a J-Link.
- **Auto-reconnect** is in the **⋯** menu of the device bar and is off by default.
- Only one program can be connected to a device at a time. Disconnect it from phones (HARDWARIO Manager) and other
  computers first.

---

## Pairing

CHESTER protects its Bluetooth shell with a passkey, so the computer pairs with it once. The passkey is `123456`
unless it was changed when the device was configured. HARDWARIO Monitor never stores the passkey and never writes it
to a log.

| System | How |
|---|---|
| **Linux** | On the first connect HARDWARIO Monitor shows its own **Bluetooth pairing** window, filled in with `123456`. Change it if the passkey of the device was changed, then click **Pair** |
| **Windows** | On the first connect Windows asks for the passkey; **Pair** in the app starts it again |
| **macOS** | On the first connect macOS asks for the passkey |

Enter the passkey within 60 seconds.

---

## When pairing fails

- **Wrong passkey or rejected pairing:** the app says **Pairing with … failed.** Check the passkey and click **Pair**.
- **Old pairing on this computer:** after a firmware update the device may no longer accept the pairing that the
  computer still keeps. The app says so. Remove the device in the Bluetooth settings of the system, then connect
  again; the app pairs it anew. On macOS the app cannot tell this case apart, so remove the device there when the
  connection keeps failing.
- **Could not connect:** check that the device is in range and switched on, and not connected to a phone or another
  computer. **Help me fix this** opens the Bluetooth topic of the Troubleshooting guide.

---

## Command line

```sh
hwio ble scan                                 # CHESTER devices nearby, 5 seconds
hwio ble console -a F1:22:33:44:55:66         # interactive console by address
hwio ble console --name "CHESTER Clime"       # or by a part of the name
hwio ble command -a F1:22:33:44:55:66 "info show"
hwio ble pair -a F1:22:33:44:55:66            # Linux and Windows
```

On Linux and Windows the ID is the Bluetooth address. On macOS it is a UUID that macOS assigns to the device; it is
valid only on that Mac. On Linux, `hwio` asks for the passkey in the terminal or takes it with `--passkey N`.

Next: [Flashing](./flashing.md).
