---
slug: settings
title: Nastavení
title_meta: "Nastavení (TOWER Playground)"
description: "Nastavení aplikace TOWER Playground: jazyk, brána, přístup k MQTT brokeru, upozornění, historie a klávesové zkratky."
---

# Nastavení {#settings}

Většina změn platí hned. Změny brány a brokeru čekají na **Uložit**: brána se pak spustí znovu, což trvá několik sekund.

| Nastavení | Co dělá |
|---|---|
| **Vzhled**, **Jazyk** | Světlý nebo tmavý; čeština, slovenština, angličtina, němčina nebo polština. Zpočátku se obojí řídí systémem. |
| **Otevřít po přihlášení** | Spustí aplikaci spolu s počítačem. Brána, pravidla, flow a historie pracují, jen dokud je aplikace otevřená. |
| **Kde běží** | Bránou je Radio Dongle v tomto počítači, nebo běží jinde (`tower gateway`) a aplikace se k ní připojí. |
| **Kdo se může připojit k brokeru** | Jen programy na tomto počítači, nebo celá síť s přihlášením. Viz [**Propojení s dalšími programy**](connect.md#from-another-computer). |
| **Port**, **Topicy začínají na** | Pod volbou **Další**: port MQTT brokeru, zpočátku `1883`, a první část každého topicu, zpočátku `tower`. |
| **Upozornění** | Co vám aplikace ohlásí: uzel, který se odmlčel, bránu, která se zastavila, uzel, který se připojil. Upozornění z vašich pravidel přijdou vždy. |
| **Uchovávat historii** | Jak dlouho zůstávají hodnoty a události v počítači, zpočátku 90 dní. |
| **Uchovávat zpráv** | Kolik zpráv MQTT si pamatuje stránka Zprávy. |
| **Flows**, **AI asistenti** | Ukazuje, co ještě běží s aplikací, a zapíná to nebo vypíná. |
| **Hledat novější verzi** | Jednou denně se zeptá GitHubu na nové vydání. Nic se neinstaluje samo. |

## Klávesové zkratky {#keyboard-shortcuts}

| Klávesy | Co dělají |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>1</kbd> až <kbd>9</kbd> (na macOS <kbd>⌘</kbd>) | Otevřou stránky v pořadí nabídky |
| <kbd>Ctrl</kbd> + <kbd>,</kbd> (na macOS <kbd>⌘</kbd>) | Otevře nastavení |
| <kbd>F1</kbd> | Otevře příručku u stránky, na které jste |

V editoru Flows patří klávesy editoru.
