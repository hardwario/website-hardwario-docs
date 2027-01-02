---
slug: requirements
title: Požadavky
description: "Vybavení a systém pro vývoj s CHESTER SDK: deska CHESTER DevKit, SEGGER J-Link Compact Plus, Power Profiler Kit 2 a Ubuntu, macOS nebo Windows."
---
import Image from '@theme/IdealImage';

# Požadavky {#requirements}

Tento **článek** shrnuje, co potřebujete, pokud chcete začít vyvíjet s CHESTER SDK.

## Hardwarové vybavení {#hardware-setup}

* Vývojová deska CHESTER DevKit

  * Může dodat HARDWARIO

* USB programátor/debugger SEGGER J-Link Compact Plus + Cortex-M Adapter

  * Může dodat HARDWARIO

* Napájecí zdroj USB Power Profiler Kit 2 (PPK2)

  * Může dodat HARDWARIO

* Dva kabely Micro-USB pro J-Link a PPK2

  * Může dodat HARDWARIO

* Jeden z těchto operačních systémů:

  :::caution

  Všechny operační systémy jsou podporované a fungují stejně, na platformě Windows je ale sestavení extrémně pomalé. Pro seriózní vývoj proto doporučujeme počítač s Ubuntu nebo macOS. Lepších výsledků dosáhnete i ve virtualizovaném prostředí (např. [VirtualBox](https://www.virtualbox.org/)).

  :::

  * Ubuntu 24.04 LTS nebo novější (64bitový procesor Intel nebo AMD)
  * macOS na počítači Mac s čipem Apple
  * Windows 11 (64bitový procesor Intel nebo AMD)

* Python 3.12 nebo novější

  :::info

  Základem **CHESTER SDK** v4 jsou **nRF Connect SDK** 3.4 a **Zephyr** 4.4 a tato omezení vycházejí z nich. Ubuntu 22.04 má Python 3.10, sestavení se v něm proto zastaví, a počítače Mac s procesorem Intel už podporované nejsou.

  :::
