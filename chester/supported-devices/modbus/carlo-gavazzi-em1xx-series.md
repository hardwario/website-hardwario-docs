---
slug: carlo-gavazzi-em1xx-series
title: Carlo Gavazzi EM1XX series
description: "Connect a Carlo Gavazzi EM1xx single-phase energy analyzer (EM111) to CHESTER over Modbus: direct wiring, RS-485 link, configuration and measured values."
---

import Image from '@theme/IdealImage';

[Website](https://www.gavazziautomation.com/en-global/product/EM111DINAV51XS1X)

<div className="device-photo" style={{"--dp-w": "186px"}}>

![Carlo Gavazzi - EM111](images/carlo-gavazzi-em111.webp)

</div>

## Description

The EM1xx series includes compact and user-friendly energy analyzers designed for **single-phase systems**. These devices are ideal for active energy metering and cost allocation in residential, commercial, and light industrial applications. With direct or indirect current measurement options and support for dual tariff management, the EM1xx series offers flexibility, precision, and easy integration.

:::info

This energy meter **does not require** any **external sensor** for current measurement. It features built-in measurement capability through direct connection.

:::

 ---

## Power installation

### Example of installation: Carlo Gavazzi Energy Analyzer EM111

| **Carlo Gavazzi Energy Analyzer EM111** | |
|----------------------------------------|-----------------------------------------------|
| Pin 1                                 | **L (IN)**                                         |
| Pin 2                                 | **L (OUT)**                                         |
| Pin N (left)                                | **N (IN)**                                         |
| Pin N (right)                                | **N (OUT)**                                         |

### Connection diagram (EM111)

![Wiring diagram of the EM111 single-phase connection with L1 and N through terminals 1, 2 and N](images/carlo-gavazzi-em111-power.png)

---

## Modbus communication

### Example of Modbus communication installation: Carlo Gavazzi Energy Analyzer EM111

| **Carlo Gavazzi Energy Analyzer EM111** | **CHESTER Modbus** |
|---------------------------|--------------------|
| Pin 8                     | Pin 6 (A−)      |
| Pin 6                     | Pin 7 (B+)        |
| Pin 7                    | Pin 1 (GND)        |

### Modbus communication (EM111)

![RS-485 bus diagram linking EM111 terminals A- 8, B+ 6, GND 7 to the Modbus master and PC](images/carlo-gavazzi-em111-modbus.png)

---

## Browsing and configuration buttons

* `◄` **Left button**
    1. Navigation through the menu
    2. Decreasing the value
    3. Hold for select / enter

* `►` **Right button**
    1. Navigation through the menu
    2. Increasing the value
---

## Modbus communication configuration for Energy Analyzer

1. Press and hold the `◄` **(Left)** button for 1.5 seconds.  
2. The screen will display `PASS`.  
3. Press the `◄` **(Left)** button again to start entering the password.  
4. Use the `►` **(Right)** and `◄` **(Left)** buttons to select digits.  
5. Confirm each digit by holding the `◄` **(Left)** button for 1.5 seconds to move to the next one.  
6. The default password is `0000`.  
7. After entering the password, the screen will display `N PASS` to prompt for a new password (if needed).  
8. Once in the menu, navigate using the `►` **(Right)** and `◄` **(Left)** buttons.  
9. To edit any value, press and hold the `◄` **(Left)** button for at least 1.5 seconds on the desired item.  
10. After adjusting the value, confirm it with another long press of the `◄` **(Left)** button.  
11. When finished with all settings, scroll through the menu until you find `END`, then hold the `◄` **(Left)** button to exit.  

:::info
If long presses don’t respond, try pressing the `◄` **(Left)** button closer to the center area of the screen.
:::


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
app config device-0 "em1xx,1"
config save
```

The commands are for the RS-485 variant of the [**CHESTER Serial**](../../catalog-applications/chester-serial.md) firmware. `device-0` is the first device slot; `em1xx,1` is the device type and the Modbus address of the meter. The serial settings must match the meter. `config save` stores the configuration and restarts the device.

<details>
<summary><b>Firmware with the parameter em-type</b></summary>

Firmware that knows the parameter `em-type` is set in this way, and its values have keys such as `E_ENERGY_METER.METER_1.POWER.MEASUREMENTS`:

```
app config modbus-baud "9600"
app config modbus-addr "1"
app config modbus-parity "none"
app config modbus-stop-bits "1"
app config em-type "g1"
config save
```

</details>

---

## Measured values

In each report of the CHESTER Serial firmware, the meter is one entry of the `devices` list, with `em1xx` as its `type_name`. Every sample taken since the last report is one entry of its `data` list, with these keys:

| Measured value | Key |
| :--- | :--- |
| Voltage | `voltage` |
| Current | `current` |
| Active power | `power` |
| Apparent power | `power_apparent` |
| Reactive power | `power_reactive` |
| Power factor | `power_factor` |
| Frequency | `frequency` |
| Energy in | `energy_in` |
| Energy out | `energy_out` |

---
