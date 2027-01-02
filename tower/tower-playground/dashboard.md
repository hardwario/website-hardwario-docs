---
slug: dashboard
title: Dashboard and history
title_meta: "Dashboard and history (TOWER Playground)"
description: How to read the cards and charts of TOWER Playground, move and zoom in the history, compare nodes and export the values to CSV.
---

# Dashboard and history

The **Dashboard** shows what every node measures now. **History** shows how the values developed and compares the nodes.

## Dashboard

Every paired node has a card with its current values, a small chart and the controls it has, for example a switch of a relay. The card appears by itself, there is nothing to set up. Below the cards is what happened last: pressed buttons, motion, a board that somebody turned.

<img className="app-screenshot" src="/img/tower-playground/dashboard.webp" alt="The Dashboard with cards of five nodes" width="1200" height="908" />

- Choose the time span of the charts at the top, from 1 hour.
- Click a value on the card to see its chart.
- Click the name to open the [**page of the node**](nodes.md#the-page-of-a-node).
- **Arrange** changes the order of the cards and hides those you do not need.

## History

The app stores every value and event that the nodes report. Choose the time and the nodes at the top; each quantity has one chart with a line for each node.

<img className="app-screenshot" src="/img/tower-playground/history.webp" alt="The page History with the temperatures of five nodes in one chart" width="1200" height="918" loading="lazy" />

- **Signal**, the last chart, shows how strongly the gateway heard each node. Look there when a line has gaps.
- The tab **Events** lists what happened, day by day.
- **Export** saves what is shown, or everything, as a CSV file for a spreadsheet.

The history stays on your computer. **Settings → Keep the history for** sets how long, and **Delete the history** erases it.

## Work with a chart

All charts on a page show the same time and move together. Point at a chart to read the exact values of one moment.

| To | Mouse or touchpad | Keyboard |
|---|---|---|
| Move in time | Drag the chart | <kbd>Shift</kbd> + arrow |
| Zoom | <kbd>Ctrl</kbd> + scroll (<kbd>⌘</kbd> + scroll on macOS), or pinch | <kbd>+</kbd> and <kbd>-</kbd> |
| Choose a part | <kbd>Shift</kbd> + drag | |
| Read the values | Point at the chart | Arrows |
| Return to the present | **Now** | <kbd>0</kbd> |
| Enlarge the chart | The arrows at the chart; <kbd>Esc</kbd> closes it | |

Click **min**, **mean** or **max** to draw that value as a line in the chart.
