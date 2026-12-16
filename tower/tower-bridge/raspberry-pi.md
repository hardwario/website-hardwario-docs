---
slug: raspberry-pi
title: Raspberry Pi
title_meta: "Raspberry Pi (TOWER Bridge)"
description: Run tower-bridge-cli as a service on a Raspberry Pi next to the Bridge Module and follow it from the TOWER Bridge app on another computer.
---

# Raspberry Pi

This page shows how to run `tower-bridge-cli` as a service on a Raspberry Pi and how to follow that Raspberry Pi from the TOWER Bridge app on another computer.

The service does what the app does, without a window: it records the history, checks the alert limits, publishes to MQTT and serves the REST API, Prometheus metrics and MCP, as its settings say. Nobody needs to be logged in.

## Install the Debian package

The [**latest release**](https://github.com/hardwario/tower-bridge/releases/latest) has Debian packages for Raspberry Pi OS:

| Raspberry Pi OS | File |
|---|---|
| 64-bit | `tower-bridge-cli_<version>-1_arm64.deb` |
| 32-bit (Raspberry Pi 2 or newer, not a Pi 1, Zero or Zero W) | `tower-bridge-cli_<version>-1_armhf.deb` |

Install the package with `apt`:

```sh
sudo apt install ./tower-bridge-cli_<version>-1_arm64.deb
```

The package installs `tower-bridge-cli`, the udev rule and a system service `tower-bridge`. The service starts at once and at every boot. It runs `tower-bridge-cli run` as the user `tower-bridge` and keeps its data in `/var/lib/tower-bridge`.

Check the service and follow its log:

```sh
systemctl status tower-bridge
journalctl -u tower-bridge -f
```

Raspberry Pi kernels do not contain the `hid-ft260` driver, so `tower-bridge-cli` talks to the Bridge Module directly over USB and the Raspberry Pi does not need the `i2c-dev` module described on [**Installation**](installation.md).

## Change the settings

The data folder belongs to the user `tower-bridge`. Run every other command as that user and with that folder. A command run as yourself uses your own data folder: it does not see the service and opens the Bridge Module at the same time, which mixes up the I²C transfers of both programs.

`config set` refuses while the service runs, so stop it first:

```sh
sudo systemctl stop tower-bridge
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge config set api.enabled true
sudo systemctl start tower-bridge
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge status
```

## Allow access from the network

To follow the Raspberry Pi from another computer, its API server must accept connections from the network. With the service stopped, set these keys the same way as above:

| Key | Value | What it does |
|---|---|---|
| `api.enabled` | `true` | Switches the API server on. Its port is 8180. |
| `api.allow_lan` | `true` | Listens on the network. Every request from another computer must carry the access token. |
| `api.allow_control` | `true` | Optional. Lets the other computer switch the relay, write the NFC Tag and change alert limits. |
| `api.tls` | `true` | Optional. Encrypts the connection with HTTPS. |

Print the access token:

```sh
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge config get api.token
```

Without `sudo -u tower-bridge` and `--data-dir` the command reads your own data folder and prints a different token.

With `api.tls` on, the service creates a self-signed certificate at its first start. Its fingerprint (SHA-256) is in the log and in the output of `status`. The other computer checks the certificate against this fingerprint.

Without HTTPS the token and the readings travel over the network unencrypted. Then use the Raspberry Pi only on a network you trust, or connect through a VPN such as Tailscale or WireGuard, which also encrypts the connection.

The API server announces itself on the local network (mDNS), so the app on another computer can find it. To stop the announcement, set `api.announce` to `false`.

## Follow the Raspberry Pi from a computer

In the TOWER Bridge app on the other computer:

1. Open **Settings**, click **Add bridge** under **Bridge** and fill in the **Name** (for example Office), the **Address** and the **Access token**. The address is a host name or an IP address, for example `raspberrypi.local`, with `:port` when the port is not 8180.
2. With `api.tls` on, also switch on **Encrypted connection (HTTPS)** and paste the fingerprint into **Certificate fingerprint**.
3. Choose the bridge in the menu at the top of the sidebar. **This computer** there means the Bridge Module plugged into this computer.

Instead of typing the address, you can choose the Raspberry Pi under **Found on the network**. The choice adds it as a new bridge with its IP address and port, so enter its access token.

The dashboard, the relay, GPS, NFC and the alerts then work as with a Bridge Module plugged into this computer. The charts, the **Data** page and both exports read the history stored on the Raspberry Pi. The app reconnects by itself when the connection drops.

The Raspberry Pi records the history, checks the alert limits and publishes to MQTT. A limit changed in the app is saved on the Raspberry Pi, and the measurement interval is set there. While the app follows a remote bridge, it runs no API server of its own, so `tower-bridge-cli` commands on that computer stop with exit code 3.

## Remove the package

```sh
sudo apt remove tower-bridge-cli
```

`apt remove` stops the service and keeps the data and the user `tower-bridge`. `sudo apt purge tower-bridge-cli` also deletes `/var/lib/tower-bridge` with the whole history and the settings, and the user.

## Without the Debian package

On other Linux computers, or without the package, run `tower-bridge-cli` as a user service. Do not run it next to the service from the package: both would use the Bridge Module at once.

1. Download the archive for your system from the release: `aarch64-unknown-linux-gnu` for 64-bit Raspberry Pi OS, `armv7-unknown-linux-gnueabihf` for 32-bit.
2. Put `tower-bridge-cli` in `~/.local/bin`.
3. Install the udev rule and join the `plugdev` group as described on [**Installation**](installation.md) in the Linux tab.
4. Configure the settings with `tower-bridge-cli config set` before the first start.

Put this unit in `~/.config/systemd/user/tower-bridge.service`:

```ini
[Unit]
Description=TOWER Bridge
After=network-online.target

[Service]
ExecStart=%h/.local/bin/tower-bridge-cli run
Restart=on-failure
RestartSec=5

[Install]
WantedBy=default.target
```

Then start it:

```sh
systemctl --user daemon-reload
systemctl --user enable --now tower-bridge
journalctl --user -u tower-bridge -f
```

A user service runs only while you are logged in. To keep it running after a reboot without a login, run `loginctl enable-linger $USER`.

The full reference of the command line is in [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md) in the repository.
