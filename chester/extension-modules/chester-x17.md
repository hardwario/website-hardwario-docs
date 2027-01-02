---
slug: chester-x17
title: CHESTER-X17 (5 V and 12 V outputs)
description: "Power extension module for CHESTER: switchable 5 V and 12 V outputs for external sensors from the CHESTER battery, optional 6–28 VDC input."
keywords: [CHESTER-X17, power module, 5 V output, 12 V output, sensor power supply, boost converter, step-down, TPS62933, TLV61047, TPS22917, ADS1013, input voltage measurement, ctr_x17, CHESTER SDK, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Hardware revision v1, documented from tag v1-rc2 (2026-12-20, five samples ordered); the schematic PDF and iBOM
    are from v1-rc2: regenerate both from the final v1 tag before the release. The CHESTER SDK section describes
    chester-sdk PR #15 (driver ctr_x17) with fw-lead's fixes F1-F4, not merged on 2026-12-20: merge this page only
    after it. Still open: photo of the real board instead of the 3D render, output currents measured on the samples,
    images imported to the artwork library. */}

# CHESTER-X17

The **CHESTER-X17** is a **power** extension module for the CHESTER platform. It supplies external sensors with a switchable **5 V** and **12 V** output. Both outputs run from the CHESTER battery alone; an optional external **6–28 VDC** line can power CHESTER and both outputs instead.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('./images/chester-x17-top.webp')} alt="3D render of the red CHESTER-X17 v1 board showing the step-down converter, the two boost converters with their inductors, and the two resettable fuses"/>

</div>

## Module overview

CHESTER-X17 is built for sensors that need more than the CHESTER battery voltage: 5 V sensors, and 12 V sensors and transmitters. The CHESTER mainboard switches the outputs through the module slot's GP pins, so a sensor can be powered only while it is measured.

