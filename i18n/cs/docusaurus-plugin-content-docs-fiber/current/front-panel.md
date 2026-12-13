---
slug: front-panel
title: Přední panel
description: "Přední panel zařízení FIBER: pět stránek displeje, tři tlačítka, nabídka, bzučák a jak je vaše programy používají přes MQTT."
title_meta: "Přední panel (FIBER)"
---

# Přední panel {#front-panel}

Na přední straně zařízení FIBER je displej (128 × 64 pixelů, s bílým podsvícením), vedle něj tři
tlačítka (*nahoru*, *enter*, *dolů*) a bzučák. Se součástí `agent` ukazují stav zařízení FIBER na
první pohled a vaše programy je mohou používat přes MQTT: stisky přicházejí jako události a na
displej lze zobrazit zprávu.

## Stránky {#the-pages}

Tlačítka *nahoru* a *dolů* procházejí pěti stránkami dokola. Záhlaví ukazuje název stránky a vpravo
tečku za každou stránku.

1. **FIBER:** jeho název, adresa s velikostí sítě (`10.0.0.108/24`) a místní čas velkými číslicemi
   s časovým pásmem a dnem.
2. **Components** (součásti): každá zapnutá součást, s fajfkou, když se její poslední použití
   konfigurace povedlo, nebo s křížkem, když selhalo.
3. **Power** (napájení): PoE nebo baterie, vstupní napětí a ukazatel baterie s jejím napětím (3,0 V
   prázdná, 4,2 V plná), nebo *No battery*, když není vložený článek.
4. **Thermometers** (teploměry): port každé sondy, konec jejího ID a její teplota; jedinou sondu
   velkými číslicemi.
5. **Radio** (rádio): kanál rádia, kolik uzlů TOWER FIBER zná (nejvýš 16) a naposledy slyšený uzel
   s jeho silou signálu a časem.

Časové pásmo je to, které jste nastavili v aplikaci FIBER Setup; příkaz
`sudo timedatectl set-timezone Europe/Prague` ho změní a stránka se do sekundy přizpůsobí.

## Tlačítka {#the-buttons}

- **Nahoru** a **dolů** posunou o stránku. Při podržení pokračují.
- **Enter** otevře nabídku.
- **Každý stisk platí,** i když je podsvícení ztlumené: zároveň ho znovu rozsvítí. Podsvícení se
  ztlumí minutu po posledním stisku.
- **Každý stisk cvakne** bzučákem.

## Nabídka {#the-menu}

*Nahoru* a *dolů* posouvají výběr, *enter* vybírá, *Back* nabídku zavře.

- **Pair a node** (spárovat uzel): otevře okno párování na 60 s pro uzel TOWER
  ([Uzly TOWER](/fiber/tower-nodes/)).
- **About** (o zařízení): verze softwaru zařízení FIBER.
- **Restart:** po dotazu restartuje FIBER (první volba je *No*).

## Přes stránky {#over-the-pages}

Některé věci se na chvíli zobrazí přes stránky:

- **Použití konfigurace** (`fiber platform apply`): součást, pruh průběhu a krok, dokud neskončí.
- **Okno párování:** *Pairing* a zbývající sekundy. Zavře ho jakýkoli stisk.
- **Uzel, který se spároval:** *Paired*, jeho adresa a šestimístný kód velkými číslicemi pro
  porovnání s kódem na uzlu. Zůstane 60 s nebo do stisku.
- **Zpráva** od některého z vašich programů: dokud ji program nesmaže, nevyprší její čas nebo někdo
  nestiskne tlačítko. **Tento stisk zprávu odstraní,** zastaví alarm, který k ní bzučák zní, a nic
  jiného neudělá.

## Z vašich programů {#from-your-programs}

- **Tlačítka:** každý stisk je událost na `fiber/buttons/event`, s tlačítkem a gestem (`click`,
  `hold`, `repeat`):

  ```json
  {"buttons":["enter"],"gesture":"hold","ts":1794952515}
  ```

- **Zpráva na displeji:** požadavek `display.message` s `\n` mezi řádky (vejde se pět řádků po 21
  znacích) a s dobou, jak dlouho zůstane:

  ```sh
  fiber display message "Back in\n5 minutes" --seconds 300
  fiber display clear
  ```

- **Bzučák:** požadavek `buzzer.beep` se vzorem `beep`, `double`, `long` nebo `alarm`
  (`fiber buzzer beep double`).
- **Podsvícení:** `display.backlight`, 0 až 100 %.

Požadavky a topicy jsou na stránce [MQTT API](/fiber/mqtt/). Krátký stisk *enter* otevírá nabídku
a stisk *nahoru* nebo *dolů* přepíná stránky, takže pro vlastní tlačítko použijte dlouhý stisk
*enter*, jako to dělá ukázkový flow `button-beep.json`.
