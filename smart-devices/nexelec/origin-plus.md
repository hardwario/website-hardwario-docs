---
slug: origin-plus
title: "ORIGIN+"
description: Nexelec ORIGIN+ is a LoRaWAN smoke detector certified to EN 14604 that also measures temperature and humidity. It does not detect carbon monoxide.
---

# Nexelec ORIGIN+

<div className="device-photo" style={{"--dp-w": "300px"}}>

![Nexelec ORIGIN+](/img/smart-devices/nexelec-origin-plus.webp)

</div>

The **ORIGIN+** is a LoRaWAN smoke detector from [Nexelec](https://nexelec.eu/en/), certified to EN 14604. It also measures the temperature and the humidity of the room, and it reports the state of the detector and its batteries over LoRaWAN, so nobody has to inspect every unit in person.

:::caution

The ORIGIN+ does not detect carbon monoxide (CO), and heat alone does not trigger its alarm. As supplied, it sounds its alarm on the spot but does not send the fire alarm over the network: the manufacturer leaves this off, and you turn it on in the settings of the device. Test it before you rely on it.

:::

## Key specifications

| Parameter | Value |
|---|---|
| Detection | Smoke, optical sensor (EN 14604) |
| Measurement | Temperature and relative humidity |
| Connectivity | LoRaWAN Class A (EU868) |
| Battery | 2 sealed lithium batteries, up to 10 years (non-replaceable) |
| Alarm output | Siren, at least 85 dB at 3 m; LoRaWAN uplink when turned on in the settings |
| Interconnection | Up to 25 detectors and accessories |
| Certifications | CE, EN 14604, UKCA |
| Mounting | Wall or ceiling, with screws or approved 3M adhesive tape |
| Dimensions | 105 × 105 × 35 mm |
| Operating temperature | −10 °C to +50 °C |

## LoRaWAN data

The ORIGIN+ sends these messages:

- **Product status**: State of the smoke sensor and of the temperature and humidity sensor, battery level and voltage
- **Smoke alarm**: Start and end of a smoke alarm and tests of the detector, when sending the alarm is turned on
- **Temperature and humidity**: Current readings and daily minimum, maximum and average

## HARDWARIO integration

The ORIGIN+ integrates with HARDWARIO deployments via LoRaWAN:

1. **LoRaWAN Network Server**: Register the ORIGIN+ in [ChirpStack](/apps/chirpstack/index) or [The Things Stack](/apps/the-things-stack/index).
2. **HARDWARIO Cloud**: Forward decoded payloads to HARDWARIO Cloud for monitoring and reporting.
3. **Multi-building deployment**: Monitor ORIGIN+ devices across multiple floors or buildings from a single dashboard.

## Resources

- [Nexelec ORIGIN+ product page](https://nexelec.eu/en/produit/origin-2/)
- [Nexelec products in HARDWARIO Store](https://www.hardwario.store/nexelec)
- [ChirpStack integration](/apps/chirpstack/index)
- [The Things Stack integration](/apps/the-things-stack/index)
