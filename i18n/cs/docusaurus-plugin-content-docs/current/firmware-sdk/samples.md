---
slug: samples
title: Ukázky
description: "Přehled ukázek v CHESTER SDK pro rozšiřující moduly, senzory, BLE, LTE, LoRaWAN a GNSS; každá je samostatný projekt, který sestavíte a nahrajete."
---
import Image from '@theme/IdealImage';

# Ukázky {#samples}

V podsložce `samples\` v SDK najdete mnoho ukázek práce s různými senzory a subsystémy. Každá ukázka je samostatný projekt, který můžete zkompilovat a nahrát do zařízení CHESTER.

| Ukázka            | Poznámka                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| accel             | Příklad s akcelerometrem                                                                                            |
| adc               | Analogově-digitální převodník                                                                                       |
| blinky            | Blikání LED                                                                                                         |
| chester_a1        | **CHESTER-A1**                                                                                                      |
| chester_button    | Události tlačítka, potvrzení LED                                                                                    |
| chester_c2        | **CHESTER-C2**                                                                                                      |
| chester_k         | **CHESTER-K1** 4kanálový diferenciální vstup                                                                        |
| chester_s1        | **CHESTER-S1** teplota, vlhkost, tlak, CO2, PIR senzor, tlačítko                                                    |
| chester_s3        | **CHESTER-S3** senzor pohybu se dvěma kanály                                                                        |
| chester_x0        | [**CHESTER-X0**](../extension-modules/chester-x0.md) (4kanálový vstup/výstup)                                       |
| chester_x0_adc    | [**CHESTER-X0**](../extension-modules/chester-x0.md) měření napětí na vstupech                                      |
| chester_x10       | [**CHESTER-X10**](../extension-modules/chester-x10.md) (nabíječka Li-Po), události napájení a napětí baterie        |
| chester_x12_loop  | [**CHESTER-X12**](../extension-modules/chester-x12.md) (RS-232) příklad TX/RX smyčky                                |
| chester_x13       | [**CHESTER-X13**](../extension-modules/chester-x13.md) (sběrnice CAN) odesílání a příjem                            |
| chester_x14       | [**CHESTER-X14**](../extension-modules/chester-x14.md) (Ethernet) s pevnou IP adresou                               |
| chester_x2        | [**CHESTER-X2**](../extension-modules/chester-x2.md) (sériová komunikace RS-485 a TTL UART)                         |
| chester_x2_loop   | [**CHESTER-X2**](../extension-modules/chester-x2.md) příklad TX/RX smyčky                                           |
| chester_x3        | [**CHESTER-X3**](../extension-modules/chester-x3.md) (přesný ADC, RTD, PT1000, tenzometr)                           |
| chester_x4        | [**CHESTER-X4**](../extension-modules/chester-x4.md) Snižující měnič DC/DC s ADC a 4 napájecími výstupy             |
| chester_x7        | [**CHESTER-X7**](../extension-modules/chester-x7.md) Jednokanálový diferenciální vstup                              |
| chester_x9        | [**CHESTER-X9**](../extension-modules/chester-x9.md) (4kanálový spínač low-side)                                    |
| chester_z         | **CHESTER-Z1** Záložní modul s dobíjecí baterií, DC/DC měničem a nabíječkou                                         |
| ctr_barometer_tag | Podpora Barometer Tag ze sady TOWER Kit                                                                             |
| ctr_batt          | Měření napětí baterie desky **CHESTER-M** v klidu nebo pod zátěží                                                   |
| ctr_ble           | BLE advertising                                                                                                     |
| ctr_ble_scan      | BLE skener                                                                                                          |
| ctr_ble_tag       | Čtení teploty, vlhkosti a pohybu z Bluetooth tagů                                                                   |
| ctr_buf           | Použití `ctr_buf` k zabalení čísel, řetězců a dat do binární struktury                                              |
| ctr_cloud         | Odeslání dat do HARDWARIO Cloud přes LTE a příjem zpráv přes downlink                                               |
| ctr_config        | Konfigurační volby v shellu uložené v zařízení                                                                      |
| ctr_edge          | Přerušení na pinech                                                                                                 |
| ctr_edge_gpio     | Detekce hran na GPIO pinu pomocí `ctr_edge`                                                                         |
| ctr_edge_x0       | Přerušení na pinech modulu [**CHESTER-X0**](../extension-modules/chester-x0.md)                                     |
| ctr_info          | Čtení informací o zařízení z bloku PIB (sériové číslo, varianta, …)                                                 |
| ctr_machine_probe | Čtení teploty, vlhkosti, osvětlenosti, magnetometru a akcelerometru ze sondy **Machine Probe**                      |
| ctr_meteo         | Čtení rychlosti a směru větru a srážek z meteostanice                                                               |
| ctr_pm3006s       | Čtení koncentrace prachu ze senzoru částic Cubic PM3006S                                                            |
| ctr_power         | Události externího napájení                                                                                         |
| ctr_soil_sensor   | Čtení vlhkosti a teploty ze senzoru **Soil Sensor**                                                                 |
| ctr_trace         | Záznam pádu firmwaru, s příkazy, které ho úmyslně vyvolají                                                          |
| ctr_weight_probe  | Čtení hmotnosti z váhové sondy                                                                                      |
| ds18b20           | Čtení teploty z několika teplotních senzorů 1-Wire DS18B20                                                          |
| ds2484            | Vyhledání zařízení na sběrnici 1-Wire přes převodník DS2484                                                         |
| expander          | Příklad s GPIO expanderem TCA9534A                                                                                  |
| gnss              | Příklad GNSS pro získání údajů o poloze                                                                             |
| gpio              | Zápis na GPIO piny                                                                                                  |
| hygro             | Čtení teploty a vlhkosti z vlhkoměru CHESTER-S2                                                                     |
| i2c_master        | Příklad komunikace I2C v režimu master                                                                              |
| i2c_scan          | Vyhledání zařízení na sběrnici I2C                                                                                  |
| lrw               | Příklad LoRaWAN                                                                                                     |
| lte               | Příklad LTE                                                                                                         |
| mb7066            | Čtení vzdálenosti z ultrazvukového senzoru MaxBotix MB7066                                                          |
| modbus            | Příklad čtení přes Modbus po RS-485                                                                                 |
| opt3001           | Příklad čtení osvětlenosti luxmetrem OPT3001                                                                        |
| people_counter    | Čtení počtu pohybů a průchodů z počítadla osob                                                                      |
| pt1000            | Čtení teploty RTD s modulem [**CHESTER-X3**](../extension-modules/chester-x3.md) a senzorem PT1000                  |
| rfmux             | Přepínání RFMUX mezi LTE/LoRaWAN a interní/externí anténou                                                          |
| sensor_pnp_npn    | Detekce změny vstupního pinu modulu [**CHESTER-X0**](../extension-modules/chester-x0.md) pomocí `ctr_edge`          |
| sleep             | Příklad s nízkou spotřebou pro test klidového odběru                                                                |
| sleep_chester_x2  | Příklad s nízkou spotřebou pro test klidového odběru s modulem [**CHESTER-X2**](../extension-modules/chester-x2.md) |
| ssd1306           | Text na OLED displeji s řadičem SSD1306                                                                             |
| therm             | Čtení teploty z teplotního senzoru na desce CHESTER-M                                                               |
| wdog              | Příklad watchdogu                                                                                                   |
| weight_scale      | Váha s modulem [**CHESTER-X3**](../extension-modules/chester-x3.md)                                                 |
