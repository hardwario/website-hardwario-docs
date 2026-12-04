---
slug: /sdk-v4-1-compatibility-notes
title: Poznámky ke kompatibilitě SDK v4.1.0
description: "Nekompatibilní změny v CHESTER SDK v4.1.0: odstraněné varianty firmwaru, nové klíče dat v cloudu, úpravy dekodérů LoRaWAN a změněné API SDK."
---

# Poznámky ke kompatibilitě CHESTER SDK v4.1.0 {#chester-sdk-v410-compatibility-notes}

CHESTER SDK **v4.1.0** mění formát dat v cloudu, vydávané varianty firmwaru a část API SDK. Tato stránka uvádí všechny změny, které mohou při aktualizaci vyžadovat zásah, a co v takovém případě udělat. Úplný přehled změn najdete v [poznámkách k vydání v4.1.0](/chester/catalog-applications/changelog#v410).

## Katalogové aplikace {#catalog-applications}

- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: varianty firmwaru CHESTER Control Z, Control 8Ch Z, Current Z, Meteo Z, Range Z a Scale Z se již nesestavují (CHESTER-Z pokrývá základní firmware a z Control 8Ch Z je nyní `com.hardwario.chester.app.control.8ch`). Viz [ctr_power](#ctr_power).
- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: v datech CBOR odesílaných do cloudu se `system.voltage_rest/voltage_load/current_load` přesouvá do `power.system.*` a skupinu `backup` nahrazuje `power.external` (zdroj, stav linky, napětí linky a záložního zdroje, události). Viz [ctr_power](#ctr_power).
- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: parametry aplikace `backup-report-connected` a `backup-report-disconnected` jsou odstraněny a nahrazují je `power config report-connected` / `report-disconnected`; uložené hodnoty se nepřenášejí (obě se vrátí na `true`). Viz [ctr_power](#ctr_power).
- **[CHESTER Push](https://github.com/hardwario/chester-sdk/commit/4f6bbc934)**: firmware CHESTER Push FM (`com.hardwario.chester.app.push.fm`) je odstraněn a jeho chování je sloučeno do firmwaru CHESTER Push (`com.hardwario.chester.app.push`).
  - Zařízení s Push FM aktualizujte na firmware CHESTER Push (`com.hardwario.chester.app.push`) a pro dřívější chování FM nastavte `app config led-mode single`.
- **[CHESTER Serial](https://github.com/hardwario/chester-sdk/commit/a24859eeb)**: uplink LoRaWAN aplikace CHESTER Serial může nést více zařízení a vyžaduje nový dekodér (`cs-decoder.js`).
  - Aktualizujte dekodér; dekódované klíče: `device` → `devices[]`, `device_index` → `device_count`.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/f2c87c4aa)**: dekodér LoRaWAN aplikace CHESTER Control vynechává neměřené hodnoty místo vracení `null`, plnému uplinku mohou některé skupiny chybět a kanály 5–8 (`inputs_b`) mohou přijít v samostatném uplinku.
  - Aktualizujte dekodér; klíče, které se nyní místo `null` vynechávají: `voltage_rest`, `voltage_load`, `current_load`, `orientation`, `therm_temperature`, `hygro_temperature`, `hygro_humidity`, `inputs_*[].voltage`, `inputs_*[].current`.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/3ac909427)**: CHESTER Control v třídě LoRaWAN C s modulem CHESTER-X4 přejde po výpadku napájení 24 V do třídy A (na baterii nepřijímá downlinky) a po jeho obnovení zpět do třídy C.
  - Aktualizujte dekodér (`cs-decoder.js`), aby dekódoval nový stavový uplink na fPortu 4 a kódoval příkazy pro výstupy.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/b639345b0)**: CHESTER Control posílá události vstupů trigger a časové řady čítačů na fPortu 3 LoRaWAN a `trigger-report-active` / `trigger-report-inactive` mají nyní výchozí hodnotu `true`.
  - Aktualizujte dekodér (`cs-decoder.js`), aby dekódoval fPort 3.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/2440888e4)**: bit 3 hlavičky LoRaWAN u CHESTER Control nyní označuje blok externího napájení (`backup`) místo hygro a vyžaduje nový dekodér (`cs-decoder.js`).
- **[CHESTER Serial](https://github.com/hardwario/chester-sdk/commit/2440888e4)**: uplink LoRaWAN u CHESTER Serial (payload v4) posílá energie jako U32 ve Wh místo Float16 a vyžaduje nový dekodér (`cs-decoder.js`).

## API SDK {#sdk-api}

- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: `ctr_z_set_handler()`, `ctr_x4_set_handler()` a `ctr_x10_set_handler()` nyní obslužnou funkci přidávají (nejvýše tři), místo aby nahradily předchozí.
- **[ctr_ble_tag](https://github.com/hardwario/chester-sdk/commit/cd9b1ed70)**: `CONFIG_CTR_BLE_TAG` již nevybírá `CONFIG_CTR_BUF` a makra `CTR_BLE_TAG_DISCOVER_TIMEOUT_SEC_*` byla přejmenována na `CTR_BLE_TAG_SCAN_TIMEOUT_SEC_*` / `CTR_BLE_TAG_DISCOVERY_TIMEOUT_SEC_DEFAULT`.
- **[ctr_ble_tag](https://github.com/hardwario/chester-sdk/commit/cd9b1ed70)**: `CONFIG_CTR_BLE_TAG_32_SLOTS` je zastaralý a nahrazuje ho `CONFIG_CTR_BLE_TAG_SLOTS` (zatím se stále respektuje).
  - Nahraďte `CONFIG_CTR_BLE_TAG_32_SLOTS=y` za `CONFIG_CTR_BLE_TAG_SLOTS=32` (výchozí 8, rozsah 1–32).
- **ctr_lte_v2** ([1d15e607c](https://github.com/hardwario/chester-sdk/commit/1d15e607c), [25d09dc71](https://github.com/hardwario/chester-sdk/commit/25d09dc71), [b9041ecba](https://github.com/hardwario/chester-sdk/commit/b9041ecba)): `ctr_lte_v2_send_recv()` již nevrací `-EFAULT`, `-ECONNRESET` ani `-ENETDOWN`, ale `-ETIMEDOUT`, `-EBUSY`, `-ENOTCONN` a `-EINVAL`, a jeho časový limit je nyní lhůtou pro celou výměnu.

## ctr_power {#ctr_power}

Nový subsystém `ctr_power` za běhu rozpozná externí zdroj napájení (CHESTER-Z, CHESTER-X4 A/B nebo CHESTER-X10) a ve všech aplikacích s ním zachází stejně. Nahrazuje tak samostatné varianty firmwaru Z.

- **Varianty Z**: zařízení s variantou Z lze aktualizovat na odpovídající základní firmware, který nyní CHESTER-Z rozpozná sám.
- **Výběr zdroje**: s `power config source auto` (výchozí) má přednost CHESTER-Z, pokud je přítomen; jinak musí být v sestavení právě jeden z modulů CHESTER-X4 A, X4 B nebo X10, jinak se žádný zdroj nepoužije.
  - Při sestavě s více těmito moduly ověřte vybraný zdroj příkazem `power show` a pokud je chybný, nastavte ho příkazem `power config source <ctr-z|ctr-x4-a|ctr-x4-b|ctr-x10|none>`.
- **Konfigurace**: `app config backup-report-connected` → `power config report-connected`, `app config backup-report-disconnected` → `power config report-disconnected`; staré hodnoty se nepřenášejí (obě mají výchozí hodnotu `true`).
- **Klíče CBOR**, všechny aplikace: `system.voltage_rest` → `power.system.voltage_rest`, `system.voltage_load` → `power.system.voltage_load`, `system.current_load` → `power.system.current_load`.
- **Klíče CBOR**, pouze dřívější varianty Z: `backup.line_voltage` → `power.external.line_voltage`, `backup.batt_voltage` → `power.external.backup_voltage`, `backup.state` → `power.external.line`, `backup.events[].type` → `power.external.events[].line`; nový klíč `power.external.source` a `line` může mít také hodnotu `unknown`.
