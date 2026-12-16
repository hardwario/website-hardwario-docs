---
slug: first-steps
title: Quick start guide
description: "Quick start guide for FIBER: set it up from your computer with FIBER Setup, log in, and see your first temperature reading in Node-RED."
title_meta: "Quick start guide (FIBER)"
---

# FIBER quick start guide

Thank you for choosing FIBER.

These steps take a FIBER from the box to its first reading in about 15 minutes. Each step of the
app shows what to do, with drawings of the FIBER. For the details, see
[Installation](/fiber/installation/).

## What you need

- A FIBER and its PoE injector (IEEE 802.3af).
- A USB cable with a USB-B plug: a data cable, not a charging-only one.
- A small screwdriver to open the cover.
- An Ethernet cable to your network, or your Wi-Fi name and password.
- A computer with Windows 10 or 11, macOS 11 or newer, or Linux (x86_64), with the internet for the
  first download.

---

## Step 1: Get FIBER Setup

Download the newest release from
[**github.com/hardwario/fiber-setup/releases**](https://github.com/hardwario/fiber-setup/releases/latest)
and start it: the installer on Windows, the dmg on macOS, the AppImage or the deb on Linux.

---

## Step 2: Prepare and enter the settings

1. **Get the software:** the app downloads Raspberry Pi OS with the FIBER platform in it and checks
   it. This happens once; it is kept for the next FIBER.
2. **Enter the settings:** the user name and a password of at least 8 characters, the time zone,
   the Wi-Fi if you want it, and the components. Leave the components as they are for a first try:
   the FIBER agent, Mosquitto and Node-RED.

---

## Step 3: Write the FIBER

1. **Activate boot mode:** remove the four screws under the rubber feet, lift the cover and move the
   jumper to `BOOT`.
2. **Connect the FIBER:** the USB-B cable to your computer, the PoE injector, then press `RESET`. The
   app finds the FIBER by itself.
3. **Write the software:** about 5 minutes. The app writes the system with your settings and reads
   it all back to check.

---

## Step 4: Start the FIBER

1. Move the jumper off `BOOT`, press `RESET`, and put the cover back on.
2. Plug the FIBER into your network with an Ethernet cable (the PoE injector's LAN port), unless it
   has your Wi-Fi.
3. The app follows the first start step by step. It takes about 4 minutes and needs no internet.

---

## Step 5: Log in and see a reading

The last step of the app shows the FIBER's name, for example `fiber-a1b2c3d4`, and its address.

1. Plug a DS18B20 temperature probe into one of the eight ports. Within about 10 s its
   temperature is on the display's **Thermometers** page.
2. Open Node-RED at `http://fiber-a1b2c3d4.local:1880` and log in with your user name and password.
   The flow already there shows every reading; the dashboard is at
   `http://fiber-a1b2c3d4.local:1880/dashboard/thermometers`.
3. Log in to the system with the command the app shows:

   ```sh
   ssh fiber@fiber-a1b2c3d4.local
   fiber status
   ```

---

✅ **Done.**
Your FIBER is set up and sends every reading over MQTT.

**Next:** [Thermometers](/fiber/thermometers/) for the probes, [Front panel](/fiber/front-panel/)
for the display and the buttons, and [MQTT API](/fiber/mqtt/) to bring the readings into your own
programs.
