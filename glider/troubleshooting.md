---
slug: troubleshooting
title: Troubleshooting
description: What the GLIDER status LED shows, common connection problems with their causes and what to send to support.
---
import LedPattern from '@site/src/components/LedPattern';

# Troubleshooting

This page explains what the status LED shows, lists common problems with their usual cause and says what to send to support.

## Status LED

The status LED lights yellow for the cellular network and green for the connection to GLIDER Cloud. Both colors can be lit at the same time.

| LED | Meaning |
|---|---|
| <LedPattern pattern="yellow" /> **Yellow blinking** | The modem is searching for the network |
| <LedPattern pattern="yellow" /> **Yellow on** | Registered in the cellular network |
| **Yellow off** | Not registered: the network refused the device, the SIM failed or there is no coverage |
| <LedPattern pattern="green" /> **Green blinking** | Connecting to GLIDER Cloud |
| <LedPattern pattern="green" /> **Green on** | Connected to GLIDER Cloud |
| <LedPattern pattern="yellow green" /> **Yellow and green alternating fast** | The device runs the factory firmware, not the application firmware |

## Common problems

| What you see | Usual cause | What to do |
|---|---|---|
| Yellow stays off or keeps blinking | No LTE-M coverage, a wrong APN, or your own SIM that has a PIN or does not support LTE-M | Check the antenna and the coverage at the site. Leave the APN settings empty unless your operator needs them. If you replaced the SIM, use one without a PIN that supports LTE-M |
| Yellow on, green keeps blinking | The device reaches the network but not GLIDER Cloud, or it has no key | Check that the SIM allows data. If it continues, contact support with the IMEI |
| Yellow and green on, but the device is not in your **Devices** list | The device is not added to your space | Add it with the device ID and the claim token from its label, see [**Quick Start Guide**](first-steps.md#step-2-add-the-device) |
| GLIDER Cloud shows the device as offline | The device lost power or the connection to the network | Check the power supply and the LED, then the coverage and the antenna |

## What GLIDER Cloud tells you

- **Settings**, tab **Information:** **Firmware version**, **LTE modem IMEI**, **SIM card IMSI**, **SIM card ICCID**, **LTE network band** and **LTE network RSRP**, the signal strength.
- **Logs:** the messages of the device with their time. A status message also grades the signal: RSRP of −80 dBm or more is Excellent, −90 dBm or more Good, −100 dBm or more Fair and anything lower Weak.

## What to send to support

- IMEI and ICCID
- **Firmware version**
- the time when the problem started
- what the LED shows
- what **Logs** shows around that time
