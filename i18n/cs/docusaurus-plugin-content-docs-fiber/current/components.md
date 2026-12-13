---
slug: components
title: Součásti
description: "Součásti platformy FIBER: konfigurace desky, agent FIBER, Mosquitto, Node-RED a ChirpStack a jak každou z nich zapnout nebo vypnout."
title_meta: "Součásti (FIBER)"
---

# Součásti {#components}

**Platforma FIBER** je software, který z Raspberry Pi OS udělá FIBER. Skládá se ze součástí:
zaškrtnete je v aplikaci FIBER Setup a později je zapínáte a vypínáte příkazem `fiber`. Zapnutá
součást zprovozní i to, co sama vyžaduje.

| Součást | Co to je | Vyžaduje | Stažení, na disku |
|---|---|---|---|
| `base` | Základní konfigurace systému: řádky desky v zaváděcí konfiguraci, master 1-Wire, hodiny, skupiny | | |
| `mosquitto` | Mosquitto, broker MQTT | | 1 MB, 2 MB |
| `agent` | Agent FIBER: deska na MQTT, přední panel, rádio | `base`, `mosquitto` | |
| `node-red` | Node-RED, jeho dashboard a flow pro začátek | `mosquitto` | 115 MB, 490 MB |
| `chirpstack` | ChirpStack, síťový server LoRaWAN, s bránou pro kartu RAK5146 | `mosquitto` | 22 MB, 82 MB |

Každá součást je už v systému, který FIBER Setup zapisuje, takže zapnutí součásti nepotřebuje nic
stahovat. Velikosti mají význam jen na Raspberry Pi OS, kam se platforma instalovala ručně.

## Deska {#the-board}

**`base`** nastaví, co deska potřebuje, a nic jiného. Už jen s ní je FIBER použitelný se znalostí
běžného Linuxu:

- hodiny reálného času jako `/dev/rtc0`;
- sondy DS18B20 ve stromu 1-Wire jádra, jeden bus master pro každý port
  (`/sys/bus/w1/devices/w1_bus_master1` až `8`);
- sériové porty obou mikrokontrolérů (`/dev/ttyAMA3` a `4`) a zařízení SPI displeje
  (`/dev/spidev6.0`);
- vypnutý úsporný režim Wi-Fi, aby FIBER zůstal přes Wi-Fi dostupný.

Své řádky zapisuje do `/boot/firmware/config.txt` mezi `# BEGIN FIBER PLATFORM`
a `# END FIBER PLATFORM`.

**`agent`** je agent FIBER, služba, která spravuje desku: napájí porty 1-Wire a čte sondy, ovládá
LED portů, displej, tlačítka a bzučák, zapisuje firmware obou mikrokontrolérů desky, když ho
potřebují, a obsluhuje rádio pro uzly TOWER. Všechno to ukazuje na MQTT ([MQTT API](/fiber/mqtt/)),
na předním panelu ([Přední panel](/fiber/front-panel/)) a v příkazu `fiber`
([Příkaz `fiber`](/fiber/fiber-command/)). Nepotřebuje žádné vlastní nastavení.

## Mosquitto {#mosquitto}

Broker MQTT, přes který spolu komunikuje všechno ostatní: Mosquitto z Debianu.

- **Na samotném zařízení FIBER:** port 1883, bez přihlášení, pro agenta, Node-RED, ChirpStack a vaše
  programy.
- **Ze sítě:** ve výchozím stavu vypnuto. Když v aplikaci FIBER Setup zaškrtnete *I ze sítě: port
  1884, s přihlášením výše* (nastavení `mqtt.lan`), port 1884 naslouchá na všech rozhraních
  a vyžaduje přihlášení.
- **Šifrovaně ze sítě:** ve výchozím stavu vypnuto. Když zaškrtnete *I ze sítě přes TLS: port 8883,
  s přihlášením výše* (nastavení `mqtt.tls`), port 8883 naslouchá na všech rozhraních, přes TLS
  s certifikátem, který si FIBER sám vytvoří a obnovuje, a vyžaduje stejné přihlášení; viz
  [MQTT přes TLS](/fiber/mqtt-tls/).

