---
title: Napájecí systém
description: "Napájení zařízení FIBER: Power over Ethernet (IEEE 802.3af) a integrovaná záložní baterie Li-ion, díky které FIBER běží i při výpadcích napájení."
---

# Napájecí systém {#power-system}

* **Power over Ethernet** (IEEE 802.3af, 36 V až 57 V) přes modul PoE, který z něj vyrábí 12 V
* Integrovaná **záložní baterie Li-ion** (jeden článek 18650, 3350 mAh) s nabíječkou
* FIBER běží dál i při výpadcích napájení
* Vstupní napětí a napětí baterie se měří a ukazují na stránce displeje **Power**, v příkazu
  `fiber power` a na MQTT (`fiber/power`)
* Slot mini-PCIe bere napájení z větve baterie: karta v něm potřebuje vložený článek
