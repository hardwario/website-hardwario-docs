---
slug: hardwario-monitor
title: HARDWARIO Monitor
description: "HARDWARIO Monitor 2 pro CHESTER: konzole přes J-Link nebo Bluetooth, nahrávání aplikačního firmwaru, firmwaru LTE a modulu LoRaWAN a příkazový řádek hwio."
---

# HARDWARIO Monitor {#hardwario-monitor}

**HARDWARIO Monitor** je nástroj pro konzoli, logy a nahrávání firmwaru do zařízení CHESTER. Běží ve Windows, macOS
a Linuxu jako desktopová aplikace i jako nástroj příkazového řádku `hwio` a se zařízením komunikuje přes programátor
SEGGER J-Link nebo přes Bluetooth LE.

V aplikaci HARDWARIO Monitor můžete:

- sledovat shell a log zařízení vedle sebe, s vyhledáváním, filtry, historií příkazů a dávkovými soubory;
- nahrát aplikační firmware ze souboru `.hex` nebo z katalogu firmwaru a aktualizovat firmware LTE a modulu LoRaWAN;
- resetovat, mazat a obnovovat MCU, aniž by se změnil blok informací o produktu;
- sdílet konzoli s podporou HARDWARIO;
- dělat totéž ze skriptů pomocí `hwio`, který spouští i server MCP pro AI asistenty.

:::info Kandidát na vydání

