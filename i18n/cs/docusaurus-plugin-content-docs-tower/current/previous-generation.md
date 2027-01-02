---
slug: previous-generation
title: Předchozí generace TOWER
sidebar_label: Předchozí generace
description: "TOWER s C SDK a aplikací HARDWARIO Playground: jak ji poznáte, jak přejít na novou, co si stáhnout, její topicy MQTT a jak sestavit její firmware."
---

# Předchozí generace TOWER {#previous-generation-of-tower}

TOWER má nový firmware a novou aplikaci [**TOWER Playground**](tower-playground/index.md). Moduly zůstávají stejné. Tato stránka je o tom, co bylo předtím: o firmwaru v jazyce C (`twr-sdk`) a aplikaci HARDWARIO Playground.

Předchozí generace je uzavřená. Nic nového v ní nepřibývá a z jejích mnoha repozitářů je teď jeden, [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy). Pokud s platformou TOWER teprve začínáte, tuto stránku nepotřebujete: pokračujte na [**rychlý start**](tower-playground/quick-start.md).

## Kterou generaci mám? {#which-generation-do-i-have}

| | Předchozí | Současná |
|---|---|---|
| Aplikace | HARDWARIO Playground | TOWER Playground |
| Firmware | Názvy jako `twr-radio-push-button`, starší `bcf-radio-push-button` | Názvy jako **Tlačítko** |
| Topicy MQTT | `node/push-button:0/…` | `tower/nodes/0x0000ab12/…` |
| Příkazová řádka | `bcf`, `bcg`, `bch` | `tower` |
| Vlastní firmware | C, `twr-sdk` | Rust, [`hardwario/tower`](https://github.com/hardwario/tower) |

Obě generace si po rádiu nerozumějí. Všechny desky jedné sítě musí být ze stejné generace.

## Přechod na současnou generaci {#moving-to-the-present-generation}

Provede vás návod [**Přechod z HARDWARIO Playground**](tower-playground/migration.md): který nový firmware nahrazuje který starý, jak uzly spárovat a co se změní ve vašich flow.

U předchozí generace zůstaňte, pokud potřebujete něco, co nový firmware ještě nemá, například [**LoRa Module**](hardware-modules/about-lora-module.md), [**GPS Module**](hardware-modules/about-gps-module.md) nebo [**Encoder Module**](hardware-modules/about-encoder-module.md).

## Ke stažení {#downloads}

Všechno si můžete prohlížet přímo na webu v repozitáři [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy):

- [`applications`](https://github.com/hardwario/tower-legacy/tree/main/applications): zdrojové kódy aplikací
- [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries): vydaný firmware připravený k nahrání
- [`sdk`](https://github.com/hardwario/tower-legacy/tree/main/sdk) a [`tools`](https://github.com/hardwario/tower-legacy/tree/main/tools): SDK, HARDWARIO Playground a nástroje pro příkazovou řádku
- [`hardware`](https://github.com/hardwario/tower-legacy/tree/main/hardware): schémata modulů a krabičky pro 3D tisk
- [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation): dřívější dokumentace s průvodcem SDK a všemi návody

Soubory ke stažení jsou ve [**vydání**](https://github.com/hardwario/tower-legacy/releases/latest):

| Soubor | Co obsahuje |
|---|---|
| `tower-legacy.zip` (350 MB) | Všechno výše uvedené v jednom souboru, každý bývalý repozitář s celou historií. |
| `hio-playground-v1.6.0-…` | HARDWARIO Playground 1.6.0 pro Windows, macOS a Linux. |

:::caution

Používejte HARDWARIO Playground **1.6.0**. Verze 1.7.0 a 2.0.0 mají kritickou bezpečnostní zranitelnost: dokud aplikace běží, může kdokoli ve vaší síti číst a měnit soubory ve vašem počítači. Přečtěte si [**bezpečnostní upozornění**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## Jak udržet stávající síť v chodu {#keeping-an-existing-network-running}

Síť, která funguje, bude fungovat dál: uzly, Radio Dongle ani aplikace nic z internetu nepotřebují. Jen stahování firmwaru v aplikaci a v nástroji `bcf` už nefunguje, firmware proto nahrávejte ze souboru.

### Nahrání firmwaru {#installing-firmware}

1. Stáhněte si firmware ze složky [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries), například z `binaries/twr-radio-push-button/v1.6.0`. Soubor s `us915` v názvu je pro Ameriku (915 MHz), soubor bez něj pro Evropu (868 MHz).
2. Připojte desku kabelem USB. Pokud je to Radio Dongle, nejdřív klikněte na záložce **Devices** na **Disconnect**.
3. V aplikaci HARDWARIO Playground otevřete záložku **Firmware**, klikněte na tři tečky vpravo, vyberte soubor `.bin` a nahrajte ho.

Na příkazové řádce udělá totéž `bcf`. Nainstaluje ho [`uv`](https://docs.astral.sh/uv/):

```bash
uv tool install bcf
bcf devices
bcf flash --device /dev/ttyUSB0 firmware.bin
```

Core Module R1.x potřebuje `dfu-util`, [**režim DFU**](hardware-modules/about-core-module.md#core-module-r1x) a volbu `--dfu`:

```bash
bcf flash --dfu firmware.bin
```

### Spárování uzlu {#pairing-a-node}

1. Odpojte uzel od napájení: vyjměte baterie, odpojte kabel USB nebo napájecí adaptér.
2. V aplikaci HARDWARIO Playground otevřete záložku **Devices**, připojte Radio Dongle a klikněte na **Start pairing**.
3. Připojte napájení uzlu. Uzel se objeví v seznamu.
4. Opakujte to s dalšími uzly a potom párování ukončete stejným tlačítkem.

### Bez aplikace, na serveru {#on-a-server}

Práci aplikace HARDWARIO Playground zastanou na Raspberry Pi nebo jiném počítači bez obrazovky tři programy: MQTT broker Mosquitto, služba brány `bcg` a nástroj `bch`.

```bash
sudo apt install mosquitto mosquitto-clients
uv tool install --python 3.11 bcg
uv tool install bch
bcg --device /dev/ttyUSB0
```

`bcg` 1.17.0 potřebuje Python 3.11 nebo starší. V dalším terminálu spárujte uzly a sledujte zprávy:

```bash
bch pairing --start
bch pairing --stop
bch node list
bch sub
```

`bcg -c config.yaml` čte nastavení ze souboru:

```yaml
device: /dev/ttyUSB0
name: usb-dongle
mqtt:
  host: 127.0.0.1
  port: 1883
  username: user
  password: secret
```

## Topicy MQTT {#mqtt-topics}

- `{id}` je alias uzlu, například `push-button:0`, nebo jeho ID z 12 hexadecimálních číslic.
- `{name}` je název brány, u zařízení Radio Dongle `usb-dongle`.
- Každý obsah zprávy je JSON: text je v uvozovkách (`"#250000"`), prázdný obsah znamená `null`.

### Co uzly hlásí {#node-topics}

| Hodnota | Topic |
|---|---|
| Firmware a jeho verze | `node/{id}/info` |
| Napětí, Battery Module | `node/{id}/battery/standard/voltage` |
| Napětí, Mini Battery Module | `node/{id}/battery/mini/voltage` |
| Teplota, Core Module (°C) | `node/{id}/thermometer/0:1/temperature` |
| Teplota, Climate Module nebo tag (°C) | `node/{id}/thermometer/0:0/temperature` |
| Relativní vlhkost (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Osvětlenost (lx) | `node/{id}/lux-meter/0:0/illuminance` |
| Tlak vzduchu (Pa), nadmořská výška (m) | `node/{id}/barometer/0:0/pressure`, `…/altitude` |
| CO₂ (ppm) | `node/{id}/co2-meter/-/concentration` |
| Tlačítko: krátké stisky, dlouhé stisky, délka stisku | `node/{id}/push-button/-/event-count`, `…/hold-count`, `…/hold-duration` |
| Tlačítka modulu LCD Module | `node/{id}/push-button/lcd:left/event-count`, `…/lcd:right/event-count` |
| Pohyb | `node/{id}/pir/-/event-count` |

V zápisu `0:4` je první číslo sběrnice I²C a druhé označuje revizi senzoru a jeho adresu.

### Co můžete nastavit {#set-topics}

| Co | Topic | Příklad |
|---|---|---|
| Relé, Power Module | `node/{id}/relay/-/state/set`, `…/get` | `true` |
| Relé, Relay Module | `node/{id}/relay/0:0/state/set`, `…/get` | `false` |
| Impulz, Relay Module (ms) | `node/{id}/relay/0:0/pulse/set` | `{"duration": 200, "direction": true}` |
| LED, Core Module | `node/{id}/led/-/state/set` | `true` |
| LED pásek: jas (%) | `node/{id}/led-strip/-/brightness/set` | `50` |
| LED pásek: barva, v závorce bílá | `node/{id}/led-strip/-/color/set` | `"#250000"`, `"#250000(80)"` |
| LED pásek: části | `node/{id}/led-strip/-/compound/set` | `[20, "#ff0000", 20, "#00ff00"]` |
| LED pásek: efekt | `node/{id}/led-strip/-/effect/set` | `{"type": "rainbow", "wait": 50}` |
| LED pásek: teploměr | `node/{id}/led-strip/-/thermometer/set` | `{"temperature": 22.5, "min": -20, "max": 50}` |
| LCD Module: text | `node/{id}/lcd/-/text/set` | `{"x": 5, "y": 10, "text": "HARDWARIO"}` |
| LCD Module: smazání | `node/{id}/lcd/-/screen/clear` | |

Efekty jsou `test`, `rainbow`, `rainbow-cycle`, `theater-chase-rainbow` a s barvou `color` také `color-wipe`, `theater-chase`, `stroboscope`, `icicle` a `pulse-color`.

### Brána {#gateway-topics}

| Co | Topic a obsah | Odpověď |
|---|---|---|
| O bráně | `gateway/all/info/get` | `gateway/{name}/info` |
| Zahájit párování | `gateway/{name}/pairing-mode/start` | `gateway/{name}/attach` s ID každého nového uzlu |
| Ukončit párování | `gateway/{name}/pairing-mode/stop` | `gateway/{name}/pairing-mode` |
| Seznam uzlů | `gateway/{name}/nodes/get` | `gateway/{name}/nodes` |
| Přidat uzel | `gateway/{name}/nodes/add` `"{id}"` | `gateway/{name}/attach` |
| Odebrat uzel | `gateway/{name}/nodes/remove` `"{id}"` | `gateway/{name}/detach` |
| Odebrat všechny uzly | `gateway/{name}/nodes/purge` | `gateway/{name}/nodes` |
| Přejmenovat uzel | `gateway/{name}/alias/set` `{"id": "{id}", "alias": "kitchen"}` | `gateway/{name}/alias/set/ok` |

## Sestavení firmwaru {#building-the-firmware}

Potřebujete Git, CMake, Ninja a GNU Arm Embedded Toolchain (`arm-none-eabi-gcc`).

```bash
git clone https://github.com/hardwario/tower-legacy.git
cd tower-legacy/applications/twr-radio-push-button
cmake -B obj/debug -G Ninja -DTYPE=debug -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/debug
```

V každé aplikaci je `sdk` odkaz na složku `sdk/twr-sdk`. Ve Windows ho nahraďte kopií této složky.

Firmware je v souboru `out/debug/firmware.bin`. Prázdný projekt, ze kterého můžete vyjít, je `twr-skeleton`. Průvodce SDK a návody jsou ve složce [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation).
