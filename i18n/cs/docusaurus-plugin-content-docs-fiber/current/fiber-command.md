---
slug: fiber-command
title: Příkaz fiber
description: "Příkaz fiber na zařízení FIBER: deska, teploměry, displej, rádio a firmware, kontrola hardwaru a součásti platformy."
title_meta: "Příkaz fiber (FIBER)"
---

# Příkaz `fiber` {#the-fiber-command}

Platforma FIBER přináší jeden program, `fiber`: službu agenta a příkazový řádek pro desku i pro
platformu. Přihlaste se do zařízení FIBER a napište `fiber` a příkaz; `fiber --help`
a `fiber <command> --help` vypíší všechny příkazy.

## Deska {#the-board}

Tyto příkazy komunikují s agentem přes MQTT, takže potřebují součást `agent`.

| Příkaz | Co dělá |
|---|---|
| `fiber status` | Stručně FIBER, agent, napájení, porty a oba mikrokontroléry |
| `fiber power [--follow]` | PoE nebo baterie, vstupní napětí a napětí baterie |
| `fiber ports [on\|off\|cycle] [PORT...]` | Napájení portů 1-Wire: zobrazí ho, přepne, nebo vypne a znovu zapne |
| `fiber leds [auto \| COLOUR] [LED...]` | LED: `off`, `green`, `red`, `amber` (`--blink ON_MS OFF_MS`), nebo zpět na `auto` |
| `fiber thermometers [watch]` | Sondy DS18B20 a jejich teploty |
| `fiber display [message TEXT \| clear \| backlight LEVEL]` | Displej: zpráva přes stránky, nebo podsvícení |
| `fiber buzzer beep [beep\|double\|long\|alarm]` | Rozezní bzučák |
| `fiber buttons watch` | Řádek pro každý stisk tlačítek |
| `fiber radio [status\|config\|nodes\|pair\|remove\|rename\|watch]` | Rádio a jeho uzly TOWER ([Uzly TOWER](/fiber/tower-nodes/)) |
| `fiber firmware [status \| flash CHIP]` | Firmware obou mikrokontrolérů |

```
$ fiber status
FIBER       fiber-abcdef12, FIBER-R2 2.1, serial 10000000abcdef12
Agent       online, 1.2.0, schema 1
Power       PoE, input 12.07 V, battery 4.11 V
Ports       1 2 3 4 5 6 7 8 on
South       running 0.1.0, image 0x6f1c2a90 (the one carried)
North       running 0.1.0, image 0x1a2b3c4d (the one carried)
```

`--broker HOST` nasměruje tyto příkazy na broker jiného zařízení FIBER, na port 1884, když ten
FIBER pouští MQTT ze sítě; `--user` a proměnná prostředí `FIBER_MQTT_PASSWORD` zadají jeho
přihlášení.

**Mikrokontroléry** (*south bridge* pro LED, napájení portů a napětí, *north bridge* pro rádio)
dostávají firmware od agenta: agent nese správný obraz a sám ho zapíše, když na čipu běží jiný.
`fiber firmware flash south` ho zapíše znovu ručně.

## Hardware {#the-hardware}

```
$ fiber doctor
ok    config.txt has the FIBER block
ok    /dev/ttyAMA3 (the north bridge's serial link)
ok    /dev/ttyAMA4 (the south bridge's serial link)
ok    /dev/spidev6.0 (the LCD)
ok    /dev/rtc0 (the clock)
ok    the DS2482 1-Wire master at 0x18 on I2C bus 10 has its driver
...
```

`fiber doctor` zkontroluje, že hardware desky je přítomný tak, jak by ho měl Linux vidět, a tam, kde
není, řekne, co dělat: řádek v `config.txt`, který desku vyřazuje z provozu, chybějící zařízení,
master 1-Wire bez ovladače. Nepotřebuje agenta a nic nemění.

## Platforma {#the-platform}

| Příkaz | Co dělá |
|---|---|
| `fiber platform list` | Každá součást: zapnutá, vypnutá, nebo ponechaná beze změny, a co vyžaduje |
| `fiber platform status` | Vydání a poslední výsledek každé součásti |
| `sudo fiber platform enable COMPONENT...` | Zapne součásti v `/etc/fiber/platform.yaml`, i s tím, co vyžadují |
| `sudo fiber platform disable COMPONENT...` | Vypne součásti; jejich data zůstanou |
| `sudo fiber platform apply` | Uvede FIBER do stavu podle souboru: instaluje, nastavuje, spouští, zastavuje |
| `sudo fiber platform update [--to VERSION]` | Nainstaluje novější vydání a přejde na něj, jen když se to povedlo |
| `sudo fiber platform rollback` | Vrátí se k předchozímu vydání |
| `fiber version [--all]` | Verze; s `--all` i revize TOWER, kterou rádio mluví |

```
$ fiber platform list
COMPONENT   STATE          REQUIRES         WHAT
base        on, for agent                   Basic system configuration
mosquitto   on, for agent                   Mosquitto
agent       on             base, mosquitto  FIBER agent
node-red    on             mosquitto        Node-RED
chirpstack  off            mosquitto        ChirpStack
```

Použití konfigurace (apply) běží jako služba a pokračuje, i když spojení SSH spadne; jeho log je
v `/var/log/fiber/platform.log`. Soubor, který čte, popisuje stránka [Součásti](/fiber/components/).

## Návratové kódy {#exit-statuses}

| Kód | Význam |
|---|---|
| 0 | Hotovo |
| 1 | Selhalo; zpráva řekne proč a, kde to jde, i co dělat |
| 2 | Příkaz nebyl pochopen |
| 3 | Jen `fiber platform status`: některá součást ještě není ve stavu, který soubor chce |
| 4 | Příkazy desky: agent neodpovídá |
| 125 | Příkazy desky: agent mluví jinou verzí rozhraní MQTT |
| 10, 20 | Jen `fiber platform apply`: hotovo, ale je potřeba restart; hotovo zčásti (zkusí to znovu sám) |

Chybová zpráva jde na standardní chybový výstup a začíná `error:`.
