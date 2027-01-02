---
slug: carlo-gavazzi-em5xx-series
title: Carlo Gavazzi EM5XX series
description: "Connect a Carlo Gavazzi EM5xx energy analyzer (EM530) with a split-core CT to CHESTER over Modbus: wiring, CT ratio, configuration and measured values."
---

import Image from '@theme/IdealImage';


[Website](https://www.gavazziautomation.com/en-global/product/EM530DINAV53XS1PFB)

<div className="device-photo" style={{"--dp-w": "266px"}}>

<Image img={require('./images/carlo-gavazzi-em5xx.webp')} alt="Carlo Gavazzi EM530 DIN-rail energy analyzer with LCD showing energy and power readings" />

</div>



## Description

The EM5xx series offers a range of compact and versatile energy analyzers designed for monitoring electrical consumption and quality in **single-phase**, **two-phase**, and **three-phase systems**. These devices are ideal for use in residential, commercial, and industrial environments where accurate measurement, reliability, and ease of use are essential.

:::info

This energy meter **requires** the use of an **external sensor**, such as a current transformer (CT), to measure current. The sensor must be selected based on the expected load and system configuration.

:::

 ---

## Power installation

### Example of installation: Carlo Gavazzi Energy Analyzer EM530

| **Carlo Gavazzi Energy Analyzer EM530** | |
|----------------------------------------|-----------------------------------------------|
| Pin N                                 | **N**                                         |
| Pin 1                                 | **L1**                                         |
| Pin 2                                 | **L2**                                         |
| Pin 3                                 | **L3**                                         |

:::info

 In this case, it is also possible to connect the energy analyzer in single-phase mode, by wiring the neutral (N) to the N terminal and the phase (L) to terminal 1.

:::

### Connection diagram (EM530)

![Carlo Gavazzi - EM530 - Connection Diagram](images/cg-em530.png)

 ---
## Sensor installation

### Example of installation: Split core current transformer CTA6X200A5A


| **Carlo Gavazzi Energy Analyzer EM530** | **Split core current transformer CTA6X200A5A** |
|----------------------------------------|-----------------------------------------------|
| Pin 13                                 | **K**                                         |
| Pin 14                                 | **L**                                         |


### Connection diagram (CTA6X200A5A)

![Carlo Gavazzi - CTA6X200A5A - Connection Diagram ](images/cta6x200a5a.png)

---

## Modbus communication

### Example of Modbus communication installation: Carlo Gavazzi Energy Analyzer EM530

| **Carlo Gavazzi Energy Analyzer EM530** | **CHESTER Modbus** |
|---------------------------|--------------------|
| Pin 9                     | Pin 6 (A−)      |
| Pin 8                     | Pin 7 (B+)        |
| Pin 10                    | Pin 1 (GND)        |

### Modbus communication (EM530)

![Carlo Gavazzi - EM530 - Modbus communication](images/cg-em530-modbus.png)

---

## Browsing and configuration buttons

* `▲` **Up button**
    1. Navigation through the menu
    2. Increasing the value

* `▼` **Down button**
    1. Navigation through the menu
    2. Decreasing the value

* `⯀` **Select / Enter / Menu button**


---

## Modbus communication configuration for Energy Analyzer

1. Press the **Select** button to open the menu.  
2. Use the **Select** button to choose the **Setting** option.  
3. Use the **Up/Down** buttons to select the menu item: `r5485`.  
4. Enter the configuration values according to the table below.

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
app config device-0 "em5xx,1"
config save
```

The commands are for the RS-485 variant of the [**CHESTER Serial**](../../catalog-applications/chester-serial.md) firmware. `device-0` is the first device slot; `em5xx,1` is the device type and the Modbus address of the meter. The serial settings must match the meter. `config save` stores the configuration and restarts the device.

<details>
<summary><b>Firmware with the parameter em-type</b></summary>

Firmware that knows the parameter `em-type` is set in this way, and its values have keys such as `E_ENERGY_METER.METER_2.POWER.MEASUREMENTS`:

```
app config modbus-baud "9600"
app config modbus-addr "1"
app config modbus-parity "none"
app config modbus-stop-bits "1"
app config em-type "g2"
config save
```

</details>

---

## CT ratio configuration

1. Press the **Select** button to open the menu.  
2. Use the **Select** button to choose the **Reset** option.  
3. Use the **Up/Down** buttons to navigate to the menu item **MID res**.  
4. Press **Start**.  
5. Enter the CT ratio values.  
6. Confirm the settings by selecting **YES** using the **Up** button, then press the **Select** button.

:::warning
These models are **MID-certified meters** (Measuring Instruments Directive, the EU legal metrology standard).  
The CT ratio can be changed **only before** the device registers **1 kWh** of active energy.  
After exceeding 1 kWh, the CT ratio becomes **permanently locked** and **cannot be modified**, even with a factory reset or MID reset.  
:::

## Example of CT ratio selection

**Carlo Gavazzi Split Core Current Transformer CTA6X200A5A**

| Model       | CT Ratio          |
|-------------|-------------------|
| CTA6X200A5A | 40 *(200:5 → 40)* |

:::info

 The CT ratio is selected based on the maximum expected primary current. For example, if the system's maximum current is around 200 A, a 200:5 CT (40 CT) is chosen to step this down to 5 A for measurement devices.

:::

## Measured values

In each report of the CHESTER Serial firmware, the meter is one entry of the `devices` list, with `em5xx` as its `type_name`. Every sample taken since the last report is one entry of its `data` list, with these keys:

| Measured value | Key |
| :--- | :--- |
| Voltage L1 | `voltage_l1` |
| Voltage L2 | `voltage_l2` |
| Voltage L3 | `voltage_l3` |
| Current | `current` |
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
| Power factor L1 | `power_factor_l1` |
| Power factor L2 | `power_factor_l2` |
| Power factor L3 | `power_factor_l3` |
| Frequency | `frequency` |
| Energy in | `energy_in` |
| Energy out | `energy_out` |
---

