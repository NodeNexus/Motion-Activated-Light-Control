# Motion light

Light when someone moves, dark again half a minute after the last movement.

**[Try it in your browser](https://nodenexus.github.io/Motion-Activated-Light-Control/)**

[![Motion light, shown in its browser demo](https://nodenexus.github.io/Motion-Activated-Light-Control/preview.png)](https://nodenexus.github.io/Motion-Activated-Light-Control/)

## What it does

- Switches the light on for movement and holds it for 30 seconds after the last one.
- Waits for the sensor to settle after power-on, which avoids false alarms.
- Can stay off in daylight with an optional light sensor.
- Never reacts to its own light.

## Parts

- Arduino Uno
- PIR motion sensor (HC-SR501)
- Relay board, or an LED with a 220 Ω resistor
- Optional: light-dependent resistor and a 10 kΩ resistor

## Wiring

| Part | Pin | Board | Note |
|---|---|---|---|
| PIR sensor | OUT | D7 |  |
| Relay or LED | IN | D8 | high means on |
| Light sensor | divider | A0 | optional. LDR to 5 V, 10 kΩ to GND |

Sensor and relay to 5 V and GND.

## Build it

1. Open `motionlight.ino` in the Arduino IDE, choose the board **Arduino Uno** and upload.
2. Turn the time screw on the PIR sensor to its shortest setting. The sketch does the timing.

It needs no extra libraries.

## Settings

At the top of `motionlight.ino`:

| Setting | Default | What it does |
|---|---|---|
| `HOLD_MS` | 30000 | How long the light stays on after the last movement. |
| `USE_LDR` | false | Set `true` once a light sensor is connected. |
| `DARK_BELOW` | 400 | Below this reading it counts as dark. |

## Tested

The sketch compiles for the **Arduino Uno** (arduino:avr 1.8.8), and GitHub compiles it again on every push. The code was rewritten in December 2026 and has not run on a real board since. Check the wiring and try it without a load first.

## Good to know

- Relays that switch mains voltage need an enclosure, a fuse and someone who knows mains wiring.
- A PIR sensor sees warm bodies that move. Someone sitting still can end up in the dark.

## Licence

[MIT](LICENSE)
