---
slug: schneider-electric-iem3xxx-series
title: Schneider Electric iEM3xxx series
description: "Connect a Schneider Electric iEM3xxx MID energy meter (iEM3250) with a current transformer to CHESTER over Modbus: wiring, CT ratio and configuration."
---

import Image from '@theme/IdealImage';

[Website](https://www.se.com/cz/cs/product/A9MEM3255/iem3250-elektrom%C4%9Br-ct-modbus-2-digit%C3%A1ln%C3%AD-vstupy/)

<div className="device-photo" style={{"--dp-w": "305px"}}>

<Image img={require('./images/schneider-electric-iem3000-series.webp')} alt="Schneider Electric iEM3255 DIN-rail energy meter with LCD and OK, ESC, arrow buttons" />

</div>

## Description

The iEM3200 series consists of compact, DIN-rail mounted energy meters designed for accurate and certified measurement of electrical energy in **single-phase** and **three-phase systems**. These meters are MID-compliant, making them suitable for both fiscal metering and cost allocation applications in residential, commercial, and light industrial installations.

:::info

This energy meter **requires** the use of an **external sensor**, such as a current transformer (CT), to measure current. The sensor must be selected based on the expected load and system configuration.

:::

 ---

## Power installation

### Example of installation: Schneider Electric Energy Analyzer iEM3250

| **Schneider Electric Energy Analyzer iEM3250** | |
|----------------------------------------|-----------------------------------------------|
| Pin V1                                 | **L1**                                         |
| Pin V2                                 | **L2**                                         |
| Pin V3                                 | **L3**                                         |
| Pin Vn                                 | **N**                                         |

:::info

 In this case, it is also possible to connect the energy analyzer in single-phase mode, by wiring the neutral (N) to the Vn terminal and the phase (L) to terminal V1.

:::

---

## Sensor installation

### Example of installation: Carlo Gavazzi AC current transformer CTD-1X 100 5A XXX


| **Schneider Electric Energy Analyzer iEM3250** | **Carlo Gavazzi AC current transformer CTD-1X 100 5A XXX** |
|----------------------------------------|-----------------------------------------------|
| Pin S1                                 | **S1 (K)**                                         |
| Pin S2                                | **S2 (L)**                                         |

### Connection diagram (iEM3250)

![Connection Diagram (iEM3250)](images/connection-diagram-iem3250.png)

---

## Modbus communication

### Example of Modbus communication installation: Schneider Electric Energy Analyzer iEM3250

| **Schneider Electric Energy Analyzer iEM3250** | **CHESTER Modbus** |
|---------------------------|--------------------|
| Pin D0/-                     | Pin 6 (A−)      |
| Pin D1/+                    | Pin 7 (B+)        |
| Pin 0 V                    | Pin 1 (GND)        |

### Modbus communication (iEM3250)

![Modbus communication (iEM3250)](images/modbus-communication-iem3250.png)

---

## Browsing and configuration

* `▼` **Arrow button**
    1. Navigation through the menu
    2. Increasing/Decreasing the value

* `OK` **Select / Enter / Menu button**
  
* `ESC` **Escape button**

---

## Modbus communication and CT ratio configuration for Energy Analyzer

1. Press and hold the `OK` and `ESC` buttons until the password prompt appears.  
2. Enter the password using the `▼` (**Arrow button**) button. (Default password for new meters is `0010`.)  
3. After entering the correct password, the configuration menu will appear.  
4. Use the `▼` (**Arrow button**) button to navigate to the menu item: `Communication – Change?`.  
5. Press the `OK` button to enter communication settings.  
6. Configure the following parameters as needed:  
   • Address  
   • Baud Rate  
   • Parity  
   • Stop Bit   
7. Continue using the `▼` (**Arrow button**) button to scroll to the end of the menu.  
8. At the `Exit Config` option, press the `OK` button to confirm and save the settings.

### Default Modbus communication configuration

| Address | Baud rate | Parity | Stop bit |
|---------|-----------|--------|-----------|
| 1       | 9.6k      | None   | 1         |

---

## Modbus communication configuration for CHESTER

Use the following commands to configure communication parameters via CHESTER Terminal:


```
app config serial-mode modbus
app config serial-baudrate 9600
app config serial-parity none
app config serial-stop-bits 1
app config device-0 "iem3000,1"
config save
```

The commands are for the RS-485 variant of the [**CHESTER Serial**](../../catalog-applications/chester-serial.md) firmware. `device-0` is the first device slot; `iem3000,1` is the device type and the Modbus address of the meter. The serial settings must match the meter. `config save` stores the configuration and restarts the device.

<details>
<summary><b>Firmware with the parameter em-type</b></summary>

Firmware that knows the parameter `em-type` is set in this way, and its values have keys such as `E_ENERGY_METER.METER_4.POWER.MEASUREMENTS`:

```
app config modbus-baud "9600"
app config modbus-addr "1"
app config modbus-parity "none"
app config modbus-stop-bits "1"
app config em-type "g4"
config save
```

</details>

---

## Example of CT ratio selection

**Carlo Gavazzi AC Current Transformer CTD-1X 100 5A XXX**

| Model       | CT Ratio          |
|-------------|-------------------|
| CTD-1X 100 5A XXX | 20 *(100:5 → 20)* |

:::info

 The CT ratio is selected based on the maximum expected primary current. For example, if the system's maximum current is around 100 A, a 100:5 CT (20 CT) is chosen to step this down to 5 A for measurement devices.

:::

## Measured values

In each report of the CHESTER Serial firmware, the meter is one entry of the `devices` list, with `iem3000` as its `type_name`. Every sample taken since the last report is one entry of its `data` list, with these keys:

| Measured value | Key |
| :--- | :--- |
| Voltage L1 | `voltage_l1` |
| Voltage L2 | `voltage_l2` |
| Voltage L3 | `voltage_l3` |
| Current L1 | `current_l1` |
| Current L2 | `current_l2` |
| Current L3 | `current_l3` |
| Active power | `power` |
| Active power L1 | `power_l1` |
| Active power L2 | `power_l2` |
| Active power L3 | `power_l3` |
| Apparent power | `power_apparent` |
| Reactive power | `power_reactive` |
| Power factor | `power_factor` |
| Frequency | `frequency` |
| Energy in | `energy_in` |
| Energy out | `energy_out` |

---