An external **6–28 VDC** line on **+VIN** feeds the on-board **TPS62933** step-down converter. Its 4.56 V output powers the CHESTER mainboard (+V) through a Schottky OR-ing diode, so the mainboard runs from the DC line while it is present and from its own battery otherwise, as long as the battery connects through its own series diode, which is the default. A series Schottky diode (**PMEG6010ELR**) protects the DC input against reverse polarity; the module has no surge protection of its own. See [Sensor and power connection](#sensor-and-power-connection) for both.

The outputs are made from the mainboard supply (+V), so they work from the CHESTER battery as well as from the DC line. A **TPS22917** load switch connects +V to a **TLV61047** boost converter, which makes the **5 V** rail. A second TPS22917 connects the 5 V rail to a second TLV61047, which makes **12 V**. The load switches limit the inrush current. When the 12 V output is switched off, it falls to 0 V; without a load this can take tens of seconds, as its output capacitors discharge only through the feedback divider. Each output reaches the terminal block through a resettable PTC fuse (**0ZCG0050AF2C**).

An on-board **ADS1013** 12-bit ADC, read over **I²C**, measures the input voltage behind the protection diode through a precision divider. The divider is connected only for the measurement, so in between it draws practically no current from the DC line (leakage only).

## Key features

* **Switchable 5 V Output:** TLV61047 boost converter behind a TPS22917 load switch, switched by the CHESTER mainboard.
* **Switchable 12 V Output:** Second TLV61047 boost converter, made from the 5 V rail and switched by its own TPS22917 load switch.
* **Output Protection:** Each output has its own resettable PTC fuse against overload.
* **Wide DC Input:** Optional external **6–28 VDC** on +VIN via the on-board TPS62933 step-down converter, which also powers the CHESTER mainboard.
* **Runs from the Battery:** Without the DC line, both outputs run from the CHESTER battery.
* **Reverse-Polarity Protection:** Series Schottky diode (PMEG6010ELR) on the DC input.
* **Input Voltage Measurement:** 12-bit I²C ADC (ADS1013) over the whole input range, with a divider that is switched off between measurements.

## Typical applications

* **Industrial Sensors:** Powering 12 V sensors and transmitters, such as pressure and level transmitters.
* **5 V Sensors:** Ultrasonic distance sensors and other 5 V devices.
* **Battery-Powered Measurement:** Sensors switched on only for the measurement, to save the battery.
* **DC-Powered Installations:** Running CHESTER and its sensors from a 6–28 VDC line, with input voltage monitoring.

## Technical specifications

| Parameter | Value |
| :--- | :--- |
| **Module type** | Power module with switchable 5 V and 12 V outputs |
| **Power input (+VIN)** | 6–28 VDC (optional external supply) |
| **Power output (+V)** | Step-down output (4.56 V) through a Schottky OR-ing diode, powers the CHESTER mainboard |
| **5 V output** | Nominal 5 V (5.04 V typical, about ±3 %; under load less the drop across the fuse), switched by the CHESTER mainboard, PTC fuse |
| **12 V output** | Nominal 12 V (11.97 V typical, about ±3 %; under load less the drop across the fuse), switched by the CHESTER mainboard (runs together with the 5 V output), PTC fuse |
| **Output power with +VIN** | About 2 W for both outputs together at 70 °C, less what the CHESTER takes from +V, set by the 1 A input and OR-ing diodes; the 5 V output alone about 1.5 W, set by its fuse; an estimate, not a guaranteed rating |
| **Voltage monitoring** | On-board 12-bit I²C ADC (ADS1013), measures the input voltage behind the protection diode; range up to about 38.9 V (above the 28 V input rating), 19 mV resolution |
| **Host interface** | I²C, GP0–GP2 control outputs |
| **Board interface** | Castellated holes on two opposite edges, soldered to the CHESTER mainboard |
| **Hardware revision** | v1 (v1-rc2) |

{/* Output currents: add after the measurement on the v1-rc2 samples. */}

## Key components

| Component | Part number | Description |
| :--- | :--- | :--- |
| **DC-DC Converter** | TPS62933 | Step-down converter, 6–28 VDC input, 4.56 V output |
| **Boost Converters** | TLV61047 (2x) | Boost converters for the 5 V and 12 V outputs |
| **Load Switches** | TPS22917 (2x) | Switch the supply of the 5 V and 12 V boost converters |
| **Voltage-Monitoring ADC** | ADS1013 | 12-bit I²C ADC; measures the input voltage behind the protection diode; I²C address set by the S1 solder bridge |
| **Divider Switch** | DMP4065S, MMUN2234 | P-channel MOSFET with its driver, connects the input divider for the measurement |
| **Schottky Diodes** | PMEG6010ELR (4x) | Input protection, OR-ing of the step-down output, rectifiers of the two boost converters |
| **Output Fuses** | 0ZCG0050AF2C (2x) | Resettable PTC fuses against overload on the 5 V and 12 V outputs |

## Pin configuration

The module uses a standardized header layout compatible with CHESTER extension slots.

:::note
The pin configuration shown is for the CHESTER-M CGLS mainboard.
:::

### CHESTER-X17 connector pinout

![CHESTER-X17 terminal block pinout: GND, +12V, GND, +5V, NC, NC, GND, +VIN on pins 1-8](images/tb-chester-x17.webp)

| Pin | Signal | Type | Description |
| :---: | :--- | :--- | :--- |
| 1 | GND | Ground | Ground, return of the 12 V output |
| 2 | +12V | Power Output | Switchable 12 V output for external sensors |
| 3 | GND | Ground | Ground, return of the 5 V output |
| 4 | +5V | Power Output | Switchable 5 V output for external sensors |
| 5 | NC | | Not connected |
| 6 | NC | | Not connected |
| 7 | GND | Ground | Ground, return of +VIN |
| 8 | +VIN | Power Input | Optional external DC input to the on-board step-down (6–28 VDC) |

:::info
The module can run directly from the CHESTER mainboard. When an external **6–28 VDC** supply is connected to **+VIN** (Pin 8), the on-board TPS62933 step-down converter powers the CHESTER mainboard and, through it, both outputs.
:::

:::caution
All terminal solder bridges of the slot that carries the CHESTER-X17 must be open. Each bridge connects a terminal position to a net of the mainboard or carrier board (GND, VDD, the 1-Wire line DQ and, on the CHESTER-C4, also SCL, SDA or INT), while the module drives its own net on the same position. A closed bridge would:

- on the CHESTER-M (see [Terminal block solder bridges](../hardware-description/chester-m.md#terminal-block-solder-bridges)):
  - on position 8, short the module's +VIN to GND;
  - on position 4, short the module's +5V to GND;
  - on position 2, short the module's +12V to GND, or put it on the 1-Wire line (DQ);
  - on position 3, where the module has GND, short the mainboard's VDD to GND;
- on the CHESTER-C4, which has a DQ, a GND and a VDD bridge on every position of both slots:
  - on positions 2, 4 and 8, short the module's +12V, +5V or +VIN to GND, or put it on the CHESTER's VDD or 1-Wire line (DQ);
  - on positions 1, 3 and 7, where the module has GND, short VDD or the 1-Wire line to GND;
  - in slot B, also put the module's +5V on SDA (the SDA bridge on position 4) or tie SCL to GND (the SCL bridge on position 3).
:::

### Control signals

The CHESTER mainboard controls the module through the GP pins of the module slot:

| CHESTER-X pin | Function | Description |
| :--- | :--- | :--- |
| GP0 | ADC_EN | Connects the input divider to the ADC for a measurement |
| GP1 | PWR_ON | Turns on the 5 V output (load switch and 5 V boost converter) |
| GP2 | EN_12V | Turns on the 12 V output (load switch of the 12 V boost converter); needs PWR_ON |
| GP3 | NC | Not connected |
| SDA, SCL | I²C | ADS1013 ADC |

To turn on the 5 V output, set **PWR_ON**. To turn on the 12 V output, set **PWR_ON** and **EN_12V**: the 12 V converter is supplied from the 5 V rail, so the 5 V output is on whenever the 12 V output is. Clear **EN_12V** first when switching off. After power-up or reset, and whenever the mainboard does not drive the pins, both outputs are off and the divider is disconnected: PWR_ON and EN_12V have 820 kΩ pull-down resistors, and ADC_EN drives a transistor with a built-in base-emitter resistor.

### Host interface (I²C)

The on-board **ADS1013** ADC measures the input voltage behind the protection diode on its AIN0 input, through a **180 kΩ / 10 kΩ** divider (0.1 % resistors). The ADS1013 has a fixed full scale of 2.048 V, so the measurement reaches about **38.9 V** in steps of 19 mV: it covers the whole 6–28 VDC input range and goes beyond the 28 V rating of the input. A reading is the voltage on +VIN minus the forward voltage of the diode, a few hundred millivolts depending on the load and the temperature. Set **ADC_EN** (GP0), wait at least 1 ms for the divider to settle, measure, then clear ADC_EN.

The I²C address of the ADC is set by the **S1** solder bridge on the module. S1 is closed when the module leaves the factory:

| Solder bridge S1 | I²C address |
| :--- | :---: |
| Closed (default) | `0x4a` |
| Cut | `0x49` |

Address `0x4a` is free on every CHESTER mainboard and carrier board, so the module works in either slot as delivered.

:::caution
Cut S1 only when the other slot holds a module that also uses `0x4a`: a CHESTER-X3 set for slot B, a CHESTER-X16 with its S2 closed, or a second CHESTER-X17. Do not cut S1 on the CHESTER-C5 carrier board or next to a CHESTER-X4, CHESTER-X10, CHESTER-X12, CHESTER-X99 or another module at `0x49` (see [I²C address space](../hardware-description/i2c-address-space.md)). To restore `0x4a`, close S1 again with solder. With S1 cut, point the firmware at `0x49` as well (see [CHESTER SDK usage](#chester-sdk-usage)).
:::

## Sensor and power connection

Connect a 12 V sensor to **+12V** (Pin 2) and **GND** (Pin 1), and a 5 V sensor to **+5V** (Pin 4) and **GND** (Pin 3). Connect the optional DC supply to **+VIN** (Pin 8) and **GND** (Pin 7).

With a DC supply on +VIN, the two outputs together can deliver about 2 W at 70 °C, less what the CHESTER itself takes from +V. The limit is set by the two 1 A Schottky diodes (PMEG6010ELR) that carry this power from the DC line: the input diode and the OR-ing diode to +V. The 5 V output alone is limited further by its fuse, to about 1.5 W at 70 °C. These figures are estimates, calculated at the maximum junction temperature of the diodes without margin; they are not guaranteed ratings and will be refined by measurement on the samples.

:::caution
Keep the voltage on **+VIN** at or below 28 V. The module has no surge rating and no surge protection of its own; on +VIN it has only the series diode against reverse polarity. The 28 V TVS diodes on the terminal lines sit on the CHESTER mainboard or carrier board (SMA6J28A on the CHESTER-M) and are not a surge rating for the module: they clamp above the 30 V operating and 32 V absolute maximum input ratings of its step-down converter.
:::

:::danger
With a DC supply on **+VIN**, the module holds the CHESTER supply rail (+V) at about 4.0–4.4 V and drives current into any battery that sits on +V without a series diode. Connect the CHESTER battery only through its series diode, as it is by default. On the CHESTER-M, keep the solder bridge **S5** (marked NO DIODE, on older boards NO FUSE) open and do not connect a battery pack to the **BATTERY** connector (JP6); on the CHESTER-C4, keep the solder bridge **S1** (marked NO DIODE) open. Otherwise a Li-SOCl₂ primary cell is charged in reverse, with a risk of overheating and fire (see [Power management](../power-management.md)).
:::

Without the DC supply, the sensors draw from the CHESTER battery. Switch the outputs on only for the measurement, and switch them off again afterwards.

## Compatible CHESTER configurations

The CHESTER-X17 module can be used with various CHESTER mainboard configurations. Below are examples of compatible setups:

<div class="container">
<div class="row">
<div class="col col--6">
<h3>CHESTER-M (CGLS)</h3>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![CHESTER-M CGLS mainboard with D-cell battery, supercapacitors, and A/B terminal blocks](images/chester-x17-cgls.webp)

</div>

</div>
<div class="col col--6">
<h3>CHESTER-C4</h3>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![CHESTER-C4 carrier board, a blue PCB with dual D-cell battery holder and terminal blocks](images/chester-x17-c4.webp)

</div>

</div>
</div>
</div>

:::caution
On the CHESTER-C5 carrier board, put the CHESTER-X17 only in slot B, never in slot A. Slot A of the CHESTER-C5 is not a free slot: its terminal lines A1–A8 are the board's own 1-Wire channels (DS2482S-800+, IO0–IO7), and its GP0 line enables the converter that supplies this 1-Wire interface. In slot A, the module would put +VIN, +12V, +5V and GND on these lines and destroy or short the 1-Wire interface, and the module's ADC_EN signal would switch the 1-Wire supply. For a CHESTER-C5, order the module as `CHESTER-X17:B` and keep its S1 closed: the CHESTER-C5 itself uses `0x49`.
:::

## CHESTER SDK usage

The CHESTER SDK driver for the CHESTER-X17 is in preparation: it is in review in [chester-sdk pull request #15](https://github.com/hardwario/chester-sdk/pull/15) and not yet part of a CHESTER SDK release. This section describes the driver as it stands there; details can still change before the release.

The module has the `ctr_x17_a` and `ctr_x17_b` shields, one for each slot: a module ordered as `CHESTER-X17:A` (see [Ordering codes](../ordering-codes.md#chester-x17)) is used with `ctr_x17_a`.

### Enabling the module

Add the shield of the slot to the `CMakeLists.txt` of the application, before `find_package(Zephyr ...)`:

```cmake
set(SHIELD ctr_x17_a)
```

The shield enables the module node (`ctr_x17_a` or `ctr_x17_b`) and its ADS1013 at `0x4a`, and turns on the driver (`CONFIG_CTR_X17`). The `x17` shell commands come with it whenever the application has a shell (`CONFIG_CTR_X17_SHELL`, on by default with `CONFIG_SHELL`). After start-up, both outputs are off and the divider is disconnected until the application switches them.

### Devicetree

The module node uses the binding `hardwario,ctr-x17`. The board devicetree sets the GPIOs of each slot; the other properties can be changed in the application overlay:

| Property | Default | Description |
| :--- | :--- | :--- |
| `adc-en-gpios`, `pwr-on-gpios`, `en-12v-gpios` | GP0, GP1, GP2 of the slot | ADC_EN, PWR_ON and EN_12V |
| `io-channels` | `<&ctr_x17_ads1013_4a 0>` | Channel 0 of the ADS1013 that measures VIN |
| `output-12v-delay` | `10` | Time (ms) between switching the 5 V output on and the 12 V output, when 12 V is requested while 5 V is off |
| `adc-settle-time` | `2` | Time (ms) between connecting the divider and the measurement |
| `vin-line-threshold` | `1000` | VIN (mV) from which a line counts as connected; below it the state is `CTR_X17_VIN_STATE_NO_LINE` |
| `vin-valid-min` | `5000` | VIN (mV) from which the reading is a valid line voltage; below it, down to `vin-line-threshold`, the state is `CTR_X17_VIN_STATE_UNRELIABLE` |
| `vin-valid-max` | `30000` | VIN (mV) above which the input counts as over-voltage |

With S1 cut on a single module, point the `io-channels` of its node at the ADS1013 at `0x49` in the application overlay, for example in slot A:

```dts
&ctr_x17_a { io-channels = <&ctr_x17_ads1013_49 0>; };
&ctr_x17_ads1013_49 { status = "okay"; };
&ctr_x17_ads1013_4a { status = "disabled"; };
```

With two CHESTER-X17 modules, enable both shields, cut S1 on the module in slot B and point only `ctr_x17_b` at `0x49`; slot A stays at `0x4a`. The build stops with an error when both slots point at the same ADS1013:

```dts
&ctr_x17_b { io-channels = <&ctr_x17_ads1013_49 0>; };
&ctr_x17_ads1013_49 { status = "okay"; };
```

### API

The driver API is in `chester/drivers/ctr_x17.h`. Get the device from the node label of the slot: `DEVICE_DT_GET(DT_NODELABEL(ctr_x17_a))`.

| Function | Description |
| :--- | :--- |
| `ctr_x17_set_output(dev, output, is_on)` | Switches `CTR_X17_OUTPUT_5V` or `CTR_X17_OUTPUT_12V` on or off. Switching 12 V on also switches 5 V on (12 V follows after `output-12v-delay`); switching 5 V off switches 12 V off first; switching 12 V off leaves 5 V as it is. |
| `ctr_x17_get_output(dev, output, &is_on)` | Reads back the requested state of an output. |
| `ctr_x17_get_vin_voltage(dev, &vin_voltage_mv, &state)` | Measures VIN, the input voltage behind the input diode D1, in millivolts and classifies it (`state` may be `NULL`): connects the divider, waits `adc-settle-time`, reads the ADS1013 and disconnects the divider. The first measurement also sets up the ADS1013; the outputs work without it. |

The functions return `0` on success and `-EINVAL` for an unknown output. `ctr_x17_get_vin_voltage` returns `0` whenever the measurement completed, whatever the state, and a negative error code when it failed (`-ENODEV` when the ADS1013 is not ready, another code when it does not answer, for example at the other address); the next call tries again.

VIN is the +VIN terminal voltage less the drop on D1 (about 0.3 to 0.7 V, depending on the load). The state compares it with the thresholds of the node:

| State | VIN (defaults) | Meaning |
| :--- | :--- | :--- |
| `CTR_X17_VIN_STATE_NO_LINE` | below 1.0 V | No line connected |
| `CTR_X17_VIN_STATE_UNRELIABLE` | 1.0 V to below 5.0 V | Not a line voltage: residual charge for a while after unplugging, a supply below the 6 V rating, or the divider switch not fully on |
| `CTR_X17_VIN_STATE_VALID` | 5.0 V to 30 V | Valid line voltage |
| `CTR_X17_VIN_STATE_OVERVOLTAGE` | above 30 V, or at full scale | Over-voltage: the module is outside its rating |
| `CTR_X17_VIN_STATE_UNKNOWN` | - | The measurement failed |

The ADC full scale on VIN is `CTR_X17_VIN_FULL_SCALE_MV` (about 38.9 V); a reading at full scale is clipped, so it is a lower bound. Each call classifies only its own measurement, without hysteresis: when polling, act on two equal states in a row.

```c
#include <chester/drivers/ctr_x17.h>

#include <zephyr/device.h>
#include <zephyr/devicetree.h>

#include <errno.h>
#include <stdbool.h>

static const struct device *dev = DEVICE_DT_GET(DT_NODELABEL(ctr_x17_a));

static int measure_with_12v_sensor(int *vin_voltage_mv, enum ctr_x17_vin_state *state)
{
	int ret;

	if (!device_is_ready(dev)) {
		return -ENODEV;
	}

	/* VIN behind the input diode and its line state */
	ret = ctr_x17_get_vin_voltage(dev, vin_voltage_mv, state);
	if (ret) {
		return ret;
	}

	/* 12 V on also switches the 5 V output on */
	ret = ctr_x17_set_output(dev, CTR_X17_OUTPUT_12V, true);
	if (ret) {
		return ret;
	}

	/* Read the sensor here */

	/* 5 V off switches the 12 V output off first */
	return ctr_x17_set_output(dev, CTR_X17_OUTPUT_5V, false);
}
```

### Shell commands

| Command | Description |
| :--- | :--- |
| `x17 output <5v\|12v> <on\|off> [a\|b]` | Switch an output |
| `x17 status [a\|b]` | Show the requested state of the outputs |
| `x17 measure [a\|b]` | Measure VIN (input voltage behind the input diode) |

The slot argument is optional: without it, a command uses the module in slot A, or the one in slot B when slot A has none. `x17 status` prints `output 5v: on|off` and `output 12v: on|off`, `x17 measure` prints `vin state: <state>`, then `vin voltage: <value> millivolts (behind the input diode)` for a valid or over-voltage reading (with `>=` at full scale), or `vin reading: <value> millivolts (not a line voltage)` otherwise.

### Sample

The `chester_x17` sample uses the module in slot A. In a loop, it measures VIN and logs its state, then switches 5 V on, 12 V on, 12 V off and 5 V off, five seconds apart, and logs each step; the shell commands are available while it runs.

## Schematic diagrams

The complete schematic, covering the main page, the power input and voltage measurement, and the 5 V and 12 V outputs, is available as a PDF:

- [Schematic of hardware v1-rc2 (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x17-v1.pdf)
- [Interactive CHESTER-X17 browser, hardware v1-rc2](pathname:///download/ibom/hwio-chester-x17-v1.html)

## Module drawing

<div style={{ maxWidth: '500px' }}>

![CHESTER-X17 v1 board layout drawing with edge signals: +V, EN_12V, PWR_ON, ADC_EN, SDA, SCL, VDD, GND on top (GP3, next to +V, not connected); +VIN, GND, +5V, +12V on the terminal block](images/pc-chester-x17.webp)

</div>
