---
slug: origin-plus
title: "ORIGIN+"
description: Nexelec ORIGIN+ je hlásič kouře s LoRaWAN certifikovaný podle EN 14604, který měří i teplotu a vlhkost. Oxid uhelnatý nedetekuje.
---

# Nexelec ORIGIN+ {#nexelec-origin}

<div className="device-photo" style={{"--dp-w": "300px"}}>

![Nexelec ORIGIN+](/img/smart-devices/nexelec-origin-plus.webp)

</div>

**ORIGIN+** je hlásič kouře s LoRaWAN od společnosti [Nexelec](https://nexelec.eu/en/), certifikovaný podle EN 14604. Měří také teplotu a vlhkost v místnosti a přes LoRaWAN hlásí svůj stav i stav baterií, takže nikdo nemusí každý kus osobně obcházet.

:::caution

ORIGIN+ nedetekuje oxid uhelnatý (CO) a samotné teplo jeho alarm nespustí. Tak, jak ho dostanete, houká na místě, ale požární alarm do sítě neposílá: výrobce to nechává vypnuté a zapnete to v nastavení zařízení. Než se na to spolehnete, vyzkoušejte to.

:::

## Klíčové parametry {#key-specifications}

| Parametr | Hodnota |
|---|---|
| Detekce | Kouř, optický senzor (EN 14604) |
| Měření | Teplota a relativní vlhkost |
| Konektivita | LoRaWAN třídy A (EU868) |
| Baterie | 2 zapečetěné lithiové baterie, až 10 let (nevyměnitelné) |
| Výstup alarmu | Siréna, nejméně 85 dB ve vzdálenosti 3 m; uplink přes LoRaWAN, je-li zapnutý v nastavení |
| Propojení | Až 25 hlásičů a příslušenství |
| Certifikace | CE, EN 14604, UKCA |
| Montáž | Na stěnu nebo na strop, šrouby nebo schválenou lepicí páskou 3M |
| Rozměry | 105 × 105 × 35 mm |
| Provozní teplota | −10 °C až +50 °C |

## Data přes LoRaWAN {#lorawan-data}

Hlásič ORIGIN+ posílá tyto zprávy:

- **Stav zařízení**: stav senzoru kouře a senzoru teploty a vlhkosti, úroveň a napětí baterie
- **Kouřový alarm**: začátek a konec alarmu a zkoušky hlásiče, je-li posílání alarmu zapnuté
- **Teplota a vlhkost**: aktuální hodnoty a denní minimum, maximum a průměr

## Integrace s HARDWARIO {#hardwario-integration}

Hlásič ORIGIN+ se do řešení HARDWARIO začlení přes LoRaWAN:

1. **Síťový server LoRaWAN**: Zaregistrujte hlásič ORIGIN+ v [ChirpStack](/apps/chirpstack/index) nebo [The Things Stack](/apps/the-things-stack/index).
2. **HARDWARIO Cloud**: Dekódované payloady přeposílejte do HARDWARIO Cloud, kde je sledujete a vytváříte z nich reporty.
3. **Nasazení ve více budovách**: Hlásiče ORIGIN+ na více podlažích nebo v několika budovách sledujete z jednoho dashboardu.

## Zdroje {#resources}

- [Produktová stránka Nexelec ORIGIN+](https://nexelec.eu/en/produit/origin-2/)
- [Produkty Nexelec v e-shopu HARDWARIO Store](https://www.hardwario.store/cs/nexelec)
- [Integrace s ChirpStack](/apps/chirpstack/index)
- [Integrace s The Things Stack](/apps/the-things-stack/index)
