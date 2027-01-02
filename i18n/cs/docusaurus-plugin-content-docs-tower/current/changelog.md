---
slug: changelog
title: Seznam změn TOWER
toc_min_heading_level: 2
toc_max_heading_level: 2
description: "Přehled všech významných změn platformy TOWER včetně firmwaru, SDK a hardwarových modulů."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seznam změn TOWER {#tower-changelog}

Tato stránka shrnuje všechny významné změny platformy TOWER včetně **firmwaru / SDK** a **hardwarových modulů**. Záložkami níže je můžete filtrovat podle kategorie.

:::info

- Firmware, nástroj příkazové řádky `tower` a TOWER Playground: [hardwario/tower](https://github.com/hardwario/tower)
- TOWER Bridge: [hardwario/tower-bridge](https://github.com/hardwario/tower-bridge)
- Hardwarová schémata: [hardwario/tower-legacy](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware)

C SDK a HARDWARIO Playground najdete na stránce [**Předchozí generace TOWER**](previous-generation.md).

:::

---

## Obecné aktualizace platformy {#general-platform-updates}

<Tabs groupId="changelog-category">
<TabItem value="all" label="Firmware a aplikace" default>

### 2027-01-02 {#2027-01-02}

- **[App]** **[Firmware]** **[CLI]** TOWER [v1.3.0](https://github.com/hardwario/tower/releases/tag/v1.3.0): První vydání aplikace [**TOWER Playground**](tower-playground/index.md) pro nový TOWER na Windows, macOS a Linuxu. Nahrává firmware, páruje uzly bezdrátově, ukazuje je v přehledu s grafy, spouští pravidla, má v sobě Node-RED a všechno předává přes MQTT. Mluví česky, slovensky, anglicky, německy a polsky. Ve stejném vydání je firmware všech zařízení a nástroj příkazové řádky `tower`; tyto tři části patří k sobě, takže firmware svých zařízení aktualizujte aplikací. Soubory pro Windows a macOS jsou podepsané

### 2026-10-23 {#2026-10-23}

- **[App]** `tower-bridge` [v1.1.0](https://github.com/hardwario/tower-bridge/releases/tag/v1.1.0): TOWER Bridge nově upozorní na novější verzi. Jednou denně se zeptá GitHubu na nejnovější vydání (nic dalšího neodesílá) a zobrazí **Update Available** v nabídce v oznamovací oblasti, banner na Dashboardu a jedno upozornění pro každou verzi. Sama nic neinstaluje; kontrolu lze vypnout v *Settings → About*. Při přechodu z 1.0.x aplikaci ukončete a nový soubor dejte místo starého; nastavení i historie zůstanou zachovány

### 2026-10-19 {#2026-10-19}

- **[App]** `tower-bridge` [v1.0.1](https://github.com/hardwario/tower-bridge/releases/tag/v1.0.1): Opravné vydání pro macOS. Upozornění na aktuálním macOS opět fungují (ve verzi 1.0.0 se nezobrazovalo nic, ani žádost o oprávnění) a na macOS 13 a novějším **Open at Login** registruje TOWER Bridge jako položku spouštěnou při přihlášení pod vlastním názvem místo položky na pozadí s názvem „HARDWARIO a.s.“. Uživatelé verze 1.0.0 na macOS by měli aktualizovat
- **[App]** `tower-bridge` [v1.0.0](https://github.com/hardwario/tower-bridge/releases/tag/v1.0.0): První vydání TOWER Bridge, aplikace v oznamovací oblasti a nástroje příkazové řádky (`tower-bridge-cli`) pro modul TOWER Bridge Module na Windows, macOS a Linuxu, navazující na nástroj `enmon`. Čte moduly Climate Module, CO2 Module, GPS Module, Relay Module a tagy Humidity, Temperature, Lux Meter, Barometer, VOC-LP a NFC Tag; nabízí dashboard s historií, tabulku dat s exportem do CSV a XLSX a alarmy s upozorněními; hodnoty publikuje přes MQTT a volitelně přes lokální REST API, metriky Prometheus a server MCP. Sestavení pro Windows a macOS jsou podepsaná

### 2026-10-18 {#2026-10-18}

- **[CLI]** `tower` [cli-v1.1.0](https://github.com/hardwario/tower/releases/tag/cli-v1.1.0): Druhé vydání nástroje příkazové řádky, ve stejný den jako 1.0.0, s odpovídajícími obrazy firmwaru. Viz [úplný seznam commitů](https://github.com/hardwario/tower/compare/cli-v1.0.0...cli-v1.1.0)
- **[CLI]** `tower` [cli-v1.0.0](https://github.com/hardwario/tower/releases/tag/cli-v1.0.0): První vydání nástroje `tower` pro příkazovou řádku a terminál, určeného pro nový stack TOWER v Rustu. Dekóduje konzolové spojení firmwaru TOWER (logy, události, shell), přes UART bootloader STM32 nahrává firmware, maže, resetuje a identifikuje desky a přemosťuje rádiovou síť do MQTT (`tower gateway`). Sestavení pro Linux (x86_64, ARM64, Raspberry Pi), macOS a Windows. `tower` komunikuje jen s firmwarem sestaveným ze stejných zdrojů: nahrajte obrazy dodané s vydáním (`radio_push_button.bin`, `radio_dongle_gateway.bin`, `blinky.bin`) nebo sestavte firmware z tagu

{/* separator */}
</TabItem>

<TabItem value="hw" label="Hardware">

### 2025-04-15 {#2025-04-15}

- Do hardwarového repozitáře přidána knihovna komponent pro Eagle (`hardwario.lbr`)

### 2023-10-13 {#2023-10-13}

- **Serial Dongle R1.0**: přidána schémata

### 2022-04-04 {#2022-04-04}

- **Mini Battery Module**: do schémat přidány informace o konektoru solárního panelu

### 2020-07-14 {#2020-07-14}

- **Battery Module**: aktualizována schémata s 3pinovým konektorem pro solární panel

### 2020-05-19 {#2020-05-19}

- **Maxi Base Module R1.0**: přidán výkres schématu

### 2019-12-09 {#2019-12-09}

- **Ethernet Module** a **RS-485 Module**: přidána schémata

### 2019-08-05 {#2019-08-05}

- **GPS Module 1.2**: přidáno schéma

### 2019-05-13 {#2019-05-13}

- **LoRa Module R1.4**: přidáno schéma

### 2018-07-11 {#2018-07-11}

- **Core Module 2.1**: přidán výkres schématu

{/* separator */}
</TabItem>
</Tabs>
