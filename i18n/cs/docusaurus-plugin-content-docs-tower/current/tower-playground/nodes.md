---
slug: nodes
title: Uzly a párování
title_meta: "Uzly a párování (TOWER Playground)"
description: Jak uzel TOWER spárovat po kabelu nebo bezdrátově, změnit jeho nastavení, poslat mu příkaz, obnovit klíč a jak ho odebrat.
---

# Uzly a párování {#nodes-and-pairing}

**Uzel** je Core Module se svými moduly a bateriemi. **Brána** je Radio Dongle v počítači. Při párování se domluví na šifrovacím klíči, který žádný jiný uzel nemá. Stránka **Uzly** vypisuje bránu a její uzly, nejvýš 16.

<img className="app-screenshot" src="/img/tower-playground/cs/nodes.webp" alt="Stránka Uzly s bránou a pěti uzly, jejich hodnotami a signálem" width="1200" height="918" />

## Párování po kabelu {#pair-over-the-cable}

Tak se páruje deska, která je připojená k počítači, třeba hned po nahrání firmwaru:

1. Otevřete **Zařízení** a na kartě modulu Core Module klikněte na **Spárovat**.
2. Dejte uzlu jméno a potvrďte.

Klíč dostane uzel po kabelu, takže se o něm rádiem nic neposílá. Zároveň dostane rádiové pásmo brány.

## Bezdrátové párování {#pair-over-the-air}

Uzel, který už má firmware, kabel k připojení nepotřebuje:

1. Otevřete **Uzly** a klikněte na **Spárovat uzel**. Brána dvě minuty přijímá nový uzel.
2. Držte tlačítko na modulu Core Module **5 sekund**, dokud jeho LED nezačne rychle blikat. Kdy ho pustíte, je jedno.
3. LED zůstane 2 sekundy svítit: uzel je spárovaný. Dejte mu jméno.

<img className="app-screenshot" src="/img/tower-playground/cs/pairing.webp" alt="Tři kroky bezdrátového párování: držet tlačítko, LED rychle bliká, LED zůstane svítit" width="1200" height="803" loading="lazy" />

:::caution

Bezdrátově párujte na místě, kterému věříte. Dokud brána čeká, přijme kterýkoli uzel, který se ozve. Viz [**Zabezpečení**](security.md).

:::

Uzel, který už v seznamu je, musíte před novým párováním odebrat. Na termostatu s modulem LCD Module zvolte **Spárovat** v nabídce na jeho displeji.

## Rádiové pásmo {#radio-band}

TOWER používá v Evropě 868 MHz, ve Spojených státech a v Kanadě 915 MHz. Pásmo změníte tak, že otevřete **Uzly**, pak **Brána** a zvolíte **Změnit rádiové pásmo**. Udělejte to dřív, než spárujete první uzel: uzly spárované v druhém pásmu brána přestane slyšet a každý z nich je potřeba znovu spárovat po kabelu.

## Stránka uzlu {#the-page-of-a-node}

Kliknutím na uzel otevřete jeho stránku.

<img className="app-screenshot" src="/img/tower-playground/cs/node.webp" alt="Stránka klimatického monitoru s jeho hodnotami a grafem teploty" width="1200" height="1049" loading="lazy" />

| Záložka | Co na ní je |
|---|---|
| **Přehled** | Aktuální hodnoty, ovládání, graf a co se na uzlu stalo. |
| **Nastavení** | Jak často uzel měří a hlásí, jak velká změna stojí za hlášení, jak se chová jeho tlačítko a jestli LED ukazuje, co se děje. Uzel si to drží v paměti. |
| **Příkazy** | Příkazová řádka uzlu, přes rádio. Příkaz `help` vypíše, co uzel umí. |
| **O uzlu** | Adresa, firmware, signál, nový klíč a odebrání uzlu. |

## Jak na tom uzel je {#how-a-node-is}

| Barva | Stav | Co znamená |
|---|---|---|
| Zelená | **Hlásí se** | Uzel se hlásí, jak má. |
| Žlutá | **Opožděný** | Vynechal dvě pravidelná hlášení. |
| Červená | **Mlčí** | Vynechal čtyři. Má vybité baterie, nebo je mimo dosah. |
| Šedá | **Zatím se neozval** | Od spuštění brány se neozval. Hodnoty jsou poslední známé. |

## Proč změna chvíli trvá {#why-a-change-takes-a-while}

Uzel na baterie spí a poslouchá jen chvíli po každém svém hlášení. Vaše změna proto čeká na příští hlášení, nejdéle 15 minut. Když na uzlu stisknete tlačítko, ohlásí se hned a změnu přijme.

Firmware **Ovládání relé a světel** poslouchá pořád a změnu přijme okamžitě. Proto potřebuje trvalé napájení.

## Program termostatu {#thermostat-program}

V režimu **Program** se termostat řídí týdenním programem, který má v paměti. Nastavíte ho na záložce **Příkazy**:

```text
thermostat program
thermostat point workdays 6:30 21
```

První příkaz program vypíše. Druhý nastaví v pracovní dny od 6:30 teplotu 21 °C. Teplota, kterou nastavíte ručně, platí do dalšího bodu programu.

## Nový klíč a odebrání uzlu {#renew-the-key-or-remove-a-node}

Na záložce **O uzlu**:

- **Obnovit klíč**: uzel a brána se bezdrátově domluví na novém klíči. Brána to dělá i sama, každých 30 dní.
- **Odebrat**: brána zapomene uzel i jeho klíč. Když ho chcete znovu použít, znovu ho spárujte.
