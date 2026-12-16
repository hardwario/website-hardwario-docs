---
slug: changelog
title: Seznam změn FIBER
toc_min_heading_level: 2
toc_max_heading_level: 3
description: "Vydání aplikace FIBER Setup a platformy FIBER: co které přineslo, s odkazy na jejich stránky vydání na GitHubu."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seznam změn FIBER {#fiber-changelog}

Software zařízení FIBER má dvě části, každou s vlastními vydáními na GitHubu:
[**FIBER Setup**](https://github.com/hardwario/fiber-setup/releases), aplikaci, která FIBER zapisuje,
a [**platformu FIBER**](https://github.com/hardwario/fiber-platform/releases), software, který na něm
běží. Každá verze FIBER Setup zapisuje vydání platformy FIBER, se kterým byla vyzkoušena; FIBER,
který už je nastavený, aktualizuje svou platformu příkazem `sudo fiber platform update`.

<Tabs groupId="changelog-category">
<TabItem value="setup" label="FIBER Setup" default>

### 1.4.1 (2026-12-15) {#141-2026-12-15}

- Zapisuje platformu FIBER 1.2.1, stále na Raspberry Pi OS Lite ve vydání 2026-12-05.

### 1.4.0 (2026-12-14) {#140-2026-12-14}

- **MQTT přes TLS jako volba:** volba *I ze sítě přes TLS* u Mosquitto v nastavení otevře port 8883
  se stejným přihlášením jako port 1884 a s certifikátem, který si FIBER sám vytvoří a obnovuje.
  Poslední krok ukáže odkaz `mqtts://` přes název; v příkazové řádce je to `--mqtt-tls`. Viz
  [MQTT přes TLS](/fiber/mqtt-tls/).
- Zapisuje platformu FIBER 1.2.0, stále na Raspberry Pi OS Lite ve vydání 2026-12-05.

### 1.3.3 (2026-12-13) {#133-2026-12-13}

- Zapisuje platformu FIBER 1.1.3, na Raspberry Pi OS Lite ve vydání 2026-12-05.
- Každý FIBER s vlastním nastavením: když se nastavení mezi dvěma zápisy změní, poslední kroky
  ukazují každý FIBER s nastavením, se kterým byl zapsán.
- Každá služba v posledním kroku přes adresu i přes název, s uživatelským jménem, na které se ptá.
- Zrušení během zápisu nebo stahování ohlásí *Zastaveno* místo chyby.
- Zapisuje pomocí usbboot ve vydání 20261202-080006; aktualizované knihovny, mezi nimi Tauri 2.13.

### 1.3.2 (2026-12-06) {#132-2026-12-06}

- Zapisuje platformu FIBER 1.1.0: ChirpStack přijímá i brány LoRaWAN z vaší sítě, na portu UDP
  1700. Poslední krok ukazuje tuto adresu spolu s ostatními.
- Odkazy v posledním kroku se otevírají ve vašem prohlížeči.

### 1.3.1 (2026-12-06) {#131-2026-12-06}

- **Platforma FIBER při prvním startu:** zapisuje platformu FIBER 1.0.2 v jejím hotovém obrazu.
  Její součásti zaškrtnete v nastavení a FIBER je při prvním startu zapne sám, bez internetu.
- Sleduje první start krok za krokem a pak vám předá příkaz k přihlášení a odkaz na každou součást.
- Heslo pro přihlášení má alespoň 8 znaků, předvyplněno je `hardwario`.
- `fiber-setup-cli`, příkazový řádek, vychází spolu s aplikací.
- Kořenový oddíl už při zápisu vyplní celou paměť zařízení FIBER, takže FIBER resetovaný brzy během
  prvního startu přesto nastartuje.

{/* separator */}
</TabItem>

<TabItem value="platform" label="Platforma FIBER">

### 1.2.1 (2026-12-15) {#121-2026-12-15}

- [Karta RAK5146](/fiber/lorawan/#a-rak5146-card-in-the-fiber), která už je ve slotu, se převezme,
  když se zapne ChirpStack, a MQTT forwarder se spustí, až když démon koncentrátoru odpoví, i při
  startu zařízení FIBER, místo aby selhal.

### 1.2.0 (2026-12-13) {#120-2026-12-13}

- **MQTT přes TLS jako nastavení,** `mqtt.tls`: port 8883 přes TLS s přihlášením, certifikát, který
  si FIBER vytvoří pro svůj název a sám obnovuje, a funguje vedle portu 1884 i samostatně. Viz
  [MQTT přes TLS](/fiber/mqtt-tls/).

### 1.1.3 (2026-12-12) {#113-2026-12-12}

- Napětí baterie se čte správně, i když FIBER běží na baterii, a vstup PoE ukazuje asi 12,1 V.

### 1.1.2 (2026-12-07) {#112-2026-12-07}

- Bezpečnostní aktualizace knihovny programu `fiber` (`serde_json` 1.0.157).

### 1.1.1 (2026-12-06) {#111-2026-12-06}

- Hotový obraz na Raspberry Pi OS Lite ve vydání 2026-12-05, s bezpečnostními opravami od vydání
  2026-10-06.

### 1.1.0 (2026-12-06) {#110-2026-12-06}

- ChirpStack přijímá brány LoRaWAN z vaší sítě: ChirpStack Gateway Bridge na portu UDP 1700, pro
  Semtech UDP packet forwarder.

### 1.0.2 (2026-12-06) {#102-2026-12-06}

- Úsporný režim Wi-Fi je vypnutý, aby FIBER zůstal přes Wi-Fi dostupný.
- Bezpečnostní aktualizace kryptografické knihovny v agentovi a ve firmwaru rádia.

### 1.0.1 (2026-11-23) {#101-2026-11-23}

- Hotový obraz si při prvním startu vytvoří hostitelské klíče SSH a zvětší svůj kořenový souborový
  systém.

### 1.0.0 (2026-11-22) {#100-2026-11-22}

- První vydání: součásti (základní konfigurace systému, Mosquitto, agent FIBER, Node-RED,
  ChirpStack), příkaz `fiber`, agent s teploměry, předním panelem a rádiem pro uzly TOWER, firmware
  obou mikrokontrolérů a hotový obraz pro FIBER Setup.

{/* separator */}
</TabItem>

<TabItem value="hw" label="Hardware">

:::info

Zatím nejsou zaznamenány žádné revize hardwaru.

:::

{/* separator */}
</TabItem>
</Tabs>
