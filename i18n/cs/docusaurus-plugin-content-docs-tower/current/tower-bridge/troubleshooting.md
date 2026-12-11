---
slug: troubleshooting
title: Řešení problémů
title_meta: "Řešení problémů (TOWER Bridge)"
description: Časté potíže s aplikací TOWER Bridge a modulem Bridge Module, jejich obvyklá příčina a postup, jak je odstranit.
---

# Řešení problémů {#troubleshooting}

Začněte tím, co vidíte. Každá odpověď uvádí obvyklou příčinu a postup a odkazuje na stránku s podrobnostmi.

## Připojení {#connection}

### Aplikace vyzývá k připojení modulu Bridge Module {#the-app-asks-you-to-connect-the-bridge-module}

Aplikace Bridge Module nevidí. Zkontrolujte kabel USB a Bridge Module znovu zapojte. Aplikace ho najde sama během několika sekund. Na Linuxu také ověřte, že je nainstalované pravidlo udev.

Podrobnosti: [**Připojení modulu Bridge Module**](installation.md#connect-the-bridge-module).

### Bridge Module je používán {#the-bridge-module-is-in-use}

Bridge Module má otevřený jiný program, například enmon nebo HARDWARIO Playground. V jednu chvíli ho může používat jen jeden program. Zavřete ho a TOWER Bridge se připojí automaticky.

Podrobnosti: [**Připojení modulu Bridge Module**](installation.md#connect-the-bridge-module).

### Už běží jiný TOWER Bridge {#another-tower-bridge-is-already-running}

Bridge Module a složku s daty aplikace drží `tower-bridge-cli run` nebo nástěnka `tower-bridge-cli`. Ukončete ho a spusťte aplikaci znovu.

Podrobnosti: [**Příkazová řádka**](command-line.md#the-app-and-the-command-line-together).

### Chybí oprávnění k Bridge Module (Linux) {#no-permission-to-open-the-bridge-module-linux}

Váš uživatel nesmí Bridge Module otevřít. Nainstalujte pravidlo udev z vydání a potom Bridge Module odpojte a znovu zapojte. Pro službu nebo relaci SSH přidejte uživatele také do skupiny `plugdev`.

Pruh s oznámením v aplikaci nabízí příkaz, který zapíše pravidlo jen pro uživatele přihlášeného přímo u počítače. Soubor s pravidlem z vydání pokrývá i skupinu `plugdev`.

Podrobnosti: [**Instalace**](installation.md#install-and-start), záložka Linux.

### Modul jádra i2c-dev není načten (Linux) {#kernel-module-i2c-dev-is-not-loaded-linux}

Bridge Module převzal ovladač jádra `hid-ft260` a aplikace se k němu dostane jen přes modul `i2c-dev`. Modul načtěte a nastavte, aby se načítal i po restartu:

```sh
sudo modprobe i2c-dev
echo i2c-dev | sudo tee /etc/modules-load.d/i2c-dev.conf
```

Podrobnosti: [**Instalace**](installation.md#install-and-start), záložka Linux.

## Senzory a hodnoty {#sensors-and-values}

### Senzory nenalezeny {#no-sensors-found}

Bridge Module je připojený, ale neodpovídá Climate Module ani žádný tag. Zkontrolujte, že jsou moduly a tagy pevně zasunuté, a stiskněte **Hledat znovu** na kartě **TOWER Bridge Module**. **Nastavení → Měření → Kanály I²C** nechte na **Automaticky**, nebo zvolte kanál, na kterém jsou. Modul, který stránka [**Podporované moduly a tagy**](supported-modules.md) uvádí jako nefunkční, se neobjeví nikdy.

Podrobnosti: [**Zapojení a kanály I²C**](wiring.md#check-where-the-app-found-them).

### Hodnoty jsou chybné {#the-values-are-wrong}

Dva čipy se stejnou adresou na jednom kanálu odpovídají zároveň, například Lux Meter Tag vedle modulu Climate Module. Jeden z nich přesuňte na druhý kanál. Když je připojeno víc modulů Bridge Module, ostatní odpojte, protože by se mohly smíchat hodnoty z různých sestav.

Podrobnosti: [**Dva čipy na jedné adrese**](wiring.md#two-chips-at-one-address), [**Karta Bridge Module**](dashboard.md#bridge-module-card).

### Stav relé je Neznámý {#the-relay-state-is-unknown}

Relé si polohu drží i bez napájení a aplikace ji neumí přečíst. Po výpadku napájení je stav neznámý, dokud relé jednou nepřepnete tlačítkem **Aktivovat TRUE** nebo **Aktivovat FALSE**.

Podrobnosti: [**Relay Module**](module-controls.md#relay-module).

## Oznámení {#notifications}

### Oznámení nechodí {#notifications-do-not-arrive}

Povolte oznámení pro TOWER Bridge v nastavení systému a pak na stránce **Upozornění** stiskněte **Odeslat** u položky **Zkušební oznámení**. Na macOS otevře **Otevřít nastavení** správné místo, když jsou oznámení vypnutá. Upozornění fungují jen tehdy, když aplikace běží, proto ji z nabídky ikony neukončujte.

Podrobnosti: [**Ověření, že oznámení dorazí**](alerts.md#check-that-notifications-arrive).

## Linux {#linux-desktop}

### Okno zůstane prázdné {#the-window-stays-blank}

Na některých sestavách s Waylandem a grafikou NVIDIA zůstane okno nástěnky prázdné. Spusťte aplikaci s touto proměnnou:

```sh
WEBKIT_DISABLE_DMABUF_RENDERER=1 ./tower-bridge-*-linux-x86_64.AppImage
```

## Příkazová řádka {#command-line}

### Příkaz skončí kódem 3 {#a-command-stops-with-exit-code-3}

Bridge Module drží jiný program, nebo jste spustili `config set`, zatímco běží aplikace nebo služba.

- Když Bridge Module drží aplikace pro počítač, zapněte **Zapnout API server** v **Nastavení → API a MCP**. Příkazy pak jdou přes API.
- Před `config set` aplikaci nebo službu ukončete.

Podrobnosti: [**Aplikace a příkazová řádka současně**](command-line.md#the-app-and-the-command-line-together), [**Návratové kódy**](command-line.md#exit-codes).
