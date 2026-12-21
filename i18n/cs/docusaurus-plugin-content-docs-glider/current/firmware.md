---
title: Firmware a protokol
description: "Na čem je firmware zařízení GLIDER postavený a jak zařízení komunikuje s GLIDER Cloud přes CoAP a DTLS zprávami JSON-RPC 2.0."
title_meta: "Firmware a protokol (GLIDER)"
---

# Firmware a protokol {#firmware-and-protocol}

Tato stránka podává přehled firmwaru zařízení GLIDER a protokolu mezi zařízením a **GLIDER Cloud**. Firmware sestavuje a vydává HARDWARIO; k používání zařízení si firmware sami sestavovat nemusíte.

## Platforma {#platform}

- **Systém na čipu:** Nordic **nRF9151** s jádrem Arm Cortex-M33. Jeho modem podporuje LTE-M i NB-IoT; firmware se připojuje jen přes LTE-M.
- **SDK:** nRF Connect SDK v3.4.0 se systémem Zephyr RTOS.
- **Zabezpečení:** aplikace běží jako nezabezpečený (non-secure) obraz vedle TF-M (Trusted Firmware-M).
- **Zavaděč:** MCUboot spustí nový obraz na zkoušku, a když selže, vrátí se k předchozí verzi.

## Spojení s GLIDER Cloud {#connection-to-glider-cloud}

Zařízení GLIDER se připojuje přímo ke GLIDER Cloud, bez brány a bez message brokeru.

- **Přenos:** CoAP přes DTLS 1.2 se šifrovací sadou `TLS_PSK_WITH_AES_128_CCM_8` a Connection ID, na portu UDP 5684.
- **Klíč:** každé zařízení má vlastní 16bajtový předsdílený klíč. Je uložený v úložišti klíčů modemu, nikdy v paměti flash aplikace.
- **Identita:** zařízení se prokazuje svým IMEI.
- **Fronta zpráv:** při výpadku spojení čeká ve frontě až 14 zpráv a 4 alarmy a zařízení je odešle, jakmile se znovu připojí.

Zařízení pracuje v jednom ze dvou režimů napájení, `low_latency` a `low_power`. GLIDER Cloud je v nastavení **Power mode** zobrazuje jako **Nízká latence** a **Úsporný režim**; třetí hodnota, **Automaticky**, vybere jeden z nich. V režimu `low_latency` zůstává spojení otevřené a příkazy z cloudu se provedou hned; v režimu `low_power` zařízení spí a probouzí se v nastaveném intervalu.

## Zprávy {#messages}

Zprávy používají JSON-RPC 2.0. Výjimkou je heartbeat, což je prázdný požadavek.

| Směr | Zpráva | K čemu slouží |
|---|---|---|
| Zařízení → cloud | `device_status` | Stav zařízení: po startu, na začátku každého spojení a při změně režimu napájení nebo jeho intervalu |
| Zařízení → cloud | `device_report` | Pravidelná data |
| Zařízení → cloud | `device_alert` | Alarmy ze vstupů, teploměrů, napájení, nastavení APN a skriptů |
| Zařízení → cloud | Odpověď na příkaz | Výsledek příkazu z cloudu |
| Cloud → zařízení | `set_output` | Sepnutí výstupu |
| Cloud → zařízení | `set_counter` | Nastavení čítače impulzů |
| Cloud → zařízení | `update_settings` | Oznámí zařízení, že se změnilo nastavení; zařízení si ho poté stáhne |

Firmware má také zprávy pro uživatelské skripty: `script_uplink`, `script_message` a `update_script`.

## Aktualizace firmwaru {#firmware-updates}

Nové verze firmwaru si zařízení stahuje bezdrátově samo. Viz [Nahrání firmwaru](firmware-flashing.md).
