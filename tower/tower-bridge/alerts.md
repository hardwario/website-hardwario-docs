---
slug: alerts
title: Alerts
title_meta: "Alerts (TOWER Bridge)"
description: Set a lower and an upper limit for each measurement in TOWER Bridge and get a notification when a value leaves its range.
---

# Alerts

An alert tells you that a value has left the range you set, for example that the temperature in a room went above 24 °C. You set the limits on the **Alerts** page.

## Set the limits

<img className="app-screenshot" src="/img/tower-bridge/alerts.webp" alt="The Thresholds list on the Alerts page with limits for temperature, humidity and CO₂ switched on and for illuminance and pressure switched off" width="640" height="704" />

Each measured quantity has a row under **Thresholds**. Switch the row on and fill in:

- **Below**: the lower limit. Leave it empty if there is none.
- **Above**: the upper limit. Leave it empty if there is none.
- **Hysteresis**: how far the value must return inside the limit before the alert ends.
- **Repeat after**: the shortest time between two notifications for the same limit.
- **Notify when back to normal**: also notifies you when the value is in range again.

The limits apply on both I²C channels. When a quantity is measured on both, the notification names the module.

## Hysteresis and repeat

Without hysteresis, a value that wavers around the limit would start and end the alert again and again. With **Above** at 24 °C and **Hysteresis** at 0.5 °C, the alert starts when the temperature rises above 24 °C. A dip to 23.8 °C does not end it. The alert ends only when the temperature falls below 23.5 °C.

**Repeat after** works the same way for notifications. When a value leaves its range again sooner than this time, the notification comes once the time has passed, if the value is still out of range.

## When the Bridge Module stops measuring

Under **Notifications**, **Bridge disconnected** notifies you when no measurement arrives for a minute, for example when the USB cable comes loose.

## Check that notifications arrive

**Send test** under **Test notification** sends a notification right away.

On macOS, TOWER Bridge asks for permission to send notifications when it first starts. When notifications are turned off, **Send test** says so and **Open settings** opens the place in **System Settings → Notifications** where you turn them on.

## Where you see an alert

- as a notification of the operating system;
- as a red edge on the panel of the quantity on the [**Dashboard**](dashboard.md), with the area beyond the limit shaded in the chart;
- as the number of active alerts in the sidebar;
- in **Recent alerts** at the bottom of the **Alerts** page;
- as a red blinking LED on the LCD Module (see [**Module controls**](module-controls.md)).

Alerts work only while the app runs. Closing the window keeps the app running in the menu bar or the system tray, so alerts keep coming.
