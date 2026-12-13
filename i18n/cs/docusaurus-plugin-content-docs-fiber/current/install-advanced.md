---
slug: install-advanced
title: Pokročilá instalace
description: "FIBER bez aplikace pro počítač: fiber-setup-cli v terminálu, soubor s obrazem pro vlastní nástroje nebo platforma FIBER na vlastním Raspberry Pi OS."
title_meta: "Pokročilá instalace (FIBER)"
---

# Pokročilá instalace {#advanced-installation}

Obvyklá cesta je aplikace pro počítač, viz [Instalace](/fiber/installation/). Tato stránka popisuje
ostatní cesty: totéž z terminálu, soubor s obrazem pro vlastní nástroje a platformu FIBER na
Raspberry Pi OS, který jste zapsali sami.

## FIBER Setup na příkazovém řádku {#fiber-setup-on-the-command-line}

`fiber-setup-cli` dělá totéž co aplikace, z terminálu, vždy pro jeden FIBER. Každé
[vydání aplikace FIBER Setup](https://github.com/hardwario/fiber-setup/releases/latest) ho obsahuje
vedle aplikace: `fiber-setup-cli-<version>-windows-x64.zip`, `fiber-setup-cli-<version>-macos-universal.zip`
a `fiber-setup-cli-<version>-linux-x86_64.tar.gz`. Rozbalte ho kamkoli a složku `usbboot` nechte
vedle programu: FIBER se přes USB spouští pomocí souborů v ní.

```sh
fiber-setup-cli devices             # FIBERs on USB and the disks on this computer
fiber-setup-cli image               # download, check and unpack the image
fiber-setup-cli access --install    # Linux: allow USB access; Windows: install the USB driver
fiber-setup-cli boot                # start a FIBER over USB; nothing is written
fiber-setup-cli components          # the FIBER platform's release and its components
```

Uveďte FIBER do režimu BOOT a připojte ho jako pro aplikaci (propojka na `BOOT`, kabel USB-B,
napájení, `RESET`) a pak ho zapište:

```sh
FIBER_SETUP_PASSWORD=... FIBER_SETUP_WIFI_PASSWORD=... \
  fiber-setup-cli flash --hostname fiber --wifi-ssid MyWifi --country CZ \
    --ssh-key ~/.ssh/id_ed25519.pub --components agent,node-red,chirpstack --mqtt-lan
```

- **`--mqtt-lan`** otevře MQTT pro síť na portu 1884, **`--mqtt-tls`** přes TLS na portu 8883
  ([MQTT přes TLS](/fiber/mqtt-tls/)); obojí s přihlášením.
- **Hesla** se berou z prostředí, takže neskončí v historii shellu.
- **`--components none`** zapíše systém, ve kterém není nic zapnuté.
- **`fiber-setup-cli find fiber`** hledá `fiber.local` ve vaší síti a řekne, jak daleko je jeho
  první start.
- `fiber-setup-cli <command> --help` vypíše všechny volby.

## Soubor s obrazem pro vlastní nástroje {#an-image-file-for-your-own-tools}

`--to-file` zapíše stejný obraz s vaším nastavením místo do zařízení FIBER do souboru. Žádný FIBER
k tomu není potřeba:

```sh
FIBER_SETUP_PASSWORD=... fiber-setup-cli flash --components agent,node-red --to-file fiber.img
fiber-setup-cli inspect fiber.img   # the first-start files on an image or a FIBER's memory
```

Zapište ho kterýmkoli nástrojem, který umí zapsat eMMC modulu Compute Module 4, například
[rpiboot](https://github.com/raspberrypi/usbboot) od Raspberry Pi a Raspberry Pi Imager. Každý
FIBER zapsaný z jednoho souboru dostane stejné nastavení, včetně názvu zařízení (`--hostname`).

## Platforma FIBER na vlastním Raspberry Pi OS {#the-fiber-platform-on-your-own-raspberry-pi-os}

Platforma FIBER se nainstaluje i na **Raspberry Pi OS Lite (64bitový, trixie)** zapsaný jiným
způsobem. Na rozdíl od hotového obrazu se přitom každá součást stahuje z vlastního zdroje balíčků,
takže FIBER potřebuje internet.

1. Uveďte FIBER do režimu BOOT (propojka na `BOOT`, kabel USB-B, napájení, `RESET`) a na počítači
   spusťte [`rpiboot`](https://github.com/raspberrypi/usbboot): paměť zařízení FIBER se objeví jako
   disk USB.
2. Zapište Raspberry Pi OS Lite (64bitový) pomocí
   [Raspberry Pi Imager](https://www.raspberrypi.com/software/) (zařízení je *Raspberry Pi 4*, kam
   patří i Compute Module 4), s uživatelem, SSH a vaší sítí.
3. Spusťte FIBER (propojku sundejte z `BOOT`, `RESET`), přihlaste se a do
   `/boot/firmware/fiber-seed.yaml` zapište součásti a přihlášení pro služby:

   ```yaml
   schema: 1
   components: {base: true, mosquitto: true, agent: true, node-red: true}
   settings: {mqtt: {lan: false}}
   login: {user: fiber, password: "a password of at least 8 characters"}
   ```

4. Spusťte instalátor nejnovějšího vydání:

   ```sh
   curl -fsSL https://github.com/hardwario/fiber-platform/releases/latest/download/install.sh | sudo bash
   ```

   Nainstaluje vydání do `/opt/fiber`, převezme seed a smaže ho, zprovozní součásti a restartuje
   FIBER, když se změnila jeho zaváděcí konfigurace. Při dalším spuštění nic nezmění.

Instalátor nese kontrolní součet vydání, které instaluje. Chcete-li ověřit samotný instalátor,
stáhněte ho ze [stránky vydání](https://github.com/hardwario/fiber-platform/releases/latest) spolu
se souborem `SHA256SUMS`, nebo ověřte jeho atestaci:
`gh attestation verify install.sh --repo hardwario/fiber-platform`.

:::warning

Nepřidávejte do `/boot/firmware/config.txt` řádky, které zapínají standardní sběrnici SPI
(`dtparam=spi=on`) nebo ovladač 1-Wire na GPIO (`dtoverlay=w1-gpio`): na zařízení FIBER zaberou
piny, které deska používá pro své mikrokontroléry a pro svůj vlastní master 1-Wire. Platforma
zapisuje řádky, které deska potřebuje, mezi `# BEGIN FIBER PLATFORM` a `# END FIBER PLATFORM`
a `fiber doctor` ohlásí každý řádek, který desku vyřazuje z provozu.

:::
