---
slug: secure-boot
title: Firmware se secure bootem
description: "Jak zjistit, zda jednotka CHESTER používá firmware se secure bootem, které sestavení pro ni stáhnout a čeho se při aktualizaci vyvarovat."
---
import Image from '@theme/IdealImage';

# Firmware se secure bootem {#secure-boot-firmware}

Některé jednotky **CHESTER** opouštějí výrobu s firmwarem se **secure bootem**. Taková jednotka spustí jen firmware podepsaný společností **HARDWARIO**, odmítne aktualizaci na starší verzi a má uzamčený programovací port, takže firmware z ní nikdo programátorem nepřečte ani ho nevymění. Jinak aplikace funguje stejně jako standardní sestavení.

## Jaký firmware jednotka používá? {#which-firmware-does-my-unit-run}

Podívejte se na **balíček firmwaru** (firmware bundle) jednotky. Pokud končí na `.sb`, jednotka používá firmware se secure bootem.

V [**HARDWARIO Cloud**](/cloud/devices/#device-detail) otevřete zařízení a na kartě **Details** najděte pole **App FW bundle**:

<div style={{ maxWidth: '444px' }}>
<Image img={require('../../../../../chester/catalog-applications/images/cloud-fw-bundle-sb.webp')} alt="Detail zařízení v HARDWARIO Cloud: pole App FW bundle obsahuje com.hardwario.chester.app.control.sb, koncovka .sb je zvýrazněná" />
</div>

Stejnou hodnotu vypíše příkaz `info show` v shellu zařízení na řádku `firmware bundle`.

Potom stáhněte odpovídající sestavení z tabulky [**Firmware aplikací**](index.md#application-firmware):

| Balíček firmwaru | Které sestavení stáhnout |
| :--- | :--- |
| Končí na `.sb` (například `com.hardwario.chester.app.control.sb`) | **Secure boot** |
| Nekončí na `.sb` (například `com.hardwario.chester.app.control`) | **Standardní** |

## Práce s jednotkami se secure bootem {#working-with-secure-boot-units}

**Co dělat:**

- Firmware aktualizujte jako obvykle, vzdáleně z [**HARDWARIO Cloud**](/cloud/firmware/) nebo přes Bluetooth v aplikaci [**HARDWARIO Manager**](../platform-connectivity/hardwario-manager.md#firmware-update).
- Pro tyto jednotky vždy berte sloupec **Secure boot** v tabulce firmwaru.
- Používejte nejnovější verzi z tabulky.

**Co nedělat:**

- Nenahrávejte **standardní** sestavení ani vlastní firmware. Jednotka ho odmítne a ponechá si stávající firmware.
- Neinstalujte starší verzi, než jakou jednotka právě používá. Bude odmítnuta stejně.
- Nepřipojujte programátor J-Link a nezkoušejte jednotku odemknout. Port zůstane uzamčený a odemčení smaže celou jednotku včetně sériového čísla, claim tokenu a passkey pro Bluetooth.

:::tip

Pokud aktualizace doběhne, ale jednotka dál hlásí starou verzi, firmware byl odmítnut. Zkontrolujte, že jste nahráli sestavení **Secure boot** ve verzi novější, než jakou jednotka používá.

:::

## Potřebujete pomoc? {#need-help}

Obraťte se na [**podporu HARDWARIO**](https://www.hardwario.com/cs/support/).

Pokud vyvíjíte vlastní firmware s **CHESTER SDK** a chcete ho zabezpečit stejným způsobem, přečtěte si článek [**Zabezpečení firmwaru**](../firmware-sdk/firmware-hardening.md).
