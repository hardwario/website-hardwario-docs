---
slug: remote-support
title: Remote support
description: "Share the CHESTER console from HARDWARIO Monitor with HARDWARIO Support: a 6-digit code, your approval for commands, and for every flash or reset."
---

# Remote support

HARDWARIO Support can look at the console of your device from their office and send commands. With your approval
each time, they can also flash catalog firmware, erase, recover or reset the device. Remote support runs through the
[HARDWARIO Terminal](https://terminal.hardwario.com/) server.

---

## Share your console

1. Connect the device (J-Link or Bluetooth) and open the **Console** page.
2. Click **Share with support…** in the device bar. A page explains what support can do. Click **Start sharing**.
3. A banner shows **Shared with support** and a 6-digit code. Read the code to HARDWARIO Support over the phone, or
   use **Copy link**.
4. When someone joins, the app asks whether to allow them to send commands. Click **Allow** only if HARDWARIO Support
   has just told you they are joining. Without an answer the session ends after 2 minutes.
5. Commands from support appear in the console, each one marked as a remote command.
6. If support asks to flash, erase, recover or reset the device, the app shows exactly what they ask for.
   **Deny** is the default, and a request without an answer is denied after 60 seconds. Firmware comes only from the
   HARDWARIO catalog; your HARDWARIO Monitor downloads and verifies it.
7. If support asks to update the LTE firmware, the guided [LTE firmware update](./flashing.md#lte-firmware-update)
   opens on your side. Follow it and move the cable when it asks.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-share-with-support.webp" alt="The page Share this console with HARDWARIO Support with what support can do, the server, the code warning and the Start sharing button" width="800" height="268" loading="lazy" />

Click **End sharing** when you are done.

---

## Good to know

- Anyone who has the code sees the console output, which is why every command needs your approval.
- Sharing ends after 30 minutes without activity or after 8 hours.
- Remote support does not flash, erase or unlock the LoRaWAN module, and an STM32 chip tab cannot be shared.
- HARDWARIO Monitor reaches `terminal.hardwario.com` over HTTPS (port 443). A firewall or proxy that blocks WebSockets
  prevents sharing.

Next: [Command line](./command-line.md).
