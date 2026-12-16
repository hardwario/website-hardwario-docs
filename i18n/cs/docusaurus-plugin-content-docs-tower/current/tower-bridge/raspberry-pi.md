---
slug: raspberry-pi
title: Raspberry Pi
title_meta: "Raspberry Pi (TOWER Bridge)"
description: Jak na Raspberry Pi u modulu Bridge Module spustit tower-bridge-cli jako službu a sledovat ho z aplikace TOWER Bridge na jiném počítači.
---

# Raspberry Pi {#raspberry-pi}

Tato stránka ukazuje, jak na Raspberry Pi spustit `tower-bridge-cli` jako službu a jak toto Raspberry Pi sledovat z aplikace TOWER Bridge na jiném počítači.

Služba dělá totéž co aplikace, jen bez okna: ukládá historii, hlídá limity upozornění, publikuje do MQTT a poskytuje REST API, metriky pro Prometheus a MCP podle svého nastavení. Nikdo nemusí být přihlášený.

## Instalace balíčku Debian {#install-the-debian-package}

Na stránce [**nejnovějšího vydání**](https://github.com/hardwario/tower-bridge/releases/latest) jsou balíčky Debian pro Raspberry Pi OS:

| Raspberry Pi OS | Soubor |
|---|---|
| 64bitový | `tower-bridge-cli_<version>-1_arm64.deb` |
| 32bitový (Raspberry Pi 2 nebo novější, ne Pi 1, Zero ani Zero W) | `tower-bridge-cli_<version>-1_armhf.deb` |

Balíček nainstalujte pomocí `apt`:

```sh
sudo apt install ./tower-bridge-cli_<version>-1_arm64.deb
```

Balíček nainstaluje `tower-bridge-cli`, pravidlo udev a systémovou službu `tower-bridge`. Služba se spustí hned a pak při každém startu systému. Spouští `tower-bridge-cli run` pod uživatelem `tower-bridge` a data ukládá do `/var/lib/tower-bridge`.

Stav služby a její log ukážou tyto příkazy:

```sh
systemctl status tower-bridge
journalctl -u tower-bridge -f
```

Jádra pro Raspberry Pi neobsahují ovladač `hid-ft260`, takže `tower-bridge-cli` komunikuje s modulem Bridge Module přímo přes USB a Raspberry Pi nepotřebuje modul `i2c-dev` popsaný na stránce [**Instalace**](installation.md).

## Změna nastavení {#change-the-settings}

Složka s daty patří uživateli `tower-bridge`. Všechny ostatní příkazy proto spouštějte pod tímto uživatelem a s touto složkou. Příkaz spuštěný pod vaším uživatelem používá vaši vlastní složku s daty: službu nevidí a otevře Bridge Module současně s ní, čímž se přenosy I²C obou programů pomíchají.

Když služba běží, `config set` změnu odmítne, proto ji nejdřív zastavte:

```sh
sudo systemctl stop tower-bridge
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge config set api.enabled true
sudo systemctl start tower-bridge
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge status
```

## Povolení přístupu ze sítě {#allow-access-from-the-network}

Aby šlo Raspberry Pi sledovat z jiného počítače, musí jeho API server přijímat spojení ze sítě. Při zastavené službě nastavte stejným způsobem tyto klíče:

| Klíč | Hodnota | Co dělá |
|---|---|---|
| `api.enabled` | `true` | Zapne API server. Jeho port je 8180. |
| `api.allow_lan` | `true` | Naslouchá v síti. Každý požadavek z jiného počítače musí nést přístupový token. |
| `api.allow_control` | `true` | Volitelné. Jiný počítač pak může přepínat relé, zapisovat do tagu NFC Tag a měnit limity upozornění. |
| `api.tls` | `true` | Volitelné. Šifruje spojení pomocí HTTPS. |

Přístupový token vypíše tento příkaz:

```sh
sudo -u tower-bridge tower-bridge-cli --data-dir /var/lib/tower-bridge config get api.token
```

Bez `sudo -u tower-bridge` a `--data-dir` příkaz čte vaši vlastní složku s daty a vypíše jiný token.

Se zapnutým `api.tls` služba při prvním startu vytvoří certifikát podepsaný sám sebou. Jeho otisk (SHA-256) je v logu a ve výstupu příkazu `status`. Druhý počítač podle tohoto otisku certifikát ověřuje.

Bez HTTPS jdou token i naměřené hodnoty po síti nešifrovaně. Raspberry Pi pak používejte jen v síti, které důvěřujete, nebo se připojte přes VPN, například Tailscale nebo WireGuard, která spojení také zašifruje.

API server se ohlašuje v místní síti (mDNS), takže ho aplikace na jiném počítači najde. Ohlašování vypne hodnota `false` klíče `api.announce`.

## Sledování z počítače {#follow-the-raspberry-pi-from-a-computer}

V aplikaci TOWER Bridge na druhém počítači:

1. Otevřete **Nastavení**, v části **Bridge** klikněte na **Přidat bridge** a vyplňte **Název** (například Kancelář), **Adresa** a **Přístupový token**. Adresa je název počítače nebo IP adresa, například `raspberrypi.local`, s `:port`, pokud port není 8180.
2. Se zapnutým `api.tls` zapněte také **Šifrované spojení (HTTPS)** a do pole **Otisk certifikátu** vložte otisk.
3. Bridge vyberte v nabídce nahoře v postranním panelu. **Tento počítač** tam znamená Bridge Module připojený k tomuto počítači.

Místo psaní adresy lze Raspberry Pi vybrat pod **Nalezeno v síti**. Výběr ho přidá jako nový bridge s jeho IP adresou a portem, zadejte proto jeho přístupový token.

Nástěnka, relé, GPS, NFC a upozornění pak fungují stejně jako s modulem Bridge Module připojeným k tomuto počítači. Grafy, stránka **Data** a oba exporty čtou historii uloženou na Raspberry Pi. Po výpadku spojení se aplikace připojí sama znovu.

Historii ukládá, limity upozornění hlídá a do MQTT publikuje Raspberry Pi. Limit změněný v aplikaci se uloží na Raspberry Pi a interval měření se nastavuje tam. Dokud aplikace sleduje vzdálený bridge, neběží v ní vlastní API server, takže příkazy `tower-bridge-cli` na tom počítači skončí s návratovým kódem 3.

## Odinstalace balíčku {#remove-the-package}

```sh
sudo apt remove tower-bridge-cli
```

`apt remove` zastaví službu a ponechá data i uživatele `tower-bridge`. `sudo apt purge tower-bridge-cli` smaže také `/var/lib/tower-bridge` s celou historií a nastavením a uživatele.

## Bez balíčku Debian {#without-the-debian-package}

Na jiných počítačích s Linuxem nebo bez balíčku spusťte `tower-bridge-cli` jako uživatelskou službu. Nespouštějte ji vedle služby z balíčku: obě by Bridge Module používaly současně.

1. Stáhněte z vydání archiv pro svůj systém: `aarch64-unknown-linux-gnu` pro 64bitový Raspberry Pi OS, `armv7-unknown-linux-gnueabihf` pro 32bitový.
2. Uložte `tower-bridge-cli` do `~/.local/bin`.
3. Nainstalujte pravidlo udev a přidejte se do skupiny `plugdev` podle záložky Linux na stránce [**Instalace**](installation.md).
4. Před prvním spuštěním nastavte vše potřebné příkazem `tower-bridge-cli config set`.

Do souboru `~/.config/systemd/user/tower-bridge.service` vložte tuto jednotku:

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

Potom ji spusťte:

```sh
systemctl --user daemon-reload
systemctl --user enable --now tower-bridge
journalctl --user -u tower-bridge -f
```

Uživatelská služba běží, jen když jste přihlášení. Aby běžela i po restartu bez přihlášení, spusťte `loginctl enable-linger $USER`.

Úplná reference příkazové řádky je v souboru [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md) v repozitáři.
