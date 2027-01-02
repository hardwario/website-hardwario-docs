---
slug: messages-console
title: Zprávy a konzole
title_meta: "Zprávy a konzole (TOWER Playground)"
description: Jak v aplikaci TOWER Playground sledovat a posílat zprávy MQTT a jak z konzole desky na USB zjistit, co právě dělá.
---

# Zprávy a konzole {#messages-and-console}

Co se děje uvnitř sítě, ukazují dvě stránky. **Zprávy** ukazují provoz MQTT, **Konzole** to, co hlásí jedna deska na kabelu USB.

## Zprávy {#messages}

Každá hodnota, událost a nastavení putuje jako zpráva MQTT, která má svůj **topic**. Stránka ukazuje zprávy, jak přicházejí.

<img className="app-screenshot" src="/img/tower-playground/cs/messages.webp" alt="Stránka Zprávy se zprávami MQTT od několika uzlů a filtrem" width="1200" height="721" />

- **Filtr** bere slova, jméno uzlu nebo filtr MQTT, například `nodes/+/state/#`.
- **Připnout** nechá topic s jeho poslední zprávou nahoře.
- **Nová zpráva** zprávu odešle. Hodnota poslaná do topicu se slovem `set`, například `tower/nodes/0x0000ab14/set/power-relay`, ji na uzlu změní.
- **Rádiový šum** přidá, co brána měří na svém kanálu. Zpočátku je skrytý, protože přichází dvakrát za sekundu.
- **Export** uloží zobrazené zprávy do souboru.

## Konzole {#console}

Konzole pracuje s deskou připojenou přes USB. Nahoře je záznam desky, dole její příkazová řádka. Použijte ji, když deska nedělá, co má, nebo když píšete vlastní firmware.

<img className="app-screenshot" src="/img/tower-playground/cs/console.webp" alt="Konzole tlačítka s jeho záznamem a odpovědí na příkaz" width="1200" height="1016" loading="lazy" />

- `help` vypíše příkazy. Klávesa <kbd>Tab</kbd> příkaz doplní a šipka nahoru vrátí předchozí.
- **Restartovat** desku restartuje a ukáže její záznam od prvního řádku.
- Brána pracuje dál, i když je její konzole otevřená.

Užitečné příkazy uzlu:

| Příkaz | Co řekne |
|---|---|
| `node status` | Adresu uzlu, jeho bránu a jestli brána odpovídá. |
| `system status` | Firmware a jeho verzi. |
| `system settings print` | Nastavení a jejich hodnoty. |

Uzel, ke kterému kabel nedosáhne, má stejnou příkazovou řádku na své stránce, na záložce [**Příkazy**](nodes.md#the-page-of-a-node).
