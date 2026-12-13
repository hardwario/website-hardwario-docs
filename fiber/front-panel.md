---
slug: front-panel
title: Front panel
description: "The front panel of FIBER: the display's five pages, the three buttons, the menu, the buzzer, and how your programs use them over MQTT."
title_meta: "Front panel (FIBER)"
---

# Front panel

The FIBER's front has a display (128 × 64 pixels, with a white backlight), three buttons beside it
(*up*, *enter*, *down*), and a buzzer. With the `agent` component they show the FIBER at a glance,
and your programs can use them through MQTT: the presses come as events, and a message can be put on
the display.

## The pages

*Up* and *down* go through five pages, round the end. The title bar shows the page's name, and a dot
for each page on the right.

1. **FIBER:** its name, its address with the size of its network (`10.0.0.108/24`), and the local
   time in big digits with the time zone and the day.
2. **Components:** each component that is on, with a check when its last apply went well, or a cross
   when it failed.
3. **Power:** PoE or battery, the input voltage, and a battery gauge with its voltage (3.0 V empty, 4.2 V full), or *No battery* when no
   cell is fitted.
4. **Thermometers:** each probe's port, the end of its id and its temperature; a single probe in big
   digits.
5. **Radio:** the radio's channel, how many TOWER nodes the FIBER knows (at most 16), and the node
   heard last, with its signal strength and the time.

The time zone is the one set in FIBER Setup; `sudo timedatectl set-timezone Europe/Prague` changes
it, and the page follows within a second.

## The buttons

- **Up** and **down** move a page. Held, they keep going.
- **Enter** opens the menu.
- **Every press acts,** also when the backlight has dimmed: it lights it again on the way. The
  backlight dims a minute after the last press.
- **Each press clicks** the buzzer.

## The menu

*Up* and *down* move, *enter* chooses, *Back* leaves.

- **Pair a node:** opens a pairing window of 60 s for a TOWER node ([TOWER nodes](/fiber/tower-nodes/)).
- **About:** the versions of the FIBER's software.
- **Restart:** restarts the FIBER, after asking (*No* is the first choice).

## Over the pages

Some things show over the pages for a while:

- **An apply** (`fiber platform apply`): the component, a bar and the step, until it ends.
- **A pairing window:** *Pairing* and the seconds left. Any press closes it.
- **A node that paired:** *Paired*, its address, and a six-digit code in big digits, to compare with
  the node's own. It stays for 60 s or until a press.
- **A message** from one of your programs: until it is cleared, its time is up, or somebody presses a
  button. **That press sends the message away,** stops an alarm the buzzer sounds for it, and does
  nothing else.

## From your programs

- **The buttons:** each press is an event on `fiber/buttons/event`, with the button and the gesture
  (`click`, `hold`, `repeat`):

  ```json
  {"buttons":["enter"],"gesture":"hold","ts":1794952515}
  ```

- **A message on the display:** the request `display.message`, with `\n` between lines (five lines of
  21 characters fit), and how long it stays:

  ```sh
  fiber display message "Back in\n5 minutes" --seconds 300
  fiber display clear
  ```

- **The buzzer:** the request `buzzer.beep` with a pattern: `beep`, `double`, `long` or `alarm`
  (`fiber buzzer beep double`).
- **The backlight:** `display.backlight`, 0 to 100 %.

The requests and the topics are on the [MQTT API](/fiber/mqtt/) page. A click of *enter* opens the
menu and a press of *up* or *down* turns the page, so for a button of your own, use a hold of
*enter*, as the example flow `button-beep.json` does.
