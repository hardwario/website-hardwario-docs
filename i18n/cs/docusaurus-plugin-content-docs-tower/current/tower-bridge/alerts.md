---
slug: alerts
title: Upozornění
title_meta: "Upozornění (TOWER Bridge)"
description: V aplikaci TOWER Bridge nastavíte pro každou veličinu dolní a horní limit a dostanete oznámení, když hodnota opustí rozsah.
---

# Upozornění {#alerts}

Upozornění vám řekne, že hodnota opustila nastavený rozsah, například že teplota v místnosti vystoupila nad 24 °C. Limity se nastavují na stránce **Upozornění**.

## Nastavení limitů {#set-the-limits}

<img className="app-screenshot" src="/img/tower-bridge/cs/alerts.webp" alt="Seznam Limity na stránce Upozornění se zapnutými limity pro teplotu, vlhkost a CO₂ a vypnutými pro osvětlení a tlak" width="640" height="704" />

Každá měřená veličina má v seznamu **Limity** svůj řádek. Řádek zapněte a vyplňte:

- **Pod**: dolní limit. Když žádný není, nechte pole prázdné.
- **Nad**: horní limit. Když žádný není, nechte pole prázdné.
- **Hystereze**: o kolik se hodnota musí vrátit dovnitř limitu, než upozornění skončí.
- **Opakovat po**: nejkratší doba mezi dvěma oznámeními pro stejný limit.
- **Oznámit návrat do normy**: oznámí i to, že je hodnota opět v rozsahu.

Limity platí na obou kanálech I²C. Když se veličina měří na obou, oznámení uvádí modul.

## Hystereze a opakování {#hysteresis-and-repeat}

Bez hystereze by hodnota kolísající kolem limitu upozornění znovu a znovu spouštěla a ukončovala. S limitem **Nad** 24 °C a hodnotou **Hystereze** 0,5 °C začne upozornění, když teplota vystoupí nad 24 °C. Pokles na 23,8 °C ho neukončí. Upozornění skončí, až když teplota klesne pod 23,5 °C.

**Opakovat po** funguje podobně pro oznámení. Když hodnota opustí rozsah znovu dřív, než tato doba uplyne, oznámení přijde po jejím uplynutí, pokud je hodnota stále mimo rozsah.

## Když Bridge Module přestane měřit {#when-the-bridge-module-stops-measuring}

V části **Oznámení** volba **Odpojení zařízení** oznámí, když minutu nepřijde žádné měření, například když se uvolní kabel USB.

## Ověření, že oznámení dorazí {#check-that-notifications-arrive}

Tlačítko **Odeslat** u položky **Zkušební oznámení** hned pošle oznámení.

Na macOS si TOWER Bridge při prvním spuštění vyžádá povolení k oznámením. Když jsou oznámení vypnutá, tlačítko **Odeslat** na to upozorní a **Otevřít nastavení** otevře místo v **Nastavení systému → Oznámení**, kde je zapnete.

## Kde upozornění uvidíte {#where-you-see-an-alert}

- jako oznámení operačního systému;
- jako červený okraj panelu veličiny na [**nástěnce**](dashboard.md), s podbarvenou oblastí za limitem v grafu;
- jako počet aktivních upozornění v postranním panelu;
- v seznamu **Poslední upozornění** dole na stránce **Upozornění**;
- jako červeně blikající LED na modulu LCD Module (viz [**Ovládání modulů**](module-controls.md)).

Upozornění fungují jen tehdy, když aplikace běží. Zavřením okna aplikace neskončí, běží dál v řádku nabídek nebo v oznamovací oblasti, takže upozornění chodí dál.
