---
slug: alarms
title: Alarms
description: Which alarms GLIDER raises, when they start and end and how GLIDER Cloud tells you about them.
---

# Alarms

This page explains which alarms GLIDER raises, when they start and end and how GLIDER Cloud tells you about them.

## Alarms the device raises

| Alarm | Starts when | Ends when | Severity |
|---|---|---|---|
| **Input activated** | A digital input becomes active and stays active for the **Activation delay (s)** | The input becomes inactive for the **Deactivation delay (s)** | Critical |
| **High temperature** | A thermometer reads above the **Alarm high threshold (°C)** | A later report shows a reading below the threshold minus the hysteresis | Critical |
| **Low temperature** | A thermometer reads below the **Alarm low threshold (°C)** | A later report shows a reading above the threshold plus the hysteresis | Critical |
| **Thermometer sensor fault** | A thermometer fails 3 readings in a row | A later report carries a valid reading | Warning |
| **APN settings reverted** | A new APN did not connect and the device returned to the previous one, see [**Connectivity**](connectivity.md#changing-the-apn) | Does not end; it is a one-time notification | Warning |

GLIDER Cloud adds the name of the input or thermometer to the text, for example **Input … activated** or **High temperature alarm on …**.

A script running on the device can raise its own alarms too, see [**Commands and scripts**](commands-and-scripts.md#scripts).

### Inputs

An input raises alarms only in the Digital input mode. Each input can report 6 changes in quick succession and then one every 10 s. Further changes are held back and only the latest of them is sent. A deactivation has the severity Info.

### Thermometers

The device checks the thermometers every 5 s and sends an alarm as soon as a reading crosses a threshold. It does not send the end of the alarm; GLIDER Cloud ends it from the readings in the following reports.

A new thermometer starts with the high threshold at 30 °C, the low threshold at 20 °C and a hysteresis of 0.5 °C. The thresholds can be set from −55 to +125 °C, the range of the DS18B20.

Example: high threshold 30 °C with a hysteresis of 0.5 °C.

| Reading | What happens |
|---|---|
| 30.2 °C | The high temperature alarm starts |
| 29.7 °C | The alarm continues, still above 29.5 °C |
| 29.4 °C | The alarm ends |

## Device offline

GLIDER Cloud itself raises the alarm **Device offline** when a device stops sending, see [**Connectivity**](connectivity.md#when-the-cloud-shows-a-device-as-offline). The device knows nothing about it. The alarm ends with the next message from the device.

## Delivery

- **From the device:** the device keeps an alarm until GLIDER Cloud confirms it, and saves it to flash memory when it cannot deliver it, see [**Connectivity**](connectivity.md#while-the-connection-is-down). In **Low power** an alarm wakes the device at once.
- **In the app:** alarms appear among the notifications in GLIDER Cloud. **Activation report** and **Deactivation report** of an input and **Alarm notification** of a thermometer choose which alarms create a notification. All of them are **None** by default, so input and temperature alarms create no notification, Web Push or email until you change them; they are still recorded in **Logs**. A thermometer sensor fault and **APN settings reverted** always create one.
- **Web Push:** notifications also reach your phone or computer when you allow them in the browser.
- **Email:** sent only for critical alarms and for a device going offline, and only when you have email turned on.
- **Quiet hours and limits:** in your quiet hours GLIDER Cloud sends no Web Push and no email. When one device raises more than 30 alarms within a minute, GLIDER Cloud stops notifying about the alarms over the limit; they are still recorded.
- **Webhooks:** a webhook subscribed to alarms receives every alarm. Each request is signed with HMAC-SHA256 in the `X-Webhook-Signature` header, so your system can check that it came from GLIDER Cloud, see [**Cloud API**](cloud-api.md#webhooks).

## Closing alarms

An alarm of an input or a thermometer closes by itself when the values return to normal, as described in the table above. There is no acknowledgment: you can mark a notification as read or delete it, but that does not change the alarm.
