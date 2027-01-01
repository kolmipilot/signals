# Signals Mod

**Author:** kolmipilot

This mod adds military hand signals. Everyone within the configured distance sees the signal and its name.

Signals can be given with:

- **Signal wheel** (default key: `` ` `` / `~`, change it in *Controls > Configure Addons*)
  - Hold the key, point at a signal and release the key.
  - Tap the key to keep the wheel open, then click a signal.
  - The inner ring or the mouse wheel changes the category. Right click, Esc or releasing in the middle cancels.
- **ACE self-interaction menu**, *Signals*
- **Keybinds** for single signals, unbound by default

Wheel size and highlight color are in the addon options.

## Own wheels for a mission

Place the Eden module *Systems (F5) > Hand Signals > Signal Wheel*. It sets the wheel for every player of the mission:

- **Default**: all signals in 7 categories
- **Simple**: 8 signals in one ring, no submenus
- **SOG Prairie Fire** (requires the DLC): the 10 gestures of its gesture menu, in the same order
- **Custom**: build your own wheel in the [web editor](https://kolmipilot.github.io/signals/), copy the code and paste it into the module. Own names, icons, gestures, messages and scripts are possible.

The format of the code is described in [docs/wheel-code.md](docs/wheel-code.md).

The web editor is in `web/` (React, Vite): `npm install`, `npm run dev`. After changing signals, names, presets or icons of the mod run `npm run sync` there. It is published by GitHub Actions when `main` changes.

## Adding a signal

Add a class to `addons/signals/CfgSignals.hpp`, put its name into `signals[]` of a category and add the text to `stringtable.xml`.
The wheel, the ACE menu and the keybinds are built from that. Icons are generated with `node tools/icons/generate.mjs`.
