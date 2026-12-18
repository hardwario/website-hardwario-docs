---
slug: console
title: Console
description: "The HARDWARIO Monitor console: shell and log of CHESTER side by side, command history, search and filter, batch files, device information and console files."
---

# Console

The **Console** page (<kbd>Ctrl</kbd>+<kbd>1</kbd>) shows what the application MCU of CHESTER sends over the J-Link
(SEGGER RTT), in two panes:

- **Shell**: the command shell of the device. Commands you send appear as `> command`, followed by the answer.
- **Log**: the log messages of the device, with a level column: **D** debug, **I** info, **W** warning, **E** error
  and **H** hexdump.

Marker rows between the device lines, such as **connected** and **disconnected**, show what happened to the
connection. The LTE MCU has no console.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-console-jlink.webp" alt="The Console page with two shell commands and their answers on the left and the running device log on the right" width="800" height="500" loading="lazy" />

---

## Send commands

Click the input under the shell (<kbd>Ctrl</kbd>+<kbd>E</kbd>), type a command and press <kbd>Enter</kbd>.

- While you type, a list suggests the commands of the device (read with `help` on connect, with their help text) and
  entries from your history. <kbd>Tab</kbd> or <kbd>→</kbd> accepts a suggestion.
- <kbd>↑</kbd> and <kbd>↓</kbd> walk through the command history; <kbd>Ctrl</kbd>+<kbd>R</kbd> searches it.
- The history keeps the last 1,000 commands per device type and target, shared by all tabs and by `hwio`. Commands
  that carry secrets (such as `lte config password` or `lrw config appkey`) are never saved, and neither is a command
  that starts with a space.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-console-suggestions.webp" alt="The command input with app co typed, the completion to app config and the suggestion config with its help text above the input" width="800" height="500" loading="lazy" />

---

## Search and filter

The bar under the log has two modes:

- **Search** (<kbd>Ctrl</kbd>+<kbd>F</kbd>) highlights the matches. <kbd>Enter</kbd> or <kbd>F3</kbd> goes to the
  next one, <kbd>Shift</kbd>+<kbd>Enter</kbd> to the previous one.
- **Filter** (<kbd>Ctrl</kbd>+<kbd>L</kbd>) shows only the matching lines.

**Aa** matches case and **.\*** reads the text as a regular expression. The level buttons **D**, **I**, **W**, **E**
and **H** show or hide each level; hexdump lines are hidden until you turn them on.

**Pause** (<kbd>Ctrl</kbd>+<kbd>P</kbd>) freezes the view while lines keep arriving. Each pane keeps the last 100,000
lines.

---

## Toolbar

| Button | Does |
|---|---|
| **Batch…** | Runs a [batch file](#batch-files) (<kbd>Ctrl</kbd>+<kbd>B</kbd>) |
| **Clear** | Clears the shell, the log or both (<kbd>Ctrl</kbd>+<kbd>K</kbd> clears the focused pane) |
| **Save view…** | Saves the focused pane to a text file (<kbd>Ctrl</kbd>+<kbd>S</kbd>), secrets as `<redacted>` |
| **Follow**, **Pause** | Follow new lines, or freeze the view |
| **More** | **Save device information…**, **Open log file**, **Open log folder** and the layout options |

**Reset**, **Reconnect** (<kbd>F4</kbd>) and **Share with support…** are in the device bar at the top of the tab.

---

## Batch files

A batch file is a UTF-8 text file with one shell command per line. **Batch…** sends the lines one by one, one every
200 ms. Empty lines and lines that start with `#` are skipped. Use it to apply the same configuration to many devices.

```text
# what the device is and how it is configured
info show
app config show
```

The whole file is checked before the first line is sent (at most 10,000 commands). A batch stops when the device
disconnects or another operation, such as a flash, starts.

---

## Save device information

**More → Save device information…** asks the device for `info show` and `config show` and writes both answers into one
text file named after its serial number, for example `2159018267_2026-11-25_141502.txt`. The output of `config show`
stays a list of commands, so you can copy lines from it into a batch file.

Secrets (the claim token, the BLE passkey, LoRaWAN keys, LTE passwords) are written as `<redacted>` unless you tick
**Include secrets**. Such a file is as sensitive as the keys of the device.

---

## Console files

Every connection is written to a console file: the shell, the log, the commands you sent and the connection events,
with timestamps. Secrets are written as `<redacted>`.

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\HARDWARIO\Monitor\console` |
| macOS | `~/Library/Application Support/HARDWARIO/Monitor/console` |
| Linux | `~/.local/share/HARDWARIO/Monitor/console` |

A file is named after the device, the firmware, the time and the probe, for example
`chester-app-clime-v3.2.0-20261103-101500-<serial>.log`. The folder keeps the newest 50 files, up to 200 MB in total.
**More → Open log folder** opens it. Turn console files off in **Settings → Console**, or per probe in **⋯**.

---

## Reconnecting

When the link drops (the device was reset, lost power, or the cable was pulled), the console connects again by itself
and the device bar shows **Reconnecting…** with the reason. After a reset or a flash, the console reports
**Connected** only once the firmware has booted; a command typed in the meantime is sent then.

Next: [Bluetooth](./bluetooth.md).
