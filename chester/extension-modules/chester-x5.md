---
slug: chester-x5
title: CHESTER-X5 (2-ch isol 50/10 V input)
description: "Two-channel isolated voltage-input extension module for CHESTER that measures ±50 V and ±10 V through AMC3330 isolated amplifiers."
keywords: [CHESTER-X5, isolated input, isolated voltage measurement, 50V, 10V, AMC3330, ADS122C04, 24-bit ADC, I2C, galvanic isolation, TVS, CHESTER]
---
import Image from '@theme/IdealImage';

# CHESTER-X5

The **CHESTER-X5** is a **2-channel isolated voltage-input** extension module for the CHESTER platform.

<div className="device-photo" style={{"--dp-w": "284px"}}>

<Image img={require('./images/chester-x5-top.webp')} alt="Top view of the CHESTER-X5 board showing the two AMC3330 isolated amplifiers and the ADS122C04 ADC"/>

</div>

## Module overview

CHESTER-X5 provides **two isolated voltage inputs**: channel 1 measures **−50 V to +50 V** and channel 2 measures **−10 V to +10 V**. Each channel uses an isolated amplifier (**AMC3330**) with an integrated isolated DC-DC converter, so the input is **galvanically isolated** from the CHESTER electronics and from the other channel. The isolation is functional and rated for at most **50 V**; on the standard CHESTER-M mainboard the TVS diodes on the terminal blocks connect the inputs to the ground (see [Input protection and isolation](#input-protection-and-isolation)). A precision 0.1 % resistor divider scales each input to the amplifier, and its differential output is digitized by a shared 24-bit **ADS122C04** I²C ADC, channel 1 on AIN0/AIN1 and channel 2 on AIN2/AIN3.

Each channel's isolated amplifier is powered through its own load switch (**TPS22917**), so firmware can enable the channels independently and keep them off when idle to save energy. The ADC signals new samples on its data-ready line, which is routed to the slot's GP0 pin.

## Key features

* **Two Isolated Inputs:** Two independent voltage channels, each galvanically isolated by an AMC3330 isolated amplifier (functional isolation up to 50 V).
* **Input Ranges:** Channel 1 measures −50 V to +50 V, channel 2 measures −10 V to +10 V.
* **Precision Acquisition:** AMC3330 isolated amplifiers with 0.1 % input dividers and a 24-bit ADS122C04 ADC.
* **I²C Interface:** The ADC is read over I²C; data-ready is signalled on GP0/A0.
* **Per-Channel Power Switching:** Each channel is powered through its own load switch (enabled via GP2 for channel 1, GP1 for channel 2) for low-power operation.

## Typical applications

* **Isolated Voltage Measurement:** Measuring voltages that must be galvanically separated from the logic.
* **Floating / High-Side Voltages:** Measuring signals that are not referenced to the system ground, up to 50 V from it.
* **Battery & Cell Monitoring:** Monitoring battery, cell, or module voltages.
* **Industrial Signal Measurement:** Industrial voltages up to 50 V where isolation is required for accuracy.
* **Ground-Loop-Free Measurement:** Avoiding ground loops between the measured circuit and the CHESTER node.

## Technical specifications

| Parameter | Value |
| :--- | :--- |
| **Module type** | 2-channel isolated voltage input |
| **Channels** | 2 (independent), galvanically isolated |
| **Input range** | Channel 1: −50 V to +50 V; channel 2: −10 V to +10 V |
| **Input resistance** | About 200 kΩ |
| **Isolation** | Functional; at most 50 V between the channels and between a channel and the CHESTER ground, including transients |
| **Isolated amplifier** | AMC3330DWE (integrated isolated DC-DC), one per channel |
| **ADC** | ADS122C04 (24-bit, 4-channel, I²C) |
| **Channel mapping** | Ch1 → AIN0/AIN1, Ch2 → AIN2/AIN3 |
| **Host interface** | I²C; data-ready (DRDY) on GP0/A0 |
| **I²C Address** | 0x40 (default); 0x41 via solder bridge S1 |
| **Channel power enable** | GP2/A2 (channel 1), GP1/A1 (channel 2) |
| **Logic supply (VDD)** | 3.0 V |
| **Board interface** | Castellated holes on two opposite edges, soldered to the CHESTER mainboard |
| **Hardware revision** | R2.1 |

## Key components

| Component | Part number | Description |
| :--- | :--- | :--- |
| **Isolated Amplifier (×2)** | AMC3330DWE | Isolated amplifier with integrated isolated DC-DC; one per channel |
| **ADC** | ADS122C04IPW | 24-bit 4-channel I²C ADC digitizing both channels |
| **Load Switch (×2)** | TPS22917DBV | Per-channel power switch for the isolated amplifiers |

## Pin configuration

The module uses a standardized header layout compatible with CHESTER extension slots.

:::note
The pin configuration shown is for the CHESTER-M CGLS mainboard.
:::

### CHESTER-X5 connector pinout

![CHESTER-X5 terminal block pinout: INP1 on pins 1 and 2, INM1 on pins 3 and 4, INM2 on pins 5 and 6, INP2 on pins 7 and 8](images/tb-chester-x5.webp)

| Pin | Terminal | Signal | Type | Description |
| :---: | :---: | :--- | :--- | :--- |
| 1 | A1 / B1 | INP1 | Isolated Input | Channel 1 positive input |
| 2 | A2 / B2 | INP1 | Isolated Input | Channel 1 positive input |
| 3 | A3 / B3 | INM1 | Isolated Input | Channel 1 negative input |
| 4 | A4 / B4 | INM1 | Isolated Input | Channel 1 negative input |
| 5 | A5 / B5 | INM2 | Isolated Input | Channel 2 negative input |
| 6 | A6 / B6 | INM2 | Isolated Input | Channel 2 negative input |
| 7 | A7 / B7 | INP2 | Isolated Input | Channel 2 positive input |
| 8 | A8 / B8 | INP2 | Isolated Input | Channel 2 positive input |

:::info
Each input is brought out to **two adjacent terminals** that are connected together on the module: INP1 on pins 1 and 2, INM1 on pins 3 and 4, INM2 on pins 5 and 6 and INP2 on pins 7 and 8. One terminal of each pair is enough. Channel 1 measures **−50 V to +50 V** and channel 2 **−10 V to +10 V**; the isolation from the CHESTER electronics and from the other channel is functional and rated for at most **50 V**.
:::

### Host interface (I²C)

CHESTER-X5 is read over the standard **I²C** bus through the on-board **ADS122C04** ADC, which digitizes both isolated channels (channel 1 on AIN0/AIN1, channel 2 on AIN2/AIN3). The slot's top row (positions as on the [CHESTER-M](../hardware-description/chester-m.md) page) is used as follows:

| Position | CHESTER-X pin | Direction | Function |
| :---: | :--- | :--- | :--- |
| 1 | +V | – | Not used |
| 2 | GP3 / A3 | – | Not used |
| 3 | GP2 / A2 | Output | Enables channel 1 power (load switch) |
| 4 | GP1 / A1 | Output | Enables channel 2 power (load switch) |
| 5 | GP0 / A0 | Input | ADS122C04 data-ready (DRDY) |
| 6 | SDA | I²C | ADS122C04 communication |
| 7 | SCL | I²C | ADS122C04 communication |
| 8 | VDD | Power | Supply of the ADC, the load switches and the isolated amplifiers |
| 9 | GND | Ground | System ground |

The ADC's I²C address is **0x40** by default; setting solder bridge **S1** changes it to **0x41**, so two CHESTER-X5 modules can be used on one CHESTER without a conflict.

## Input connection

Connect the voltage source for **channel 1** to **INP1** (pin 1 or 2) and **INM1** (pin 3 or 4), and for **channel 2** to **INP2** (pin 7 or 8) and **INM2** (pin 5 or 6). For example, use pins 2 (+) and 3 (−) for channel 1 and pins 7 (+) and 6 (−) for channel 2.

Because the inputs are galvanically isolated, the measured circuit does **not** need to share a ground with the CHESTER node, and the two channels are isolated from each other. This requires the CHESTER-M mainboard with the modified input protection; see [Input protection and isolation](#input-protection-and-isolation). Enable the channel's power from firmware (channel 1 via GP2, channel 2 via GP1) before taking a measurement.

:::warning
Do not exceed the input range: **−50 V to +50 V** on channel 1 and **−10 V to +10 V** on channel 2, also while the channel is switched off. Readings beyond the range are not guaranteed, and the module does not signal an overload: the diagnostic output of the AMC3330 is not connected to the slot.
:::

### Enclosure feed-through

Two options bring the input wiring into the enclosure:

- **Cable gland (default):** route the conductors through a cable gland in the enclosure wall and wire them to the terminal block.
- **Panel-mount connector (on request):** an external connector in the enclosure wall lets the user plug in the cable, with no loose wiring inside. Available on request.

## Input protection and isolation

The CHESTER-X5 module itself has no TVS diodes on its inputs. The protection is on the CHESTER mainboard.

**Standard CHESTER-M mainboard (R3.4).** Every terminal of an extension slot has a unidirectional TVS diode **SMA6J28A** to the ground (slot A: D26–D33, slot B: D34–D41). With these diodes, the CHESTER-X5 inputs are **not galvanically isolated**:

- each input terminal conducts to the CHESTER ground below about −0.7 V and above about +31 V;
- the voltage between the terminals of one channel is clamped at about ±32 V, so the ±50 V range of channel 1 cannot be used.

**CHESTER-M for CHESTER-X5.** To keep the inputs galvanically isolated and to use the full input range, the CHESTER-M mainboard with a CHESTER-X5 module must have modified input protection. Order the module together with a CHESTER-M and we make this modification for you; if you already have a mainboard, [contact us](https://www.hardwario.com/contact/) first. The TVS diodes of the slot must be removed, and one bidirectional TVS diode **SMF51CA** (SOD-123F) must be fitted per channel **between INP and INM**, not to the ground. The SMF51CA sits across the cathode pads of two adjacent removed diodes (the cathode is on the stripe side, closer to the terminal block); the anode pads are all ground and stay free.

| Slot | Channel | Terminals (+ / −) | SMF51CA on the cathode pads of |
| :---: | :--- | :--- | :--- |
| A | Channel 1 (±50 V) | A2 (INP1) / A3 (INM1) | D32 – D31 |
| A | Channel 2 (±10 V) | A7 (INP2) / A6 (INM2) | D27 – D28 |
| B | Channel 1 (±50 V) | B2 (INP1) / B3 (INM1) | D40 – D39 |
| B | Channel 2 (±10 V) | B7 (INP2) / B6 (INM2) | D36 – D35 |

<div style={{ maxWidth: '700px' }}>

![CHESTER-M bottom side seen from below, slot B on the left and slot A on the right: red crosses mark the removed TVS diodes D26–D41, green frames mark the SMF51CA positions across the cathode pads of D35–D36 and D39–D40 (slot B) and D27–D28 and D31–D32 (slot A)](images/chester-x5-tvs-modification.webp)

</div>

The terminal solder bridges of the slot (to GND, VDD or DQ, see [CHESTER-M](../hardware-description/chester-m.md)) must stay open. With the modified protection, the resistance between each input terminal and the CHESTER ground is above 100 MΩ; check it with a multimeter or an insulation tester at no more than 50 V.

With the SMF51CA:

- the SMF51CA (51 V stand-off) does not conduct within the input ranges and clamps differential overvoltage between + and − of a channel at about 82 V;
- there is no protection against common-mode overvoltage (a channel against the CHESTER ground); the installation must provide it.

:::warning Isolation rating
The AMC3330 amplifiers isolate the inputs, but the input traces of the slot on the CHESTER-M mainboard are only about **0.3 mm** apart. The isolation is **functional only**: rate it for at most **50 V** between the channels and between a channel and the CHESTER ground, including transients. It gives no protection against electric shock. Do not test the isolation with a high voltage.
:::

## Compatible CHESTER configurations

The CHESTER-X5 module can be used with various CHESTER mainboard configurations. Below are examples of compatible setups:

<div class="container">
<div class="row">
<div class="col col--6">
<h3>CHESTER-M (CGLS)</h3>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![CHESTER-M CGLS mainboard with D-cell battery, supercapacitors, and A/B terminal blocks](images/chester-x5-cgls.webp)

</div>

</div>
<div class="col col--6">
<h3>CHESTER-C4</h3>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![CHESTER-C4 carrier board, a blue PCB with dual D-cell battery holder and terminal blocks](images/chester-x5-c4.webp)

</div>

</div>
</div>
</div>

## Schematic diagrams

The complete schematic (the two AMC3330 isolated input channels, their TPS22917 load switches, and the ADS122C04 ADC) is available as a PDF:

- [Schematic (PDF)](pathname:///chester/extension-modules/schematics/hio-chester-x5-r2.1.pdf)
- [Interactive CHESTER-X5 browser](pathname:///download/ibom/hio-chester-x5-r2.1.html)

## Module drawing

<div style={{ maxWidth: '500px' }}>

![CHESTER-X5 R2.1 board layout drawing, top view, with slot signals on top (+V to GND) and the isolated input pins on the bottom (INP2, INP2, INM2, INM2, INM1, INM1, INP1, INP1 from the left)](images/pc-chester-x5.webp)

</div>
