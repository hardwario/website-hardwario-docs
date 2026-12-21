---
slug: chester-x16
title: CHESTER-X16 (1-Wire slave)
description: "Extension module that makes CHESTER a device on a host's 1-Wire bus: DS28E17 bridge for 3.0–5.5 V buses, a 6–28 VDC power input and input voltage measurement."
keywords: [CHESTER-X16, 1-Wire slave, 1-Wire device, DS28E17, 1-Wire to I2C bridge, level translator, BSS138BKS, step-down, TPS62933, ADS1013, input voltage measurement, ctr_x16, CHESTER SDK, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Hardware revision v1, documented from tag v1-rc2 (2026-12-20, the first five samples are ordered from it;
    HPS.261005.01-R2); the schematic PDF and iBOM are from v1-rc2: regenerate both from the final v1 tag before the
    release. The top render and the module drawing are made from v1-rc2 too. The Firmware section describes the CHESTER
    SDK driver ctr_x16 of chester-sdk PR #16 with its second round of fixes, not merged on 2026-12-21: once it is
    released, name the SDK release, link the sample on main and consider the heading "CHESTER SDK usage" of the other
    module pages. Still open: photo of the real board instead of the 3D render (after the samples), images imported to
    the artwork library. */}

# CHESTER-X16

The **CHESTER-X16** is a **1-Wire slave** extension module for the CHESTER platform. It makes CHESTER a device on another system's **1-Wire** bus: a 1-Wire host finds CHESTER by its ROM ID and reads and writes its data. The module can also power CHESTER from an external **6–28 VDC** line.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('./images/chester-x16-top.webp')} alt="3D render of the red CHESTER-X16 v1 board showing the DS28E17 bridge, the step-down converter with its inductor, the input and output capacitors and the two Schottky diodes"/>

</div>

## Module overview

CHESTER-X16 connects CHESTER to an existing 1-Wire installation as one more device on the bus, next to the usual sensors. A data logger, a controller, a Linux computer or another CHESTER with a 1-Wire master can read what CHESTER measures.

The module carries the Analog Devices **DS28E17** 1-Wire-to-I²C bridge. The host sees it as a 1-Wire device with family code `0x19` and a unique 64-bit ROM ID. The bridge turns every host transaction into an I²C transfer on a **dedicated I²C bus** between the bridge and the CHESTER processor, where CHESTER answers as the I²C target. The system I²C bus of CHESTER stays separate: the bridge cannot reach the other devices on it.

An N-channel MOSFET level translator (**BSS138BKS**) connects the bridge to the host's bus. The module therefore works on host buses pulled up to **3.0–5.5 V**, which covers the 1-Wire masters of the CHESTER family, and a host bus that stays live never powers CHESTER while it is off. The bus pull-up is the host's.

