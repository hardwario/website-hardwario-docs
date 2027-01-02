---
slug: troubleshooting
title: Řešení problémů
title_meta: "Řešení problémů (TOWER Playground)"
description: Co dělat, když v aplikaci TOWER Playground není brána online, uzel TOWER se nespáruje nebo mlčí, nebo když chybí připojená deska.
---

# Řešení problémů {#troubleshooting}

## Brána {#the-gateway}

| Co vidíte | Co s tím |
|---|---|
| V nabídce není **Brána je online** | Zkontrolujte, že je Radio Dongle zapojený. Co potřebuje, říká zpráva nahoře na stránce. |
| Radio Dongle drží jiný program | Zavřete HARDWARIO Playground, `tower gateway`, `tower console` nebo sériový terminál. Aplikace to zkouší znovu sama. |
| MQTT broker se nepodařilo spustit | Jeho port používá jiný program, často Mosquitto. Zavřete ho, nebo v části **Nastavení** pod volbou **Další** změňte **Port**. |
| Radio Dongle má firmware z jiné verze | Na stránce [**Zařízení**](devices.md) na něj bránu nahrajte znovu. Uzly zůstanou spárované. |

## Párování {#pairing}

| Co vidíte | Co s tím |
|---|---|
| LED po 5 sekundách nezačne rychle blikat | Nová deska ještě nemá firmware: nahrajte ho na stránce [**Zařízení**](devices.md). Pokud je uzel už spárovaný a jeho brána odpovídá, nejdřív ho tam odeberte a pak znovu podržte tlačítko. |
| LED rychle bliká, pak přestane a nic není spárováno | Čas uplynul, brána je moc daleko, nebo desky používají různá rádiová pásma. Zkuste to znovu blíž k bráně, nebo párujte po kabelu. |
| Uzel se chce připojit, ale už v seznamu je | Odeberte ho ze seznamu a znovu na něm podržte tlačítko. |
| Uzel patří bráně, kterou už nemáte | Restartujte ho. Do 3 sekund od krátkého bliknutí LED stiskněte tlačítko a pusťte ho, až LED začne blikat. Nebo ho spárujte po kabelu. |

## Uzly {#nodes}

| Co vidíte | Co s tím |
|---|---|
| Uzel mlčí | Stiskněte na něm tlačítko: funkční uzel se hned ohlásí. Pokud ne, vyměňte baterie nebo ho přeneste blíž. Jak se vyvíjel jeho signál, ukazuje záložka **O uzlu** na jeho stránce. |
| Hodnota se nezmění hned | Uzel spí do příštího hlášení. Stiskněte na něm tlačítko. Viz [**Proč změna chvíli trvá**](nodes.md#why-a-change-takes-a-while). |
| Teplota je o něco vyšší | Teploměr modulu Core Module ohřívá sama deska, nejvíc na kabelu. Teplotu místnosti měřte teploměrem modulu Climate Module. |
| Signál je slabý | Umístěte Radio Dongle výš a dál od kovu a jiné elektroniky, například na prodlužovací kabel USB. |

## Desky na USB {#boards-on-usb}

| Co vidíte | Co s tím |
|---|---|
| Deska není na stránce **Zařízení** | Zkuste jiný kabel, mnohé jen nabíjejí. Na Linuxu zkontrolujte skupinu `dialout`. Na Windows zkontrolujte ovladač FTDI. Viz [**Instalace**](installation.md#install-and-start). |
| K zavaděči modulu Core Module r1 se nelze dostat | Windows potřebuje ovladač WinUSB a Linux pravidlo udev. Viz [**Instalace**](installation.md#install-and-start). |
| Firmware se nepodaří nahrát | Desku odpojte, znovu připojte a klikněte na **Zkusit znovu**. |

## Kde požádat o pomoc {#ask-for-help}

Pokud nic z toho nepomůže, popište problém v [**hlášení na GitHubu**](https://github.com/hardwario/tower/issues). Přidejte verzi aplikace z části **Nastavení**, svůj systém a u desky na USB i její záznam z [**Konzole**](messages-console.md#console).