Heslo portů 1884 a 8883 později změníte takto:
`sudo mosquitto_passwd /etc/mosquitto/fiber-passwd <user>` a pak `sudo systemctl restart mosquitto`.

## Node-RED {#node-red}

Node-RED s dashboardem FlowFuse na `http://fiber-a1b2c3d4.local:1880`.

- **Přihlášení** je to z aplikace FIBER Setup, pro editor, dashboard i každý uzel *http in*.
  Nastaví se před prvním spuštěním Node-RED a platforma ho už nikdy znovu nenastavuje, takže heslo,
  které změníte, zůstane změněné.
- **Flow pro začátek** je tam od prvního startu: uzel brokeru pro Mosquitto na zařízení FIBER,
  všechno pod `fiber/#` v panelu ladění a teploměry v tabulce na dashboardu
  (`/dashboard/thermometers`). Viz [Teploměry](/fiber/thermometers/).
- **Uživatel `nodered`** smí používat sériové porty, GPIO, I2C a SPI.

## ChirpStack {#chirpstack}

Síťový server LoRaWAN pro brány ve vaší síti a zároveň samotná brána pro kartu koncentrátoru
**RAK5146 USB** ve slotu mini-PCIe. Webové rozhraní je na `http://fiber-a1b2c3d4.local:8080`.

- **Jeho uživatel je `admin`,** s heslem z aplikace FIBER Setup. ChirpStack nikdy nestartuje
  s admin/admin.
- **Brány v síti** se k němu dostanou na portu UDP 1700, přes ChirpStack Gateway Bridge.
- **Region** je EU868.
- **Události zařízení** jdou do Mosquitto na zařízení FIBER, ve formátu JSON.

Brány a zařízení popisuje stránka [LoRaWAN s ChirpStack](/fiber/lorawan/).

:::note

Slot mini-PCIe bere napájení z větve záložní baterie: karta v něm (RAK5146 nebo modem LTE) je bez
vloženého článku baterie bez napájení. Platforma nenastavuje mobilní připojení modemu LTE: to
nastavte jako na kterémkoli Raspberry Pi OS.

:::

## HARDWARIO Manager přes Bluetooth {#hardwario-manager-over-bluetooth}

Přijde v jednom z vydání platformy FIBER: aplikace HARDWARIO Manager v telefonu najde FIBER přes
Bluetooth Low Energy, ukáže, jak daleko je jeho nastavení, a připojí ho k vaší Wi-Fi. Je to volba
*Wi-Fi později z telefonu* v aplikaci FIBER Setup. Všechno ostatní zůstává na MQTT a SSH.

## Zapnutí a vypnutí součástí {#turn-components-on-and-off}

Výběr je jeden soubor, `/etc/fiber/platform.yaml`:

```yaml
schema: 1
components:          # true: on, false: off (its data kept), absent: left alone
  base: true
  mosquitto: true
  agent: true
  node-red: true
settings:
  mqtt: { lan: false, tls: false }
  lorawan: { region: eu868 }
  hardware: { minipcie: none }       # none, lte or rak5146
```

Změňte ho příkazem `fiber`, nebo ručně, a pak ho použijte:

```sh
fiber platform list                  # every component: on, off, or left alone
sudo fiber platform enable chirpstack
sudo fiber platform apply            # installs, sets up and starts what is on
fiber platform status                # the last result of each component
```

- **`disable`** součást zastaví a vypne; její nastavení a data zůstanou. Součást, kterou potřebuje
  jiná součást, příkaz odmítne vypnout a uvede název té druhé.
- **Nastavení** (`mqtt.lan`, `hardware.minipcie`) se mění v souboru ručně. Hodnoty jsou `true`
  a `false`, ne `yes` nebo `on`; neznámý klíč se ohlásí i s číslem řádku.
- **`apply`** běží jako služba, takže pokračuje, i když spojení SSH spadne; displej ukazuje jeho
  průběh. Když se změnily řádky desky v zaváděcí konfiguraci, skončí hlášením *restart needed*. Lze
  ho kdykoli spustit znovu: druhé spuštění nic nezmění.
- **Aktualizace:** `sudo fiber platform update` nainstaluje nejnovější vydání vedle stávajícího
  a přejde na něj, jen když se instalace povedla; `sudo fiber platform rollback` se vrátí
  k předchozímu vydání.