An external **6–28 VDC** line on **+VIN** feeds the on-board **TPS62933** step-down converter. Its 4.56 V output powers the CHESTER mainboard (+V) through a Schottky OR-ing diode, so the mainboard runs from the DC line while it is present and from its own battery otherwise, as long as the battery connects through its own series diode, which is the default. A series Schottky diode (**PMEG6010ELR**) protects the DC input against reverse polarity; the module has no surge protection of its own. See [Bus and power connection](#bus-and-power-connection) for both.

An on-board **ADS1013** 12-bit ADC, read over the system **I²C** bus, measures the voltage on +VIN through a precision divider.

## Key features

* **1-Wire Device:** DS28E17 bridge with family code `0x19` and a unique 64-bit ROM ID; standard speed (15 kbps) and overdrive (77 kbps).
* **Host Buses from 3.0 to 5.5 V:** MOSFET level translator; the host supplies the pull-up, and a live bus never back-powers CHESTER.
* **Dedicated I²C Bus:** The bridge talks only to the CHESTER processor; the system I²C bus stays separate.
* **Sleep and Wake-Up:** CHESTER puts the bridge to sleep and wakes it on its SLEEP and WAKEUP lines; the S1 solder bridge adds a wake-up on bus activity.
* **Wide DC Input:** Optional external **6–28 VDC** on +VIN via the on-board TPS62933 step-down converter, which also powers the CHESTER mainboard.
* **Reverse-Polarity Protection:** Series Schottky diode (PMEG6010ELR) on the DC input.
* **Input Voltage Measurement:** 12-bit I²C ADC (ADS1013) with its address set by the S2 solder bridge.

## Typical applications

* **CHESTER as a 1-Wire Device:** A controller or data logger with a 1-Wire master reads values that CHESTER measures or receives.
* **Linux Gateways:** The Linux 1-Wire subsystem (driver `w1_ds28e17`) presents each module as an I²C adapter.
* **CHESTER to CHESTER:** A CHESTER with its own 1-Wire master reads another CHESTER through the DS28E17 driver of the CHESTER SDK.
* **DC-Powered Installations:** Running CHESTER from a 6–28 VDC line, with input voltage monitoring.

## Technical specifications

| Parameter | Value |
| :--- | :--- |
| **Module type** | 1-Wire slave interface module |
| **1-Wire bridge** | DS28E17, family code `0x19`, unique 64-bit ROM ID |
| **1-Wire speed** | Standard 15 kbps, overdrive 77 kbps |
| **Host bus voltage** | 3.0–5.5 V, pull-up provided by the host |
| **CHESTER side** | Dedicated I²C bus on GP0 (SCL) and GP1 (SDA), 100 kHz set by the host (the bridge starts at 400 kHz); CHESTER is the I²C target |
| **Transfer size** | 1–255 bytes per command |
| **Bridge current** | 2.6 mA typical awake, 0.3 µA typical asleep |
| **Power input (+VIN)** | 6–28 VDC (optional external supply) |
| **Power output (+V)** | About 4.0–4.3 V typical, up to 4.5 V at light load (the 4.56 V step-down output behind a Schottky OR-ing diode); powers the CHESTER mainboard, up to 1 A |
| **Voltage monitoring** | On-board 12-bit I²C ADC (ADS1013), measures +VIN with 16 mV resolution |
| **Host interface** | Dedicated I²C bus (GP0, GP1), SLEEP and WAKEUP lines (GP2, GP3), system I²C bus for the ADC |
| **Board interface** | Castellated holes on two opposite edges, soldered to the CHESTER mainboard |
| **Hardware revision** | v1 (v1-rc2) |

## Key components

| Component | Part number | Description |
| :--- | :--- | :--- |
| **1-Wire Bridge** | DS28E17 | 1-Wire slave to I²C master bridge |
| **Level Translator** | BSS138BKS | Dual N-channel MOSFET, 60 V; connects the bridge to the host's bus |
| **DC-DC Converter** | TPS62933 | Step-down converter, 6–28 VDC input |
| **Voltage-Monitoring ADC** | ADS1013 | 12-bit I²C ADC; measures +VIN; I²C address set by the S2 solder bridge |
| **Schottky Diodes** | PMEG6010ELR (2x) | Reverse-polarity protection of the DC input, OR-ing of the step-down output |

## Pin configuration

The module uses a standardized header layout compatible with CHESTER extension slots.

:::note
The pin configuration shown is for the CHESTER-M CGLS mainboard.
:::

### CHESTER-X16 connector pinout

![CHESTER-X16 terminal block pinout: GND, DQ, NC, NC, NC, +V, GND, +VIN on pins 1-8](images/tb-chester-x16.webp)

| Pin | Signal | Type | Description |
| :---: | :--- | :--- | :--- |
| 1 | GND | Ground | 1-Wire return |
| 2 | DQ | Data I/O | 1-Wire data, to the host's bus (3.0–5.5 V) |
| 3 | NC | | Not connected |
| 4 | NC | | Not connected |
| 5 | NC | | Not connected |
| 6 | +V | Power Output | CHESTER supply rail: the step-down output after the OR-ing diode with +VIN present, the battery voltage without it |
| 7 | GND | Ground | Supply return |
| 8 | +VIN | Power Input | Optional external DC input to the on-board step-down (6–28 VDC) |

:::info
The module can run directly from the CHESTER mainboard. When an external **6–28 VDC** supply is connected to **+VIN** (Pin 8), the on-board TPS62933 step-down converter powers the CHESTER mainboard.
:::

:::caution
Pin 6 carries the CHESTER supply rail without a fuse: a short on pin 6 shorts the CHESTER supply. A load on pin 6 draws from the CHESTER battery when +VIN is not connected.
:::

:::caution
All terminal solder bridges of the slot that carries the CHESTER-X16 must be open. Each bridge connects a terminal position to a net of the mainboard or carrier board (GND, VDD, the 1-Wire line DQ and, on the CHESTER-C4, also SCL, SDA or INT), while the module has its own signals on positions 2, 6 and 8 and its ground on positions 1 and 7. A closed bridge would:

- on the CHESTER-M (see [Terminal block solder bridges](../hardware-description/chester-m.md#terminal-block-solder-bridges)):
  - on position 8, short the module's +VIN to GND;
  - on position 6, short the CHESTER supply rail (+V) to GND, or join it to the mainboard's VDD;
  - on position 2, short the host's 1-Wire bus (DQ) to GND, or join it to the mainboard's own 1-Wire line (DQ);
- on the CHESTER-C4, which has a DQ, a GND and a VDD bridge on every position of both slots:
  - on positions 2, 6 and 8, short the host's 1-Wire bus (DQ), the CHESTER supply rail (+V) or the module's +VIN to GND, or put it on the CHESTER's VDD or 1-Wire line (DQ);
  - on positions 1 and 7, where the module has GND, short VDD or the 1-Wire line to GND.
:::

### Control signals

The CHESTER mainboard controls the module through the GP pins of the module slot:

| CHESTER-X pin | Function | Description |
| :--- | :--- | :--- |
| GP0 | 1W_SCL | SCL of the dedicated I²C bus between the bridge and CHESTER (10 kΩ pull-up) |
| GP1 | 1W_SDA | SDA of the dedicated I²C bus (10 kΩ pull-up) |
| GP2 | SLEEP | A falling edge puts the bridge to sleep (330 kΩ pull-up) |
| GP3 | WAKEUP | A rising edge wakes the bridge, typically in 300 µs (330 kΩ pull-down) |
| SDA, SCL | I²C | ADS1013 ADC |

### 1-Wire host requirements

The host reaches CHESTER through the **DS28E17** device commands, not by emulating a 1-Wire sensor. Hosts that read only fixed sensor families, such as DS18B20 thermometers, are not supported.

* **Commands:** Write Data With Stop (`4Bh`), Read Data With Stop (`87h`), Write, Read Data With Stop (`2Dh`) and the other DS28E17 commands; each command that carries an I²C transfer ends with a CRC16. The host waits out each I²C transfer by a delay or by polling single bits.
* **I²C speed:** The bridge starts at 400 kHz after every power-up, which means after every loss of the CHESTER supply too. Write `00h` with Write Configuration (`D2h`) after each power-up to set 100 kHz; never set 900 kHz.
* **Resets:** Repeat a reset that found no device: after the bridge has slept, the first reset may only wake it.
* **Addressing:** Match ROM with the ROM ID of the module on a bus with more devices; Skip ROM only when the module is the only device on the bus.
* **Hosts:** Linux with the kernel driver `w1_ds28e17`, a CHESTER with the DS28E17 driver of the CHESTER SDK, or any host whose 1-Wire stack implements the DS28E17 commands.

With +VIN connected, the bridge stays awake. Asleep, the bridge ignores the 1-Wire bus until a rising edge on WAKEUP wakes it. The **S1** solder bridge joins WAKEUP to the 1-Wire pin of the bridge, so with S1 closed the host's own reset pulse wakes it, and the bridge can sleep between sessions on battery. S1 is open when the module leaves the factory: then only CHESTER can wake the bridge, so on battery the bridge stays awake too and draws 2.6 mA typical, about 62 mAh a day (see [Firmware](#firmware)). R9, the 330 kΩ WAKEUP pull-down, is fitted on every module, so with S1 closed it draws about 10 µA from VDD while the bus is idle. A DQ line held at GND (a shorted line, or an unpowered host that holds it low) draws 1.4–1.5 mA from VDD for as long as it stays low, through the 2.2 kΩ pull-up on the bridge side of the level translator; the firmware cannot switch it off.

### Host interface (I²C)

The on-board **ADS1013** ADC measures +VIN on its AIN0 input through a **330 kΩ / 22 kΩ** divider (0.1 % resistors), with 16 mV resolution.

The I²C address of the ADC is set by the **S2** solder bridge on the module. S2 is closed when the module leaves the factory:

| Solder bridge S2 | I²C address |
| :--- | :---: |
| Closed (default) | `0x4a` |
| Cut | `0x49` |

Address `0x4a` is free on every CHESTER mainboard and carrier board, so as delivered the module needs no address change in either slot. On the CHESTER-C5 carrier board, the module goes in slot B only (see [Compatible CHESTER configurations](#compatible-chester-configurations)).

:::caution
Cut S2 only when the other slot holds a module that also uses `0x4a`, such as a CHESTER-X3 set for slot B or a CHESTER-X17 with its S1 closed (as delivered). Next to a CHESTER-X17, cut the bridge on one of the two modules only. Do not cut S2 on the CHESTER-C5 carrier board or next to a CHESTER-X4, CHESTER-X10, CHESTER-X12, CHESTER-X99 or another module at `0x49` (see [I²C address space](../hardware-description/i2c-address-space.md)). The CHESTER-C5 uses `0x49` itself, so on a CHESTER-C5 the CHESTER-X16 cannot share the carrier with a CHESTER-X17, a CHESTER-X3 set for slot B or another module at `0x4a`. To restore `0x4a`, close S2 again with solder. With S2 cut, set `0x49` in the firmware as well (see [Firmware](#firmware)).
:::

## Bus and power connection

Connect the host's 1-Wire bus to **DQ** (Pin 2) and **GND** (Pin 1). Connect the optional DC supply to **+VIN** (Pin 8) and **GND** (Pin 7).

:::caution
Keep the voltage on **+VIN** at or below 28 V. The module has no surge rating and no surge protection of its own; on +VIN it has only the series diode against reverse polarity. The 28 V TVS diodes on the terminal lines sit on the CHESTER mainboard or carrier board (SMA6J28A on the CHESTER-M) and are not a surge rating for the module: they clamp above the 30 V operating and 32 V absolute maximum input ratings of its step-down converter.
:::

:::danger
With a DC supply on **+VIN**, the module holds the CHESTER supply rail (+V) at about 4.0–4.4 V and drives current into any battery that sits on +V without a series diode. Connect the CHESTER battery only through its series diode, as it is by default. On the CHESTER-M, keep the solder bridge **S5** (marked NO DIODE, on older boards NO FUSE) open and do not connect a battery pack to the **BATTERY** connector (JP6); on the CHESTER-C4, keep the solder bridge **S1** (marked NO DIODE) open. Otherwise a Li-SOCl₂ primary cell is charged in reverse, with a risk of overheating and fire (see [Power management](../power-management.md)).
:::

## Compatible CHESTER configurations

The CHESTER-X16 module can be used with various CHESTER mainboard configurations. Only one CHESTER-X16 can be installed on a CHESTER (see [Ordering codes](../ordering-codes.md#chester-x16)). Below are examples of compatible setups:

:::caution
On the CHESTER-C5 carrier board, put the CHESTER-X16 only in slot B, never in slot A. Slot A of the CHESTER-C5 is not a free slot: its terminal lines A1–A8 are the board's own 1-Wire channels (DS2482S-800+, IO0–IO7), and its GP0 line enables the converter that supplies this 1-Wire interface. In slot A, the module would put +VIN (6–28 VDC), +V, the host's 1-Wire bus (DQ) and GND on these lines and destroy or short the 1-Wire interface, and the module's 1W_SCL line would switch the 1-Wire supply. For a CHESTER-C5, order the module as `CHESTER-X16:B` and keep its S2 closed: the CHESTER-C5 itself uses `0x49`.
:::

<div class="container">
<div class="row">
<div class="col col--6">
<h4>CHESTER-M (CGLS)</h4>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![CHESTER-M CGLS mainboard with D-cell battery, supercapacitors, and A/B terminal blocks](images/chester-x16-cgls.webp)

</div>

</div>
<div class="col col--6">
<h4>CHESTER-C4</h4>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![CHESTER-C4 carrier board, a blue PCB with dual D-cell battery holder and terminal blocks](images/chester-x16-c4.webp)

</div>

</div>
</div>
</div>

## Firmware

The CHESTER SDK driver for the CHESTER-X16 is in preparation: it is in review in [chester-sdk pull request #16](https://github.com/hardwario/chester-sdk/pull/16) and not yet part of a CHESTER SDK release. This section describes the driver as it stands there; details can still change before the release.

The module is enabled with the shield of its slot, `ctr_x16_a` for slot A or `ctr_x16_b` for slot B, set in the application's `CMakeLists.txt` before `find_package(Zephyr ...)`, for example `set(SHIELD ctr_x16_a)`. A module ordered as `CHESTER-X16:A` (see [Ordering codes](../ordering-codes.md#chester-x16)) is used with `ctr_x16_a`; on a CHESTER-C5, where the module sits in slot B, use `ctr_x16_b`. The build stops with an error when both shields are enabled. The shield also turns on the driver (`CONFIG_CTR_X16`) and, when the application has a shell, the `x16` shell commands.

On the dedicated bus, CHESTER answers as the I²C target `0x12` with a register map of 256 bytes, little-endian:

| Address | Block | Content |
| :--- | :--- | :--- |
| `0x00` | Identity | Version of the register map, CHESTER serial number, firmware version, uptime |
| `0x20` | Status | Power source (+VIN or battery), bridge flags, battery voltage, +VIN voltage, error flags, age of the block |
| `0x40` | Measurements | Sequence counter, age, length and up to 55 bytes of data from the application |
| `0x80` | Commands | Sleep timeout of the bridge (u16, in ms: `0` keeps it awake, otherwise 250–65535), measurement request (u8) |

The host reads with Write, Read Data With Stop (`2Dh`): the register address, then up to 255 bytes from it. It writes only to the command block, with Write Data With Stop (`4Bh`): the register address, then the data. The layout of the measurement data is up to the application and agreed with the host; the application writes it with `ctr_x16_set_measurements()` and answers a measurement request of the host in a callback set with `ctr_x16_set_meas_request_cb()` (API in `chester/drivers/ctr_x16.h`). The host follows the [1-Wire host requirements](#1-wire-host-requirements): it repeats a reset that found no device, sets 100 kHz after every power-up of the bridge and never sets 900 kHz.

With +VIN, the driver keeps the bridge awake. It detects S1 by itself, on GP3: on battery with S1 closed, it puts the bridge to sleep once the sleep timeout (1 s by default) has passed since the last transaction, and the host's next reset wakes it; with S1 open, it keeps the bridge awake and, within 10 s by default, wakes it again after the host has put it to sleep with Enable Sleep Mode (`1Eh`). With S1 closed, GP3 is part of the host's 1-Wire bus, so no other code may use the GP pins of the module's slot (for example the `ctr_gpio` channels of the slot or the GPIO shell).

The driver reads the ADS1013 at the address that the devicetree gives, `0x4a` as delivered, and tries no other address. With S2 cut, point the module node at the ADS1013 at `0x49` in the application overlay, for example in slot A:

```dts
&ctr_x16_a { io-channels = <&ctr_x16_ads1013_49 0>; };
&ctr_x16_ads1013_49 { status = "okay"; };
&ctr_x16_ads1013_4a { status = "disabled"; };
```

The build stops with an error when another enabled device on the system I²C bus uses the address of the ADS1013. The check sees only the modules that the CHESTER SDK describes, so the S2 rule above still applies to the others.

For bring-up, the `x16` shell commands show the state of the module and the bridge (`x16 status`), measure +VIN (`x16 measure`), wake the bridge or put it to sleep (`x16 wake`, `x16 sleep`), dump the register map as the host reads it (`x16 map`) and publish test measurement data (`x16 publish <hex>`). The `chester_x16` sample uses the module in slot A: every 30 s, and whenever the host requests a measurement, it publishes the +VIN voltage and the uptime as measurement data.

## Schematic diagrams

The complete schematic, covering the main page, the power input and voltage measurement, and the 1-Wire bridge, is available as a PDF:

- [Schematic of hardware v1-rc2 (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x16-v1.pdf)
- [Interactive CHESTER-X16 browser, hardware v1-rc2](pathname:///download/ibom/hwio-chester-x16-v1.html)

## Module drawing

<div style={{ maxWidth: '500px' }}>

![CHESTER-X16 v1 board layout drawing with edge signals: +V, WAKEUP, SLEEP, 1W_SDA, 1W_SCL, SDA, SCL, VDD, GND on top; +VIN, GND, +V, DQ, GND on the terminal block](images/pc-chester-x16.webp)

</div>
