---
slug: carlo-gavazzi-em5xx-series
title: Carlo Gavazzi řady EM5XX
description: "Připojení analyzátoru energie Carlo Gavazzi EM5xx (EM530) s rozevíracím proudovým transformátorem k zařízení CHESTER přes Modbus a nastavení převodu CT."
---

import Image from '@theme/IdealImage';


[Webové stránky](https://www.gavazziautomation.com/en-global/product/EM530DINAV53XS1PFB)

<div className="device-photo" style={{"--dp-w": "266px"}}>

<Image img={require('../../../../../../chester/supported-devices/modbus/images/carlo-gavazzi-em5xx.webp')} alt="Analyzátor energie Carlo Gavazzi EM530 na DIN lištu s LCD zobrazujícím hodnoty energie a výkonu" />

</div>



## Popis {#description}

Řada EM5xx zahrnuje kompaktní a univerzální analyzátory energie, které sledují spotřebu a kvalitu elektrické energie v **jednofázových**, **dvoufázových** i **třífázových soustavách**. Hodí se do domácností, komerčních objektů i průmyslu, všude tam, kde záleží na přesném měření, spolehlivosti a snadné obsluze.

:::info

Tento elektroměr **vyžaduje** k měření proudu **externí senzor**, například proudový transformátor (CT). Senzor vyberte podle očekávané zátěže a konfigurace soustavy.

:::

 ---

## Silové zapojení {#power-installation}

### Příklad zapojení: analyzátor energie Carlo Gavazzi EM530 {#example-of-installation-carlo-gavazzi-energy-analyzer-em530}

| **Analyzátor energie Carlo Gavazzi EM530** | |
|----------------------------------------|-----------------------------------------------|
| Pin N                                 | **N**                                         |
| Pin 1                                 | **L1**                                         |
| Pin 2                                 | **L2**                                         |
| Pin 3                                 | **L3**                                         |

:::info

 Analyzátor lze zapojit i jednofázově: nulový vodič (N) připojte na svorku N a fázi (L) na svorku 1.

:::

### Schéma zapojení (EM530) {#connection-diagram-em530}

![Schéma zapojení analyzátoru Carlo Gavazzi EM530](../../../../../../chester/supported-devices/modbus/images/cg-em530.png)

 ---
## Zapojení senzoru {#sensor-installation}

### Příklad zapojení: rozevírací proudový transformátor CTA6X200A5A {#example-of-installation-split-core-current-transformer-cta6x200a5a}


| **Analyzátor energie Carlo Gavazzi EM530** | **Rozevírací proudový transformátor CTA6X200A5A** |
|----------------------------------------|-----------------------------------------------|
| Pin 13                                 | **K**                                         |
| Pin 14                                 | **L**                                         |


### Schéma zapojení (CTA6X200A5A) {#connection-diagram-cta6x200a5a}

![Schéma zapojení proudového transformátoru Carlo Gavazzi CTA6X200A5A](../../../../../../chester/supported-devices/modbus/images/cta6x200a5a.png)

---

## Komunikace Modbus {#modbus-communication}

### Příklad zapojení komunikace Modbus: analyzátor energie Carlo Gavazzi EM530 {#example-of-modbus-communication-installation-carlo-gavazzi-energy-analyzer-em530}

| **Analyzátor energie Carlo Gavazzi EM530** | **CHESTER Modbus** |
|---------------------------|--------------------|
| Pin 9                     | Pin 6 (A−)      |
| Pin 8                     | Pin 7 (B+)        |
| Pin 10                    | Pin 1 (GND)        |

### Komunikace Modbus (EM530) {#modbus-communication-em530}

![Zapojení komunikace Modbus analyzátoru Carlo Gavazzi EM530](../../../../../../chester/supported-devices/modbus/images/cg-em530-modbus.png)

---

## Ovládací tlačítka {#browsing-and-configuration-buttons}

* `▲` **Tlačítko nahoru**
    1. Pohyb v menu
    2. Zvýšení hodnoty

* `▼` **Tlačítko dolů**
    1. Pohyb v menu
    2. Snížení hodnoty

* `⯀` **Tlačítko Select / Enter / Menu**


---

## Konfigurace komunikace Modbus v analyzátoru energie {#modbus-communication-configuration-for-energy-analyzer}

1. Tlačítkem **Select** otevřete menu.  
2. Tlačítkem **Select** vyberte položku **Setting**.  
3. Tlačítky **nahoru/dolů** vyberte položku `r5485`.  
4. Zadejte konfigurační hodnoty podle tabulky níže.

### Výchozí konfigurace komunikace Modbus {#default-modbus-communication-configuration}

| Adresa  | Přenosová rychlost | Parita | Stop bit |
|---------|-----------|--------|-----------|
| 1       | 9.6k      | Žádná  | 1         |

---

## Konfigurace komunikace Modbus v zařízení CHESTER {#modbus-communication-configuration-for-chester}

Parametry komunikace nastavíte v terminálu CHESTER těmito příkazy:


```
app config serial-mode modbus
app config serial-baudrate 9600
app config serial-parity none
app config serial-stop-bits 1
app config device-0 "em5xx,1"
config save
```

Příkazy platí pro variantu RS-485 firmwaru [**CHESTER Serial**](../../catalog-applications/chester-serial.md). `device-0` je první slot pro zařízení; `em5xx,1` je typ zařízení a adresa Modbus elektroměru. Nastavení sériové linky musí odpovídat elektroměru. Příkaz `config save` konfiguraci uloží a zařízení restartuje.

<details>
<summary><b>Firmware s parametrem em-type</b></summary>

Firmware, který zná parametr `em-type`, se nastavuje takto a jeho hodnoty mají klíče jako `E_ENERGY_METER.METER_2.POWER.MEASUREMENTS`:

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

## Konfigurace převodu CT {#ct-ratio-configuration}

1. Tlačítkem **Select** otevřete menu.  
2. Tlačítkem **Select** vyberte položku **Reset**.  
3. Tlačítky **nahoru/dolů** přejděte na položku menu **MID res**.  
4. Stiskněte **Start**.  
5. Zadejte hodnoty převodu CT.  
6. Tlačítkem **nahoru** zvolte **YES** a nastavení potvrďte tlačítkem **Select**.

:::warning
Tyto modely jsou **elektroměry certifikované podle MID** (Measuring Instruments Directive, směrnice EU o měřidlech).  
Převod CT lze změnit **jen do doby**, než zařízení naměří **1 kWh** činné energie.  
Po překročení 1 kWh se převod CT **trvale uzamkne** a **nelze ho změnit** ani obnovením továrního nastavení nebo resetem MID.  
:::

## Příklad volby převodu CT {#example-of-ct-ratio-selection}

**Rozevírací proudový transformátor Carlo Gavazzi CTA6X200A5A**

| Model       | Převod CT         |
|-------------|-------------------|
| CTA6X200A5A | 40 *(200:5 → 40)* |

:::info

 Převod CT volte podle nejvyššího očekávaného primárního proudu. Je-li například maximální proud soustavy kolem 200 A, použijte CT 200:5 (převod 40), který proud pro měřicí přístroje sníží na 5 A.

:::

## Měřené hodnoty {#measured-values}

V každém hlášení firmwaru CHESTER Serial je elektroměr jednou položkou seznamu `devices` s hodnotou `type_name` `em5xx`. Každý vzorek odebraný od posledního hlášení je jednou položkou jeho seznamu `data` s těmito klíči:

| Měřená hodnota | Klíč |
| :--- | :--- |
| Napětí L1 | `voltage_l1` |
| Napětí L2 | `voltage_l2` |
| Napětí L3 | `voltage_l3` |
| Proud | `current` |
| Proud L1 | `current_l1` |
| Proud L2 | `current_l2` |
| Proud L3 | `current_l3` |
| Činný výkon | `power` |
| Činný výkon L1 | `power_l1` |
| Činný výkon L2 | `power_l2` |
| Činný výkon L3 | `power_l3` |
| Zdánlivý výkon | `power_apparent` |
| Jalový výkon | `power_reactive` |
| Účiník | `power_factor` |
| Účiník L1 | `power_factor_l1` |
| Účiník L2 | `power_factor_l2` |
| Účiník L3 | `power_factor_l3` |
| Frekvence | `frequency` |
| Odebraná energie | `energy_in` |
| Dodaná energie | `energy_out` |
---
