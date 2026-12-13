---
title: User interface
description: "Local user interface of FIBER: a backlit 128 × 64 display with five pages and a menu, three buttons, a status LED per 1-Wire port and a buzzer."
---

# User interface

**FIBER** offers several local interfaces designed for clarity and quick diagnostics:

### LCD display

* Backlit graphic display, 128 × 64 pixels, with a white backlight that dims a minute after the last
  press
* Five pages: the FIBER's name, address and time; its components; the power; the thermometers; the
  radio
* Messages from your programs over the pages

### Buttons

* Up, enter and down: the pages and a menu (pair a node, about, restart)
* Each press is also an MQTT event your programs can use

### Status LEDs

* One LED per 1-Wire port, and a power LED
* Visual feedback for the port's power and its probes

### Acoustic buzzer

* A click on every press, and alarms your programs sound

See [Front panel](/fiber/front-panel/) for the details.
