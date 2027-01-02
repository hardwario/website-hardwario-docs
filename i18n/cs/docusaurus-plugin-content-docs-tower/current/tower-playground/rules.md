---
slug: rules
title: Pravidla
title_meta: "Pravidla (TOWER Playground)"
description: Pravidla v aplikaci TOWER Playground nechají uzly spolupracovat bez programování. Tlačítko například sepne relé, vysoké CO₂ vás upozorní.
---

# Pravidla {#rules}

Pravidlo říká, co se má dít samo: **když** něco přijde, **jen pokud** něco platí, **pak** udělej tohle. Sestavíte ho ve formuláři, bez programování.

<img className="app-screenshot" src="/img/tower-playground/cs/rules.webp" alt="Stránka Pravidla se seznamem pravidel a záznamem toho, co udělala" width="1200" height="885" />

## Vytvoření pravidla {#make-a-rule}

1. Otevřete **Pravidla** a klikněte na **Nové pravidlo**, nebo začněte jedním z nápadů. Jsou připravené pro uzly, které máte.
2. V části **Když** vyberte uzel a to, co pravidlo spustí.
3. V části **Jen pokud** přidejte podmínky, pokud nějaké potřebujete. Musí platit všechny.
4. V části **Pak** přidejte jeden nebo více kroků. Provedou se popořadě.
5. Pravidlo uložte. **Spustit hned** v jeho nabídce kroky vyzkouší, ať podmínky platí, nebo ne.

## Části pravidla {#the-parts-of-a-rule}

| Část | Co lze vybrat |
|---|---|
| **Když** | Událost, například stisk, několik stisků po sobě nebo pohyb; hodnotu, která stoupne nad limit nebo klesne pod něj; jakoukoli změnu hodnoty; uzel, který se odmlčel; čas ve vybrané dny. |
| **Jen pokud** | Hodnotu kteréhokoli uzlu, nebo denní dobu. |
| **Pak** | Nastavit hodnotu uzlu (na něco, na opak, nebo o kolik), počkat, nebo vám poslat upozornění. |

**Přesněji** má další dvě možnosti: hodnota musí za limitem nějakou dobu zůstat a pravidlo se nesmí spouštět častěji, než určíte.

## Příklady {#examples}

| Co chcete | Když | Jen pokud | Pak |
|---|---|---|---|
| Světlo, když se někdo pohybuje | Pohyb v předsíni | 18:00 až 23:00 | Zapnout relé, počkat 5 minut, vypnout relé |
| Vypínač na zdi | Krátký stisk tlačítka | | Přepnout relé |
| Čerstvý vzduch ve třídě | CO₂ stoupne nad 1000 ppm | | Upozornit mě |
| Nižší teplota v noci | Každý den ve 22:00 | | Cílová teplota 18 °C |

Když se stejné pravidlo spustí znovu, zatímco čeká, začne od začátku. V prvním příkladu proto světlo svítí 5 minut po posledním pohybu.

## Co je dobré vědět {#good-to-know}

- Pravidla běží, dokud je TOWER Playground otevřený. **Otevřít po přihlášení** v části **Nastavení** ho spustí s počítačem.
- Uzel na baterie přijme změnu až s příštím hlášením, relé hned. Viz [**Proč změna chvíli trvá**](nodes.md#why-a-change-takes-a-while).
- **Co pravidla udělala** pod seznamem říká, co které pravidlo udělalo a proč se některé vynechalo.
- Na zprávu do telefonu, webovou službu nebo složitější logiku použijte [**Flows**](flows.md).