Tato stránka popisuje **HARDWARIO Monitor 2.0**, který se testuje jako kandidát na vydání (2.0.0-rc.7 ze 17. prosince
2026). Problémy hlaste v [seznamu issues](https://github.com/hardwario/monitor/issues) a přiložte diagnostickou zprávu
(**Nápověda → Vytvořit diagnostickou zprávu…**). HARDWARIO Monitor 1.2.6 je dál k dispozici na
[stránce vydání](https://github.com/hardwario/hio-monitor/releases/tag/v1.2.6) a lze ho nainstalovat vedle verze 2,
dokud ji verze 2 nenahradí.

:::

## Co potřebujete {#what-you-need}

- Zařízení CHESTER napájené z baterií nebo přes napájecí vstup USB-C.
- Pro konzoli přes kabel a pro nahrávání firmwaru: programátor [SEGGER J-Link](../developer-tools/segger-j-link.md)
  a **SEGGER J-Link Software and Documentation Pack 8.00 nebo novější**.
- Jen pro firmware modemu LTE: **Nordic nRF Util**.
- Pro konzoli přes Bluetooth: počítač s Bluetooth LE. Programátor ani kabel nejsou potřeba.

J-Link Software a nRF Util nejsou součástí balíčků. HARDWARIO Monitor používá vaši vlastní instalaci a v aplikaci
odkazuje na správné stažení.

## Instalace {#install}

Stáhněte balíček pro svůj systém ze [stránky vydání](https://github.com/hardwario/monitor/releases). Každý balíček
obsahuje aplikaci i `hwio`.

| Systém | Soubor |
|---|---|
| Windows 10 22H2 nebo novější, 64bitové | `hwio-monitor-<verze>-windows-x64.msi`, nebo `hwio-monitor-<verze>-windows-x64-portable.zip` pro spuštění bez instalace |
| macOS 13.3 nebo novější, Apple silicon i Intel | `hwio-monitor-<verze>-macos-universal.dmg` |
| Ubuntu 24.04 nebo novější, Debian 13 nebo novější | `hardwario-monitor_<verze>_amd64.deb` |
| Ubuntu 22.04 nebo novější a další Linux x86-64 s glibc 2.35 nebo novější | `hwio-monitor-<verze>-x86_64.AppImage` |

- **Windows:** spusťte MSI. Nainstaluje se pro všechny uživatele a přidá `hwio` do `PATH`. Dokud nové vydání
  SmartScreen nezná, může Windows nejdřív varovat: zvolte **Další informace → Přesto spustit**.
- **macOS:** přetáhněte **HARDWARIO Monitor** do složky **Aplikace**. `hwio` je uvnitř balíčku aplikace; **Nastavení →
  O aplikaci → Příkazový řádek** ukáže příkaz, který na něj vytvoří odkaz v `/usr/local/bin`.
- **Linux .deb:** `sudo apt install ./hardwario-monitor_<verze>_amd64.deb`. Balíček nainstaluje i pravidlo udev, které
  vám zpřístupní J-Link.
- **Linux AppImage:** nastavte souboru právo ke spuštění a spusťte ho. Pravidlo udev pro J-Link nainstalujte jednou
  sami a pak J-Link odpojte a znovu připojte:

  ```sh
  echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="1366", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/60-hardwario-jlink.rules
  sudo udevadm control --reload-rules && sudo udevadm trigger
  ```

Potom instalaci zkontrolujte:

```sh
hwio doctor
```

`hwio doctor` zkontroluje J-Link Software, nRF Util, přístup k programátoru přes USB, připojené programátory
a Bluetooth a ke každému nalezenému problému napíše, co dělat. Aplikace provede stejné kontroly v průvodci nastavením
při prvním spuštění.

## Připojení přes J-Link {#connect-over-j-link}

1. Připojte J-Link k počítači přes USB a ke
   [konektoru APP](../developer-tools/segger-j-link.md#segger-j-link-to-app-port-connection) zařízení CHESTER.
2. Spusťte **HARDWARIO Monitor**. Karta **Nové zařízení** zobrazí programátory J-Link připojené k počítači.
3. Vyberte programátor, jako zařízení ponechte **CHESTER** a zvolte cíl: **app** nebo **lte**.
4. Klikněte na **Připojit**.

Lišta zařízení nahoře na kartě ukazuje stav, například **Připojeno · 3.30 V**. Pokud si zapojením nejste jistí,
tlačítko **Provést mě** otevře průvodce, který zkontroluje programátor, kabel a napájení a pak se připojí.

CHESTER má dva MCU, kterým HARDWARIO Monitor říká cíle:

| Cíl | MCU | Co můžete dělat |
|---|---|---|
| `app` | aplikační MCU (nRF52840) | konzole a log, nahrání firmwaru, smazání, reset, obnovení |
| `lte` | LTE MCU (nRF9160 nebo nRF9151) | nahrání firmwaru LTE a modemu, smazání, reset, obnovení; nemá konzoli |

Každé zařízení se otevře na vlastní kartě, nejvýš osm najednou (<kbd>Ctrl</kbd>+<kbd>T</kbd> otevře novou).

## Konzole {#console}

Stránka **Konzole** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) ukazuje shell zařízení vedle jeho logu. Log má sloupec úrovně:
**D** ladění (debug), **I** informace, **W** varování, **E** chyba a **H** hexdump.

- Klikněte do pole pod shellem (<kbd>Ctrl</kbd>+<kbd>E</kbd>), napište příkaz a stiskněte <kbd>Enter</kbd>. Během
  psaní aplikace nabízí příkazy zařízení a položky z vaší historie.
- <kbd>↑</kbd> a <kbd>↓</kbd> procházejí historii příkazů, <kbd>Ctrl</kbd>+<kbd>R</kbd> v ní hledá.
- <kbd>Ctrl</kbd>+<kbd>F</kbd> hledá v logu a <kbd>Ctrl</kbd>+<kbd>L</kbd> ho filtruje. **Aa** rozlišuje velikost
  písmen, **.\*** chápe text jako regulární výraz a tlačítka úrovní jednotlivé úrovně zobrazí nebo skryjí.
- **Dávka…** (<kbd>Ctrl</kbd>+<kbd>B</kbd>) pošle do shellu textový soubor, jeden řádek každých 200 ms. Prázdné řádky
  a řádky začínající `#` se přeskočí. Tak nastavíte stejnou konfiguraci na mnoha zařízeních.
- **Další → Uložit informace o zařízení…** zapíše odpovědi na `info show` a `config show` do jednoho textového souboru
  pojmenovaného podle sériového čísla. Tajné údaje se zapíšou jako `<redacted>`, pokud je výslovně nezahrnete.
- **Reset**, **Znovu připojit** (<kbd>F4</kbd>) a **Sdílet s podporou…** jsou v liště zařízení nahoře na kartě.

Když se spojení přeruší, například po resetu nebo výpadku napájení, konzole se sama připojí znovu.

## Bluetooth {#bluetooth}

Konzole funguje i přes Bluetooth LE, bez programátoru J-Link:

1. Otevřete novou kartu a přepněte **Připojit přes** na **Bluetooth**.
2. V seznamu zařízení v okolí vyberte svůj CHESTER a klikněte na **Připojit**.
3. Při prvním připojení se počítač se zařízením spáruje. Přístupový klíč je `123456`, pokud ho při konfiguraci
   zařízení nikdo nezměnil.

| Systém | Kdo se ptá na přístupový klíč |
|---|---|
| Linux | HARDWARIO Monitor, v okně **Párování Bluetooth** (předvyplněno `123456`) |
| Windows | Windows |
| macOS | macOS |

Karta Bluetooth má stejnou konzoli jako karta J-Link, ale firmware nahrát neumí. Pokud zařízení spárování už
nepřijímá, například po aktualizaci firmwaru, odeberte ho v nastavení Bluetooth systému a připojte se znovu.

## Nahrání firmwaru {#flash}

Stránka **Nahrát FW** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) má tři kroky: co nahrát, jaký firmware a s jakými možnostmi.
Potom klikněte na **Nahrát**. **Provést mě** vás nahráním aplikačního firmwaru provede krok za krokem.

| Co nahrát | Firmware |
|---|---|
| **Aplikační firmware** | soubor `.hex` nebo ID firmwaru z [katalogu](../catalog-applications/index.md#application-firmware) |
| **LTE firmware** | HARDWARIO LTE firmware 1.7.0 (doporučeno), nebo vlastní `.hex` či `.zip` |
| **Modul LoRaWAN** | lora-modem for CHESTER 1.4.1 (doporučeno), nebo vlastní `.hex` či `.bin` |

**Aplikační firmware.** Přetáhněte soubor `.hex` na stránku nebo klikněte na **Procházet…**. U firmwaru z katalogu
vložte jeho 32znakové ID a klikněte na **Stáhnout**: stránka ukáže název a verzi firmwaru a stažený soubor si uloží do
mezipaměti.

**LTE firmware a modul LoRaWAN.** LTE MCU i modul LoRaWAN mají vlastní programovací konektory, proto **Nahrát** otevře
průvodce, který vám řekne, kdy přepojit kabel J-Linku mezi konektory **APP**, **LTE** a **LRW**. Před aktualizací LTE
průvodce uloží kopii aplikace a smaže ji, protože běžící aplikace by mohla LTE MCU během aktualizace resetovat; na konci
kopii zapíše zpět. Firmware modemu potřebuje nRF Util a jeho aktualizace trvá 1–3 minuty.

**Blok informací o produktu.** PIB obsahuje sériové číslo, variantu a revizi hardwaru, claim token a přístupový klíč
BLE. Nahrání firmwaru ho nikdy nezmění a **Smazat aplikaci** ho zachová. Smažou ho jen **Smazat vše** a **Obnovit
(recover)**; obě akce se nejdřív zeptají a zobrazí se jen v režimu **Expertní** (**Nastavení → Obecné → Režim**).

## Vzdálená podpora {#remote-support}

**Sdílet s podporou…** v liště zařízení nasdílí konzoli podpoře HARDWARIO přes server
[HARDWARIO Terminal](https://terminal.hardwario.com/). Podpoře do telefonu přečtete šestimístný kód. Příkazy může
podpora posílat až poté, co kliknete na **Povolit**, a každé nahrání firmwaru, smazání, obnovení nebo reset potřebuje
váš souhlas znovu. Firmware pochází jen z katalogu HARDWARIO.

## Příkazový řádek {#command-line}

Všechno, co aplikace dělá s J-Linkem, je i příkazem `hwio`:

```sh
hwio jlink list                          # connected J-Link probes
hwio chester app console                 # console of the application MCU
hwio chester app command "info show"     # one shell command, print the answer
hwio chester app flash firmware.hex      # flash a HEX file or a catalog firmware ID
hwio chester lte flash --guided          # guided LTE firmware update
hwio ble scan                            # CHESTER devices nearby
hwio ble console -a F1:22:33:44:55:66    # console over Bluetooth
```

Přepínač `--json` dá výstup pro skripty a `--help` za libovolným příkazem vypíše jeho volby. `hwio` zachovává příkazy
starší [pythonové utility `hardwario`](../developer-tools/command-line-tools.md): stačí nahradit `hardwario` za `hwio`
a většina skriptů funguje dál. `hwio mcp` spustí server MCP, takže AI asistent může číst konzoli a, pokud to povolíte,
posílat příkazy a nahrávat firmware.

## Soubory konzole a logy {#console-files-and-logs}

Každé připojení se zapisuje do souboru konzole: shell, log, odeslané příkazy a události spojení, s časovými značkami.
Tajné údaje se zapíšou jako `<redacted>`.

| Systém | Složka |
|---|---|
| Windows | `%LOCALAPPDATA%\HARDWARIO\Monitor\console` |
| macOS | `~/Library/Application Support/HARDWARIO/Monitor/console` |
| Linux | `~/.local/share/HARDWARIO/Monitor/console` |

**Další → Otevřít složku s logy** na stránce **Konzole** ji otevře. Složka uchovává nejnovějších 50 souborů, celkem
nejvýš 200 MB. Když potřebujete pomoc, **Nápověda → Vytvořit diagnostickou zprávu…** (nebo `hwio diag report`)
vytvoří soubor zip, který pošlete podpoře HARDWARIO.

## Kompletní dokumentace {#full-documentation}

Celá uživatelská příručka, všechny příkazy `hwio`, server MCP a všechny chybové kódy jsou v
[dokumentaci aplikace HARDWARIO Monitor](https://github.com/hardwario/monitor/blob/main/docs/en/index.md) na GitHubu.
Uživatelská příručka je i v češtině (odkaz najdete na začátku stránky), referenční části jen v angličtině. V aplikaci ji pro nainstalovanou verzi otevře **Nápověda →
Dokumentace ↗**.
