---
slug: quick-start
title: Rychlý start
title_meta: "Rychlý start (TOWER Playground)"
description: Nejkratší cesta od modulů Radio Dongle a Core Module k prvním bezdrátovým hodnotám v aplikaci TOWER Playground na Windows, macOS nebo Linuxu.
---

# Rychlý start {#quick-start}

Tato stránka vás provede od modulů Radio Dongle a Core Module k prvním hodnotám, které přijdou rádiem. Stejné kroky ukazuje i stránka Přehled a sama pozná, kdy je který hotový.

## 1. Nainstalujte aplikaci {#1-install-the-app}

:::info

První vydání aplikace TOWER Playground připravujeme. Dokud nevyjde, je na stránce s vydáními jen program `tower` pro příkazovou řádku.

:::

Stáhněte soubor pro svůj systém z [**nejnovějšího vydání**](https://github.com/hardwario/tower/releases/latest), nainstalujte ho a aplikaci spusťte.

Podrobnosti: [**Instalace**](installation.md).

## 2. Udělejte z Radio Dongle bránu {#2-make-the-radio-dongle-the-gateway}

Zapojte Radio Dongle do portu USB a otevřete **Zařízení**. Když deska hlásí, že čeká na firmware, klikněte na **Nahrát bránu**. Trvá to nejvýš minutu. Jakmile brána běží, nabídka vlevo dole hlásí **Brána je online**.

:::note

TOWER používá v Evropě 868 MHz, ve Spojených státech a v Kanadě 915 MHz. Aplikace začíná s evropským pásmem. Pokud potřebujete to druhé, otevřete **Uzly**, pak **Brána** a zvolte **Změnit rádiové pásmo**, a to dřív, než spárujete první uzel.

:::

## 3. Vyberte, čím má Core Module být {#3-choose-what-the-core-module-should-be}

Osaďte na Core Module moduly, které chcete použít, připojte ho kabelem USB a na jeho kartě klikněte na **Vybrat firmware**. Každý firmware říká, které moduly potřebuje. Samotný Core Module poslouží jako **Tlačítko**, které zároveň měří teplotu.

<img className="app-screenshot" src="/img/tower-playground/cs/firmware.webp" alt="Výběr firmwaru pro Core Module: klimatický monitor, tlačítko, detektor pohybu, ovládání relé a světel, termostat" width="960" height="812" loading="lazy" />

Podrobnosti: [**Zařízení a firmware**](devices.md).

## 4. Spárujte ho {#4-pair-it}

Klikněte na **Spárovat**, dejte uzlu jméno a potvrďte. Uzel dostane po kabelu šifrovací klíč a hned se připojí k síti.

Podrobnosti: [**Uzly a párování**](nodes.md).

## 5. Čtěte hodnoty {#5-read-the-values}

Otevřete **Přehled**. Uzel tam má kartu s prvními hodnotami. Odpojte ho od kabelu, dejte mu baterie a umístěte ho, kam patří.

Uzel na baterie mezi hlášeními spí. Ozve se, když se hodnota dost změní, a nejpozději každých 15 minut. Když na něm stisknete tlačítko, ohlásí se hned.

Jak dál: [**Pravidla**](rules.md) nechají uzly spolupracovat a [**Propojení s dalšími programy**](connect.md) dostane jejich hodnoty do Home Assistant a jinam.
