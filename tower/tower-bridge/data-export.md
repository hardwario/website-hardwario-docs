---
slug: data-export
title: Data and export
title_meta: "Data and export (TOWER Bridge)"
description: TOWER Bridge stores every reading, shows the history as a table and exports any time range to CSV or XLSX for a spreadsheet.
---

# Data and export

TOWER Bridge stores every reading on the computer. The **Data** page shows the history as a table and exports it to a file.

<img className="app-screenshot" src="/img/tower-bridge/data.webp" alt="The Data page with the time range buttons, the Export CSV and Export XLSX buttons and a table of temperature, humidity, illuminance and pressure" width="1200" height="780" />

## The Data page

Choose the time range at the top: the same spans as on the dashboard, from 1 hour to 365 days, or **Custom** with your own start and end.

The table lists the readings with the newest first. Click a column head to sort by that column, and click it again to reverse the order. Each row is an average over a stretch of time that grows with the range. The line under the table says how long the stretch is.

The readings of a module that you unplugged stay here. The charts are on the [**Dashboard**](dashboard.md).

## Export to CSV or XLSX

**Export CSV** and **Export XLSX** save every individual reading of the selected range, not the averages from the table. After the export, the app shows the path of the file, and **Show** opens its folder.

- **CSV** is plain text for scripts and other programs. The `timestamp` column carries the time with its offset from UTC, `unix_ms` the same time in milliseconds.
- **XLSX** opens in Excel or LibreOffice. It uses the date and time format from **Settings → General**. It gives each time twice, in local time and in the column **Time (UTC)**, so that the hour repeated at the end of daylight saving time can be told apart.

Each file has one row per measurement and I²C channel, with one column for each quantity. A further sensor of a quantity on the same channel, for example a Humidity Tag next to a Climate Module, gets rows of its own, named in the last column.

## How long the history is kept

**Settings → Data** sets two things:

- **Keep history for**: 7 days to 5 years. Older readings are deleted.
- **Data folder**: where the readings, the settings and the logs are stored. In portable mode on Windows it is the `data` folder next to the `.exe` file (see [**Installation**](installation.md)).

When the app follows a bridge on another computer, the table, the charts and both exports come from that computer (see [**Raspberry Pi**](raspberry-pi.md)).
