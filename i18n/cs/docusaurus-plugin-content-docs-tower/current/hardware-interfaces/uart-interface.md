---
slug: uart-interface
title: Rozhraní UART
description: "Rozhraní UART na platformě TOWER: kanály UART0 až UART2, rychlost, datové, paritní a stop bity (např. 8N1) a logování na UART2 rychlostí 115200."
---
import Image from '@theme/IdealImage';

**UART** neboli **U**niversal **A**synchronous **R**eceiver-**T**ransmitter je asynchronní komunikační rozhraní, které se nejčastěji používá k sériovému přenosu dat mezi zařízeními. Data přenáší jen po dvou kanálech, **RX** (přijímač) a **TX** (vysílač), bez hodinového signálu.

:::tip

Pokud se chcete o UART dozvědět víc, přečtěte si [**článek o tomto rozhraní**](https://www.analog.com/en/analog-dialogue/articles/uart-a-hardware-communication-protocol.html).

:::

TOWER má 3 kanály UART: **UART0**, **UART1** a **UART2**. Kde je najdete, se dočtete v [**kapitole Pinout konektorů**](../hardware-modules/header-pinout.md).

## Nastavení UART {#uart-setup}

Kanál UART nemá hodinový signál, který by komunikaci synchronizoval, a proto musíte obě zařízení nastavit stejně, aby byla synchronizovaná a věděla, jak data vysílat a přijímat.

Rozhraní UART se nastavuje čtyřmi parametry:

- **Baud rate**: rychlost odesílání dat
- **Datové bity**: počet datových bitů v každém paketu (5–9 bitů)
- **Paritní bity**: můžete zvolit lichou, sudou nebo žádnou paritu
- **Stop bity**: určují konec jednoho paketu. Může jít o 1 nebo 2 bity

:::tip

Nastavení UART se často zapisuje zkráceně. Například 8 datových bitů, žádnou paritu a 1 stop bit zapíšete jako **8N1**.

:::

:::note

Na začátku každého paketu je vždy jeden **Start bit**.

:::

Pokud obě zařízení nastavíte stejně, dostanete čitelná data; jinak budou data nečitelná.

## Logování {#logging}

Mnoho zařízení posílá přes UART sériová data do terminálu počítače. Tak se odesílají logovací zprávy, které si pak uživatel nebo vývojář přečte.

Firmware posílá svou konzoli (výpisy a příkazový řádek) přes UART2, který Core Module propojuje se svým konektorem USB. TOWER Playground ji ukazuje na stránce [**Zprávy a konzole**](../tower-playground/messages-console.md).

Parametry rozhraní UART pro logování na platformě TOWER:

- **Baud rate**: **115200**
- **8 datových bitů**
- **Žádná parita**
- **1 stop bit**
