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

## Adding a signal

Add a class to `addons/signals/CfgSignals.hpp`, put its name into `signals[]` of a category and add the text to `stringtable.xml`.
The wheel, the ACE menu and the keybinds are built from that. Icons are generated with `node tools/icons/generate.mjs`.