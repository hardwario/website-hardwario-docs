---
slug: command-line
title: Příkazová řádka
title_meta: "Příkazová řádka (TOWER Bridge)"
description: Nástroj tower-bridge-cli spouští TOWER Bridge bez okna, jako nástěnku v terminálu, jako příkazy pro skripty nebo jako službu.
---

# Příkazová řádka {#command-line}

`tower-bridge-cli` je TOWER Bridge bez okna: nástěnka v terminálu, příkazy pro skripty a služba pro počítač bez grafického prostředí, například Raspberry Pi.

## Instalace {#install}

Stáhněte archiv pro svůj systém ze stránky [**nejnovějšího vydání**](https://github.com/hardwario/tower-bridge/releases/latest), viz tabulku v části [**Instalace**](installation.md#download), a dejte `tower-bridge-cli` do složky, která je v `PATH`.

- **Linux:** nainstalujte pravidlo udev z archivu podle stránky [**Instalace**](installation.md#install-and-start).
- **macOS:** při prvním spuštění se podpis ověřuje u Applu online. Na počítači bez přístupu k internetu jednou spusťte `xattr -d com.apple.quarantine tower-bridge-cli`.
- **Raspberry Pi OS:** nainstalujte místo archivu balíček `.deb`, viz [**Raspberry Pi**](raspberry-pi.md).

## Nástěnka {#the-dashboard}

`tower-bridge-cli` bez příkazu otevře nástěnku v terminálu: hodnoty každého kanálu s krátkou historií, graf, relé, GPS, NFC Tag a protokol.

<img className="app-screenshot" src="/img/tower-bridge/cli-dashboard.webp" alt="Nástěnka tower-bridge-cli v terminálu s hodnotami kanálů 0 a 1, grafem teploty, relé, GPS, NFC Tagem a protokolem" width="875" height="508" />

| Klávesa | Akce |
|---|---|
| ↑ ↓ | Vybere hodnotu zobrazenou v grafu |
| 1 2 3 | Ukáže poslední hodinu, 24 hodin nebo 7 dní |
| t f | Přepne relé na TRUE nebo FALSE |
| p | Pošle impulz na relé |
| i | Rozbliká LED na modulu Bridge Module |
| r | Znovu vyhledá moduly |
| n | Zapíše URL do NFC Tagu |
| q | Ukončí nástěnku |

Nástěnka potřebuje terminál o velikosti aspoň 60 × 16 znaků. S `--simulate` ukáže simulovaný Bridge Module se všemi moduly, jehož data se ukládají odděleně od skutečných.

## Příkazy {#commands}

| Příkaz | Co dělá |
|---|---|
| `tower-bridge-cli status` | Ukáže Bridge Module, jeho moduly a poslední hodnoty |
| `tower-bridge-cli watch` | Vypisuje řádek pro každé měření až do Ctrl+C |
| `tower-bridge-cli relay true` | Přepne Relay Module (`false` opačně) |
| `tower-bridge-cli relay pulse --ms 3000` | Přepne relé na 3 s a pak zpět |
| `tower-bridge-cli gps` | Ukáže polohu a stav fixu |
| `tower-bridge-cli nfc write hardwario.com/tower` | Zapíše URL do NFC Tagu |
| `tower-bridge-cli io vdd true` | Zapne napájení na svorce VDD modulu Sensor Module |
| `tower-bridge-cli lcd red --blink` | Nastaví LED modulu LCD Module |
| `tower-bridge-cli export --last 7d -o week.xlsx` | Exportuje historii za posledních 7 dní |
| `tower-bridge-cli alerts` | Ukáže limity upozornění, aktivní upozornění a nedávný záznam upozornění |
| `tower-bridge-cli config set mqtt.host broker.local` | Změní nastavení |

`--help` za libovolným příkazem vypíše jeho volby. S `--json` vypisují příkazy JSON v jednotkách SI s časy v milisekundách Unixového času a `watch` vypisuje jeden objekt na řádek:

```sh
tower-bridge-cli --json watch | jq .
tower-bridge-cli export --from 2026-10-01 --to 2026-10-08 > october.csv
```

## Aplikace a příkazová řádka současně {#the-app-and-the-command-line-together}

`tower-bridge-cli` a aplikace pro počítač sdílejí jednu složku s daty, tedy stejná nastavení i stejnou historii:

| Systém | Složka |
|---|---|
| Windows | `%LOCALAPPDATA%\com.hardwario.tower-bridge` nebo složka `data` vedle spuštěného souboru `.exe` |
| Linux | `~/.local/share/com.hardwario.tower-bridge` |
| macOS | `~/Library/Application Support/com.hardwario.tower-bridge` |

Bridge Module může používat jen jeden program. Drží ho ten, který běží: aplikace, `tower-bridge-cli run` nebo nástěnka. Ostatní příkazy pak fungují takto:

- **Nic neběží:** příkaz si Bridge Module na chvíli otevře sám. Nic se neukládá ani nepublikuje.
- **Aplikace běží se zapnutým API serverem:** příkaz jde přes [**API**](api.md). Změny, například přepnutí relé, vyžadují **Povolit změny**.
- **Aplikace běží bez API serveru:** příkaz skončí s kódem 3 a vypíše, co Bridge Module drží. Zapněte **Zapnout API server** v **Nastavení → API a MCP**.

`export`, `alerts` a `config get` čtou složku s daty a fungují kdykoli. `config set` odmítne změnu, dokud běží aplikace nebo služba, protože ta by změnu přepsala.

## Běh jako služba {#running-as-a-service}

`tower-bridge-cli run` dělá totéž co aplikace, jen bez okna: ukládá historii, hlídá limity upozornění, publikuje do [**MQTT**](mqtt.md) a nabízí [**API**](api.md), podle toho, co je v nastavení. Nastavte ho před prvním spuštěním:

```sh
tower-bridge-cli config set mqtt.enabled true
tower-bridge-cli config set mqtt.host broker.local
tower-bridge-cli config set api.enabled true
```

Skončí po Ctrl+C, SIGTERM nebo SIGHUP. Na Raspberry Pi ho balíček `.deb` nainstaluje jako službu, která se spouští při startu, viz [**Raspberry Pi**](raspberry-pi.md). Příklady pro systemd, launchd na macOS a Plánovač úloh ve Windows jsou v souboru [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md) v repozitáři.

## Návratové kódy {#exit-codes}

| Kód | Význam |
|---|---|
| 0 | Hotovo |
| 1 | Chyba |
| 2 | Neznámý příkaz nebo volba, neplatná hodnota nebo chybí terminál pro nástěnku |
| 3 | Bridge Module drží jiný program, nebo nastavení nejde změnit, dokud běží služba |
| 4 | Chybí Bridge Module, modul, který příkaz potřebuje, nebo zatím žádná historie |
| 130 | Zastaveno pomocí Ctrl+C před dokončením |

Chyby jdou na stderr jako `error: …`, často s řádkem `hint: …`, který radí, co dělat. Pro oživování nového hardwaru obsahuje `tower-bridge-cli toolbox` nízkoúrovňové nástroje, například `tower-bridge-cli toolbox i2c-identify` pojmenuje čipy modulů a tagů na každém kanálu. Všechny příkazy a volby jsou v souboru [**docs/cli.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/cli.md).
