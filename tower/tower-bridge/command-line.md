---
slug: command-line
title: Command line
title_meta: "Command line (TOWER Bridge)"
description: tower-bridge-cli runs TOWER Bridge without a window, as a dashboard in the terminal, as commands for scripts or as a service.
---

# Command line

`tower-bridge-cli` is TOWER Bridge without a window: a dashboard in the terminal, commands for scripts and a service for a computer without a desktop, such as a Raspberry Pi.

## Install

Download the archive for your system from the [**latest release**](https://github.com/hardwario/tower-bridge/releases/latest), see the table in [**Installation**](installation.md#download), and put `tower-bridge-cli` in a folder on your `PATH`.

- **Linux:** install the udev rule from the archive as described in [**Installation**](installation.md#install-and-start).
- **macOS:** the first start checks the signature with Apple online. On a computer without internet access, run `xattr -d com.apple.quarantine tower-bridge-cli` once.
- **Raspberry Pi OS:** install the `.deb` package instead, see [**Raspberry Pi**](raspberry-pi.md).

## The dashboard

`tower-bridge-cli` with no command opens a dashboard in the terminal: the values of each channel with a short history, a chart, the relay, GPS, the NFC Tag and the log.

<img className="app-screenshot" src="/img/tower-bridge/cli-dashboard.webp" alt="The tower-bridge-cli dashboard in a terminal with the values of channels 0 and 1, a temperature chart, the relay, GPS, the NFC Tag and the log" width="875" height="508" />

| Key | Action |
|---|---|
| ↑ ↓ | Chooses the value shown in the chart |
| 1 2 3 | Shows the last hour, 24 hours or 7 days |
| t f | Switches the relay to TRUE or FALSE |
| p | Pulses the relay |
| i | Blinks the LED on the Bridge Module |
| r | Looks for modules again |
| n | Writes a URL to the NFC Tag |
| q | Quits |

The dashboard needs a terminal of at least 60 × 16 characters. With `--simulate` it shows a simulated Bridge Module with every module, whose data is kept apart from the real data.

## Commands

| Command | Does |
|---|---|
| `tower-bridge-cli status` | Shows the Bridge Module, its modules and the latest values |
| `tower-bridge-cli watch` | Prints a line for each reading until Ctrl+C |
| `tower-bridge-cli relay true` | Switches the Relay Module (`false` the other way) |
| `tower-bridge-cli relay pulse --ms 3000` | Switches the relay for 3 s, then back |
| `tower-bridge-cli gps` | Shows the position and the fix |
| `tower-bridge-cli nfc write hardwario.com/tower` | Writes a URL to the NFC Tag |
| `tower-bridge-cli io vdd true` | Switches on the supply on terminal VDD of the Sensor Module |
| `tower-bridge-cli lcd red --blink` | Sets the LED of the LCD Module |
| `tower-bridge-cli export --last 7d -o week.xlsx` | Exports the history of the last 7 days |
| `tower-bridge-cli alerts` | Shows the alert limits, the active alerts and the recent alert log |
| `tower-bridge-cli config set mqtt.host broker.local` | Changes a setting |

`--help` after any command lists its options. With `--json`, the commands print JSON in SI units with times in Unix milliseconds, and `watch` prints one object per line:

```sh
tower-bridge-cli --json watch | jq .
tower-bridge-cli export --from 2026-10-01 --to 2026-10-08 > october.csv
```

## The app and the command line together

`tower-bridge-cli` and the desktop app share one data folder, with the same settings and the same history:

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\com.hardwario.tower-bridge`, or a `data` folder next to the running `.exe` file |
| Linux | `~/.local/share/com.hardwario.tower-bridge` |
| macOS | `~/Library/Application Support/com.hardwario.tower-bridge` |

Only one program can use the Bridge Module. It is held by whichever runs: the desktop app, `tower-bridge-cli run` or the dashboard. The other commands then work like this:

- **Nothing runs:** the command opens the Bridge Module itself for a moment. Nothing is recorded or published.
- **The app runs with its API server on:** the command goes through the [**API**](api.md). Changes, such as switching the relay, need **Allow changes**.
- **The app runs without its API server:** the command stops with exit code 3 and says what holds the Bridge Module. Turn on **Enable API server** in **Settings → API & MCP**.

`export`, `alerts` and `config get` read the data folder and work at any time. `config set` refuses while the app or the service runs, because it would overwrite the change.

## Running as a service

`tower-bridge-cli run` does what the app does, without a window: it records the history, checks the alert limits, publishes to [**MQTT**](mqtt.md) and serves the [**API**](api.md), as the settings say. Set it up before the first start:

```sh
tower-bridge-cli config set mqtt.enabled true
tower-bridge-cli config set mqtt.host broker.local
tower-bridge-cli config set api.enabled true
```

It stops on Ctrl+C, SIGTERM or SIGHUP. On a Raspberry Pi, the `.deb` package installs it as a service that starts at boot, see [**Raspberry Pi**](raspberry-pi.md). Examples for systemd, launchd on macOS and Task Scheduler on Windows are in [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md) in the repository.

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Done |
| 1 | Error |
| 2 | An unknown command or option, an invalid value, or no terminal for the dashboard |
| 3 | Another program holds the Bridge Module, or a setting cannot change while the service runs |
| 4 | No Bridge Module, not the module the command needs, or no history yet |
| 130 | Stopped with Ctrl+C before it was done |

Errors go to stderr as `error: …`, often with a `hint: …` line that says what to do. For bringing up new hardware, `tower-bridge-cli toolbox` holds low-level tools, for example `tower-bridge-cli toolbox i2c-identify` names the chips of the modules and tags on each channel. All commands and options are in [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md).
