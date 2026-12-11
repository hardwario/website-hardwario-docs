---
slug: dashboard
title: Dashboard
title_meta: "Dashboard (TOWER Bridge)"
description: How the TOWER Bridge dashboard shows the current values, how to read and zoom its charts and what the Bridge Module card tells you.
---

# Dashboard

The dashboard is the first page of TOWER Bridge. It shows the latest value of each measurement with its chart and a card for each module you can control.

<img className="app-screenshot" src="/img/tower-bridge/dashboard.webp" alt="The TOWER Bridge dashboard with the relay control and temperature and humidity charts from a Climate Module and a Humidity Tag" width="1200" height="780" />

## What the dashboard shows

- a panel for each measured quantity, for example temperature, humidity or illuminance, with its latest value and chart;
- a card for each connected module that you can control: Relay Module, GPS Module, NFC Tag, LCD Module and Sensor Module (see [**Module controls**](module-controls.md));
- the **TOWER Bridge Module** card, always the last one.

Only what is connected now has a panel or a card. The readings of a module that you unplugged stay on the [**Data**](data-export.md) page.

**Last update** at the top tells when the latest measurement was taken. Next to it, **Interval** sets how often the sensors are measured: 5 s, 10 s, 20 s, 1 min or 3 min. The default is 20 s.

**Collapse** at the bottom of the sidebar folds the sidebar to its icons. The arrow in the same place opens it again.

## Charts

Choose the time span above the charts, from 1 hour to 365 days. All charts on the page move together.

Each panel has these controls:

| Control | What it does |
|---|---|
| Colored dot | Picks the color of the line (**Line color**). |
| ⓘ icon | Shows the **Data source**: the module, the I²C channel, the address and the sensor behind the values. |
| **Reset view** | Returns to the selected time span. |
| **Maximize** | Enlarges the chart. Press it again, or <kbd>Esc</kbd>, to restore it. |
| Dotted handle | Drag the panel to a new place. The order is remembered. |
| Min, avg, max | The lowest, average and highest value of the visible range. Click one to show or hide its line in the chart. |

Point at a chart to see the exact value and time. To move around in it:

| To | Do this |
|---|---|
| Pan | Drag the chart left or right. |
| Zoom | <kbd>Ctrl</kbd> + scroll (<kbd>⌘</kbd> + scroll on macOS), or pinch on a touchpad. |
| Zoom into a range | <kbd>Shift</kbd> + drag. |
| Return to the time span | **Reset view**. |

A red edge at the top of a panel means the value is outside its [**alert**](alerts.md) limits. In the chart, the area beyond the limit is shaded light red.

## Two sources in one panel

When the same quantity is measured on both I²C channels, for example temperature by a Climate Module on channel 0 and by a Humidity Tag on channel 1, one panel shows both values. Each channel has its own line and its own row with min, avg and max below the chart.

<img className="app-screenshot" src="/img/tower-bridge/chart.webp" alt="A temperature panel with two lines, one from a Climate Module and one from a Humidity Tag, and a row of minimum, average and maximum for each" width="463" height="329" loading="lazy" />

- The colored dot at the start of a row picks the color of that line.
- The column heads switch the min, avg and max lines on or off.
- Click the name of a row, for example *Humidity Tag*, to hide its line. The row turns gray and another click brings the line back. One line always stays.

Several sensors of one quantity on the same channel each get their own line too, for example a Humidity Tag next to a Climate Module. Such a line has a color that no channel uses. A hidden line of such a sensor comes back when you close the window.

A button of the LCD Module can put a mark in the charts: a thin vertical line at the moment of the press, in every chart of the dashboard (see [**Module controls**](module-controls.md)).

## Bridge Module card

The **TOWER Bridge Module** card lists the modules found on each I²C channel, the Relay Module included. Which modules belong on which channel is explained in [**Wiring and I²C channels**](wiring.md).

- **Identify** blinks the LED on the Bridge Module.
- **Rescan** looks for modules again. The app also looks by itself every minute.

When more than one Bridge Module is plugged in, the card warns you. The app reads only one of them, the one whose LED blinks on **Identify**. Unplug the others, otherwise readings from different setups can end up mixed.
