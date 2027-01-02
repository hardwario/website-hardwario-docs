---
slug: security
title: Zabezpečení
title_meta: "Zabezpečení (TOWER Playground)"
description: Jak TOWER chrání rádio, co se děje při párování, kdo se v počítači dostane k vašim hodnotám a o kterých omezeních je dobré vědět.
---

# Zabezpečení {#security}

Tato stránka říká srozumitelně, co síť TOWER chrání a kde jsou hranice. Úplný popis pro odborníky je [**bezpečnostní model**](https://github.com/hardwario/tower/blob/main/docs/security-model.md) v repozitáři.

## Rádio {#the-radio}

- **Každý uzel má vlastní klíč.** Zprávy jsou šifrované a ověřované algoritmem AES-128-CCM. Kdo poslouchá, nepřečte je, a změněnou nebo vymyšlenou zprávu brána odmítne.
- **Nahraná zpráva podruhé neplatí.** Každá zpráva má číslo, které jen roste, a brána i uzly odmítnou číslo, které už viděly.
- **Klíče se obnovují.** Brána a uzel se po 30 dnech provozu domluví na novém klíči, nebo hned, když zvolíte **Obnovit klíč**. Starý se na obou stranách smaže.

## Párování {#pairing}

| Způsob | Jak se klíč dostane do uzlu | Kdy ho použít |
|---|---|---|
| Po kabelu | Kabelem USB. Rádiem se o klíči nic neposílá. | Kdykoli je deska stejně u počítače a tam, kde může někdo poslouchat nebo rušit. |
| Bezdrátově | Uzel a brána se na něm domluví výměnou klíčů X25519. Kdo jen poslouchá, klíč nezjistí. | Na místě, kterému věříte. |

Bezdrátové párování neověří, který uzel se hlásí. Kdo je poblíž a vysílá právě ve chvíli, kdy brána čeká na uzel, mohl by se připojit místo něj. Brána proto čeká, jen když o to požádáte, a skončí s prvním uzlem, který se připojí. Zkontrolujte, že jsou v seznamu jen uzly, které znáte.

## Ve vašem počítači {#on-your-computer}

- Všechny hodnoty, historie i pravidla zůstávají ve vašem počítači. Aplikace se jednou denně ptá GitHubu na novou verzi, což lze vypnout.
- MQTT broker přijímá jen programy na stejném počítači, dokud ho neotevřete do sítě. V síti vždy vyžaduje přihlášení. Použijte i certifikát, aby byly zprávy šifrované.
- Programy na stejném počítači mohou broker používat bez přihlášení, pokud ho nenastavíte. Myslete na to u počítače, který sdílí víc lidí.
- Přístup pro AI asistenty je vypnutý, dokud ho nezapnete, a čtení a změny jsou dvě samostatné volby.

## O čem je dobré vědět {#limits-to-know}

- **Fyzický přístup:** kdo má desku v ruce, může z její paměti přečíst klíč a nahrát jiný firmware. Ztracený uzel odeberte ze seznamu: brána tím zapomene jeho klíč.
- **Rušení:** každé rádio jde zarušit. Kde na tom závisí něčí bezpečnost, nespoléhejte jen na TOWER.

## Nahlášení zranitelnosti {#report-a-vulnerability}

Napište nám podle pokynů na [**bezpečnostní stránce HARDWARIO**](https://www.hardwario.com/security/), nebo použijte soukromé hlášení v [**repozitáři**](https://github.com/hardwario/tower/security).
