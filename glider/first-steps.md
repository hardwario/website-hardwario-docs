---
slug: first-steps
title: Quick Start Guide
description: "Quick start guide for GLIDER: sign in to GLIDER Cloud, add the device, mount and power it and see its first data arrive."
title_meta: "Quick Start Guide (GLIDER)"
---

# GLIDER Quick Start Guide

This guide takes a new GLIDER-M from the box to its first data in GLIDER Cloud.

## Before you start

To set up GLIDER, you need:

- GLIDER-M
- A 9–36 V DC power supply
- An LTE antenna with an SMA connector
- Access to GLIDER Cloud: an invitation sent to your email address
- The label with the QR code, which carries the device ID (IMEI) and the claim token

The SIM is fitted at the factory, so you do not need one.

## Step 1: Sign in to GLIDER Cloud

You receive the invitation to GLIDER Cloud by email. Sign in with the verified email address the invitation was sent to.

## Step 2: Add the device

You can add the device before you power it on for the first time.

1. Open **Devices** and click **Add device**.
2. Click **Scan QR code** and point the camera at the QR code on the label. The scan fills in **Device ID** (the IMEI) and **Claim token**. Without a camera, type both values from the label.
3. Fill in **Name**.
4. Click **Create**.

If a value does not match the label, GLIDER Cloud shows **No device matches this device ID and claim token. Check both against the label on the unit.**

Data the device sent before you added it is deleted. GLIDER Cloud reads the layout of the inputs and thermometers from the device when it first connects.

## Step 3: Mount and connect

1. Mount GLIDER on the DIN rail.
2. Connect the LTE antenna to the SMA connector.
3. Connect your sensors as described in [Wiring](wiring.md).
4. Connect the 9–36 V DC power supply.

## Step 4: Check the status LED

The status LED lights yellow for the cellular network and green for GLIDER Cloud. Both colors can be lit at the same time.

| Color | State | Meaning |
|---|---|---|
| Yellow | Blinking | Searching for the cellular network |
| Yellow | On | Registered in the network |
| Yellow | Off | No network, registration refused or SIM error |
| Green | Blinking | Connecting to GLIDER Cloud |
| Green | On | Connected to GLIDER Cloud |

## Step 5: See your data

In **Devices**, the device changes from **Not yet connected** to **Online** once it connects. With the default settings it sends a report every 300 s.

### If the device does not connect

When a connection attempt fails, the device tries again. It waits 5 s before the second attempt and doubles the wait each time, up to 5 min. After an hour without a connection it restarts its modem.

1. Check the antenna and the cellular coverage. The yellow color of the LED shows whether the device has found the network.
2. If the device still does not connect, contact HARDWARIO.

## Next steps

- [Configuration](configuration.md): reports, power mode, inputs and thermometers.
- [GLIDER Cloud](cloud-setup.md): spaces, roles, device states and notifications.
