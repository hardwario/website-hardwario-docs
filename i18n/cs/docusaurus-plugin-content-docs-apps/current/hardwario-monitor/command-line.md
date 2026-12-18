---
slug: command-line
title: Příkazový řádek
description: "hwio, příkazový řádek aplikace HARDWARIO Monitor: konzole, nahrávání firmwaru a Bluetooth v terminálu, výstup JSON a návratové kódy pro skripty a server MCP."
---

# Příkazový řádek {#command-line}

`hwio` je nástroj příkazového řádku aplikace HARDWARIO Monitor. Dělá totéž co desktopová aplikace, bez okna, a navíc
nabízí výstup pro skripty a server MCP pro AI asistenty. S aplikací sdílí nastavení, historii příkazů, soubory konzole
i knihovnu J-Link. Jeho výstup je vždy anglicky.

Kde je `hwio` po instalaci: v `PATH` u MSI pro Windows a balíčku .deb, uvnitř balíčku aplikace v macOS a jako první
argument `hwio` u AppImage. **Nastavení → O aplikaci → Příkazový řádek** ukáže celou cestu. Viz
[Instalace aplikace](./install.md).

---

## Běžné použití {#everyday-use}

```sh
hwio doctor                                  # check the installation
hwio jlink list                              # the connected J-Link probes
hwio chester app console                     # the console of the application MCU
hwio chester app command "info show"         # one shell command, print the answer
hwio chester app info save                   # info show + config show into a file
hwio chester app flash firmware.hex          # flash a HEX file
hwio chester app flash <firmware ID>         # flash catalog firmware by its 32-digit ID
hwio chester lte flash --guided              # guided LTE firmware update
hwio chester lrw flash                       # lora-modem to the LoRaWAN module (guided)
hwio ble scan                                # CHESTER devices nearby
hwio ble console -a F1:22:33:44:55:66        # the console over Bluetooth
hwio diag report                             # diagnostic report for HARDWARIO Support
```

`--help` za libovolným příkazem vypíše jeho volby. Když je připojeno víc programátorů, vyberete jeden volbou
`-n <serial>`.

V interaktivní konzoli <kbd>F4</kbd> připojí znovu a <kbd>Ctrl</kbd>+<kbd>C</kbd> na prázdném řádku nebo
<kbd>Ctrl</kbd>+<kbd>D</kbd> konzoli ukončí. Příkaz poslaný do konzole rourou se odešle, jako by byl napsaný:

```sh
echo "app config show" | hwio chester app console
```

Pro firmware LTE použijte `hwio chester lte flash --guided`. Obyčejný `hwio chester lte flash` může selhat, když běží
aplikační firmware, protože aplikace může LTE MCU během aktualizace resetovat.

---

## Skripty {#scripts}

S volbou `--json` vypíše `hwio` jeden objekt JSON na řádek: `"ok": true` s `data`, nebo `"ok": false` s objektem
`error` (`code`, `message`, `cause`, `suggestion`). Logy do výstupu nikdy nejdou.

```sh
hwio --json chester app pib read | jq .data
hwio --json chester app command version | jq -r '.data.output[]'
```

Příkazy, které zařízení mažou nebo obnovují, se nejdřív zeptají; ve skriptu nebo s `--json` přidejte `--yes`. Nahrání
firmwaru, smazání aplikace a reset se nikdy neptají. Návratový kód udává druh chyby a mezi verzemi se nemění:

| Kód | Význam |
|---|---|
| 0 | Úspěch |
| 2 | Chybné argumenty nebo volby, nebo je potřeba potvrzení (`--yes`) |
| 3 | Soubor nebyl nalezen nebo ho nejde číst či zapsat |
| 4 | Chybí J-Link Software nebo nRF Util, nebo je příliš starý; Bluetooth chybí nebo je vypnuté |
| 5 | Programátor J-Link nebyl nalezen nebo je obsazený |
| 6 | Zařízení neodpovídá, nemá napájení nebo konzoli, nebo je chráněné |
| 7 | Neplatný obraz firmwaru, neúspěšné ověření, neznámé ID v katalogu |
| 8 | Chyba stahování nebo katalogu |
| 9 | Vypršel časový limit |
| 130 | Zrušeno |

---

## Přechod z nástroje hardwario {#migrating-from-the-hardwario-tool}

`hwio` nahrazuje příkaz `hardwario` z [py-hardwario](https://pypi.org/project/hardwario/) pro CHESTER (viz
[Nástroje příkazového řádku](/chester/developer-tools/command-line-tools)). Příkazy a volby se jmenují stejně, takže
většina skriptů funguje dál, když `hardwario` nahradíte za `hwio`:

```sh
hardwario chester app flash firmware.hex      # before
hwio chester app flash firmware.hex           # now
```

`hwio` nepotřebuje Python ani nrfjprog. Používá přímo SEGGER J-Link Software a nRF Util jen pro firmware modemu LTE.

---

## AI asistenti (MCP) {#ai-assistants-mcp}

`hwio mcp` spustí server MCP, takže AI asistent může číst konzoli vašich zařízení a posílat příkazy shellu. Například
s **Claude Code**:

```sh
claude mcp add --transport stdio hwio -- hwio mcp
```

Bez `--allow` může asistent zařízení číst, ale ne měnit. `--allow flash` povolí i nahrávání firmwaru, `--allow erase`
mazání a obnovení a `--allow all` všechno; žádný nástroj nikdy nezapisuje blok informací o produktu. **Nastavení → AI
asistenti (MCP)** v aplikaci ukáže celou cestu k `hwio` pro konfiguraci dalších klientů.

Desktopová aplikace umí server spustit i sama, přes HTTP: zapněte **Povolit AI asistentům používat HARDWARIO Monitor**
v **Nastavení → AI asistenti (MCP)**. Sekce ukáže adresu, token a hotové konfigurace pro Claude Code a Claude Desktop.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-settings-ai-assistants.webp" alt="Nastavení v části AI asistenti (MCP) se zapnutým přepínačem a naslouchajícím serverem, adresou serveru, skrytým tokenem a hotové konfigurace pro Claude Code a Claude Desktop" width="800" height="500" loading="lazy" />

---

Kompletní reference se všemi příkazy, volbami a chybovými kódy je v
[dokumentaci příkazového řádku](https://github.com/hardwario/monitor/blob/main/docs/en/cli.md) a
[dokumentaci MCP](https://github.com/hardwario/monitor/blob/main/docs/en/mcp.md) na GitHubu (anglicky).

Dále: [Klávesové zkratky](./keyboard-shortcuts.md).
