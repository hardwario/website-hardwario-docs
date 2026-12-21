---
title: GLIDER Cloud
description: "How GLIDER connects to GLIDER Cloud, who gets access to a space, what the device states mean and how notifications reach you."
---

# GLIDER Cloud

GLIDER Cloud is the web application where you add GLIDER devices, see their data, change their settings and receive notifications.

## How GLIDER connects

GLIDER talks directly to GLIDER Cloud over the cellular network, with no gateway in between. Messages use CoAP secured with DTLS. Each device has its own key, and its identity is its IMEI. The key and the server address are written at the factory, so you set nothing up on the device.

## Access and spaces

Access to GLIDER Cloud is by invitation. You receive the invitation by email and sign in with the verified email address the invitation was sent to.

One GLIDER Cloud instance holds several spaces, and one account can be a member of several of them. Your role in a space decides what you can do there:

| Role | What it can do |
|---|---|
| **Admin** | Manages every device, user and group, and can change the role of other Admins. |
| **Manager** | Creates and edits groups, puts devices into them, changes device settings and sends commands. Does not manage users or their membership in groups. |
| **User** | Sees only the devices in the groups they belong to. |

## Device status

GLIDER Cloud shows one of these states for each device:

| State | Meaning |
|---|---|
| **Not yet connected** | The device has never connected. |
| **Online** | The device runs in **Low latency** and its last message arrived within 2.5 times the **Heartbeat interval (s)**. |
| **Sleeping** | The device runs in **Low power** and its last message arrived within the **Wake interval (s)** plus 10 min. The dashboard shows when it wakes next. |
| **Offline** | The device has been silent for longer than the limit of its power mode. |

Both intervals are set in [Configuration](configuration.md#power-mode).

## Notifications

GLIDER Cloud sends notifications in the app, by Web Push and by email. In **Notification settings** you choose which kinds of events reach you, turn Web Push on in each browser or phone you use and turn email on or off.

## Removing a device

Only an Admin can remove a device from a space. Removing it deletes the device's records, returns its settings to the defaults and issues a new claim token, so the old QR code stops working.
