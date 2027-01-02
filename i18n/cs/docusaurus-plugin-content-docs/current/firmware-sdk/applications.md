---
slug: applications
title: Aplikace
description: "Struktura zdrojového kódu katalogových aplikací CHESTER: soubory projektu, průběh aplikace a přidání senzoru nebo konfigurační volby do shellu."
---
import Image from '@theme/IdealImage';

# Aplikace {#applications}

V podsložce `applications\` v SDK najdete kompletní kód našich [**katalogových aplikací**](../catalog-applications/index.md). Kód můžete upravit, doplnit o další funkce nebo podle struktury projektu vyvinout vlastní aplikaci.

Funkce aplikace rozdělujeme do samostatných souborů. Tento styl dodržovat nemusíte, doporučujeme ho ale proto, abyste později mohli do svého kódu snadno převzít vylepšené funkce z katalogových aplikací.

## Soubory projektu {#project-files}

Co který soubor projektu dělá, popisuje tabulka níže.

| Soubor                             | Popis                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------- |
| app_cbor.c <br /> app_cbor.h       | Kódování naměřených dat do CBOR, HARDWARIO Cloud je pak převede do JSON (jen LTE)           |
| app_codec.h                        | Automaticky generováno příkazem `west build` ze souboru `codec/cbor-decoder.yaml`           |
| app_config.c <br /> app_config.h   | Konfigurační volby příkazu shellu `app config`                                              |
| app_data.c <br /> app_data.h       | Struktury s naměřenými daty připravenými k odeslání                                         |
| app_handler.c <br /> app_handler.h | Obsluha událostí: tlačítko, LoRaWAN, externí napájení a další                               |
| app_init.c <br /> app_init.h       | Inicializace aplikace                                                                       |
| app_lrw.c <br /> app_lrw.h         | Kódování naměřených dat do payloadu LoRaWAN                                                 |
| app_send.c <br /> app_send.h       | Odeslání dat přes LTE nebo LoRaWAN                                                          |
| app_sensor.c <br /> app_sensor.h   | Vzorkování a agregace dat ze senzorů aplikace                                               |
| app_shell.c                        | Příkazy shellu                                                                              |
| app_work.c <br /> app_work.h       | Workery a časovače, které spouštějí měření                                                  |
| main.c                             | Vstupní bod aplikace, blikání LED                                                           |

## Průběh aplikace {#application-flow}

### main.c {#mainc}
Běh programu začíná v `main.c` voláním funkce `app_init()`. Ta vytvoří všechna ostatní vlákna; `main.c` pak už jen obnovuje watchdog a bliká LED.

### app_init.c {#appinitc}
Tento soubor inicializuje všechny subsystémy a hardware. Zároveň rozsvítí červenou LED a v režimu `lte` čeká, dokud není připravené spojení s HARDWARIO Cloud. Pak červená LED zhasne a kód pokračuje.

Důležitá je funkce `app_work_init()`, která vytváří časovače pro odesílání reportů a pro vzorkování a agregaci dat ze senzorů.

### app_work.c {#appworkc}

Tento soubor obsahuje hlavní funkce a logiku aplikace.

Každá periodická akce (reportování, vzorkování, agregace) má vlastní časovač. Obsluhy časovačů běží v kontextu přerušení, a proto ke každému časovači vytvořenému makrem `K_TIMER_DEFINE` patří odpovídající worker vytvořený makrem `K_WORK_DEFINE`. Z workeru pak můžeme volat libovolné funkce a používat API s čekáním a blokováním.

Funkce `app_work_init()` nastaví časovače podle konfiguračních voleb, například `g_app_config.interval_sample`.

Když časovač vyprší, zavolají se funkce pro vzorkování nebo agregaci ze souboru `app_sensor.c`.
Když vyprší časovač reportu, zavolá se funkce `app_send()` ze souboru `app_send.c`.

### app_sensor.c {#appsensorc}

Podíváme-li se například na soubor `app_sensor.h` aplikace CHESTER Clime, najdeme tam tyto funkce pro senzor vlhkosti:

```
int app_sensor_hygro_sample(void);
int app_sensor_hygro_aggreg(void);
int app_sensor_hygro_clear(void);
```

Tyto funkce volají workery v `app_work.c`.

Funkce `*_sample` změří hodnotu a přidá ji do svého interního bufferu (viz struktura `app_data_hygro` a pole `samples_*` v `app_data.h`).

Funkce `*_aggreg` agreguje naměřená data v bufferu: počítá minimum, maximum, průměr a medián.
Tyto 4 hodnoty uloží spolu s aktuálním časovým razítkem do struktury `measurements` ve struktuře `app_data_hygro` v `app_data.h`.

Funkce `*_clear` se volá hned po odeslání naměřených dat, aby uvolnila místo pro nové agregace. Volá ji funkce `send_work_handler()`.

Když vyprší časovač reportu, zavolá se funkce `app_send()` z `app_send.c`.

### app_send.c {#appsendc}

Funkce `app_send()` odesílá data podle volby `mode` příkazu `app config`: `lte`, `lrw`, nebo `none`.

V režimu `lte` se volá funkce `app_cbor_encode()` ze souboru `app_cbor.c`. Ta zakóduje všechna data ze struktur měření do CBOR a HARDWARIO Cloud
je později převede do JSON.

V režimu `lrw` vytváří binární data pro LoRaWAN funkce `app_lrw_encode()` ze souboru `app_lrw.c` pomocí funkcí `ctr_buf`. CBOR u LoRaWAN nepoužíváme, protože payload LoRaWAN musí být v některých regionech opravdu malý a data je potřeba kódovat co nejúsporněji.

## Přidání senzoru {#adding-sensor}

- Přidejte funkci senzoru (feature) do `project.yaml` a spusťte `west chester-update`, viz [**Jak na: Project Generator**](how-to-project-generator.md)
- Přidejte inicializaci senzoru do `app_init()`
- Vytvořte datové struktury senzoru pro vzorky a měření v `app_data.h`
- Vytvořte funkce `*_sample`, `*_aggreg` a `*_clear` v `app_sensor.c/h`
- Použijte existující nebo vytvořte nové časovače v `app_work.c`, které volají výše uvedené funkce `app_sensor`
- Zavolejte funkci `*_clear` v `send_work_handler()`
- V případě potřeby vytvořte nové položky YAML v `codec/cbor-decoder.yaml`. Příkaz `west build` znovu vygeneruje `app_codec.h`
- Zakódujte naměřená data do CBOR v `app_cbor.c`

Kodek do HARDWARIO Cloud nahrávat nemusíte. CHESTER ho pošle sám, když se s novým firmwarem připojí.

## Přidání konfigurační volby do shellu {#adding-shell-config-option}

- Přidejte volbu do části `parameters` v `project.yaml`: název, typ, rozsah, výchozí hodnotu a text nápovědy, viz [**Konfigurační volby**](how-to-project-generator.md#config-options)
- Spusťte `west chester-update`. Příkaz zapíše volbu do `app_config.c` a `app_config.h` a příkazy shellu `app config` a `app config show` ji budou znát
- Hodnotu čtěte v kódu z `g_app_config`, například `g_app_config.interval_sample`

Vlastní kód pište v generovaných souborech mezi komentáře `Preserved code … (begin)` a `(end)`. Tyto části generátor zachová.
