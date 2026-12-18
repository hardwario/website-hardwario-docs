---
slug: command-line
title: Command line
description: "hwio, the command line of HARDWARIO Monitor: console, flashing and Bluetooth in a terminal, JSON output and exit codes for scripts, and the MCP server."
---

# Command line

`hwio` is the command-line tool of HARDWARIO Monitor. It does what the desktop app does, without a window, and adds
output for scripts and an MCP server for AI assistants. It shares the settings, the command history, the console files
and the J-Link library with the app. Its output is always in English.

Where `hwio` is after installation: on the `PATH` with the Windows MSI and the .deb package, inside the app bundle on
macOS, and behind `hwio` as the first argument of the AppImage. **Settings → About → Command line** shows the full path.
See [Install the app](./install.md).

---

## Everyday use

```sh
hwio doctor                                  # check the installation
hwio jlink list                              # the connected J-Link probes
hwio chester app console                     # the console of the application MCU
hwio chester app command "info show"         # one shell command, print the answer
hwio chester app info save                   # info show + config show into a file
hwio chester app flash firmware.hex          # flash a HEX file
hwio chester app flash <firmware ID>         # flash catalog firmware by its 32-digit ID
hwio chester lte flash --guided              # guided LTE firmware update
hwio chester lrw flash                       # lora-modem to the LoRaWAN module (guided)
hwio ble scan                                # CHESTER devices nearby
hwio ble console -a F1:22:33:44:55:66        # the console over Bluetooth
hwio diag report                             # diagnostic report for HARDWARIO Support
```

`--help` after any command lists its options. With several probes connected, choose one with `-n <serial>`.

In the interactive console <kbd>F4</kbd> reconnects, and <kbd>Ctrl</kbd>+<kbd>C</kbd> on an empty line or
<kbd>Ctrl</kbd>+<kbd>D</kbd> quits. A command piped into the console is sent as if typed:

```sh
echo "app config show" | hwio chester app console
```

Use `hwio chester lte flash --guided` for the LTE firmware. A plain `hwio chester lte flash` can fail while the
application firmware runs, because the application may reset the LTE MCU during the update.

---

## Scripts

With `--json`, `hwio` prints one JSON object per line: `"ok": true` with `data`, or `"ok": false` with an `error`
object (`code`, `message`, `cause`, `suggestion`). Logs never go to the output.

```sh
hwio --json chester app pib read | jq .data
hwio --json chester app command version | jq -r '.data.output[]'
```

Commands that erase or recover the device ask first; in a script, or with `--json`, add `--yes`. Flashing,
erasing the application and resetting never ask. The exit code tells the kind of failure and
does not change between versions:

| Code | Meaning |
|---|---|
| 0 | Success |
| 2 | Wrong arguments or options, or a confirmation is needed (`--yes`) |
| 3 | A file was not found or could not be read or written |
| 4 | J-Link Software or nRF Util missing or too old; Bluetooth missing or off |
| 5 | J-Link probe not found or busy |
| 6 | The device does not respond, has no power or no console, or is protected |
| 7 | Invalid firmware image, failed verification, unknown catalog ID |
| 8 | Download or catalog failure |
| 9 | Timeout |
| 130 | Cancelled |

---

## Migrating from the hardwario tool

`hwio` replaces the `hardwario` command of [py-hardwario](https://pypi.org/project/hardwario/) for CHESTER (see
[Command line tools](/chester/developer-tools/command-line-tools)). The commands and options have the same names, so
most scripts keep working when you replace `hardwario` with `hwio`:

```sh
hardwario chester app flash firmware.hex      # before
hwio chester app flash firmware.hex           # now
```

`hwio` needs no Python and no nrfjprog. It uses SEGGER J-Link Software directly, and nRF Util only for the LTE modem
firmware.

---

## AI assistants (MCP)

`hwio mcp` runs an MCP server, so an AI assistant can read the console of your devices and send shell commands. With
**Claude Code**, for example:

```sh
claude mcp add --transport stdio hwio -- hwio mcp
```

Without `--allow`, the assistant can read but not change the device. `--allow flash` also allows flashing,
`--allow erase` erasing and recovering, and `--allow all` everything; no tool ever writes the Product Information
Block. **Settings → AI assistants (MCP)** in the app shows the full path of `hwio` for the configuration of other
clients.

The desktop app can also run the server itself, over HTTP: turn on **Allow AI assistants to use HARDWARIO Monitor**
in **Settings → AI assistants (MCP)**. The section shows the address, the token and ready-made configurations for
Claude Code and Claude Desktop.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-settings-ai-assistants.webp" alt="Settings at AI assistants (MCP) with the switch on and the server listening, the server address, the masked token, and ready-made configurations for Claude Code and Claude Desktop" width="800" height="500" loading="lazy" />

---

The complete reference, with every command, option and error code, is in the
[command-line documentation](https://github.com/hardwario/monitor/blob/main/docs/en/cli.md) and the
[MCP documentation](https://github.com/hardwario/monitor/blob/main/docs/en/mcp.md) on GitHub.

Next: [Keyboard shortcuts](./keyboard-shortcuts.md).
