# Changelog

## 1.3.0

**All players and the server need this version.**

### Added

- **Own wheels for a mission.** New Eden module *Signal Wheel* (Systems > Hand Signals) with ready-made wheels or a custom one.
- **[Web editor](https://kolmipilot.github.io/signals/)** to build a custom wheel: drag signals and submenus into place, change names, icons, gestures and messages, then paste the code into the module.
- Own actions with any gesture or animation, an own script and icons from the mission or other mods.
- Actions can be placed directly in the main ring, next to submenus. A wheel without submenus has a single ring with bigger slices.
- *Simple* wheel with 8 signals.
- **SOG Prairie Fire support** (requires the DLC): a wheel like the gesture menu of SOG, and all its 16 hand signals with their icons for own wheels. Without the DLC similar gestures and icons are used.
- 41 universal icons for own wheels, e.g. vehicles, radio, ammo and arrows.

## 1.2.0

**All players and the server need this version.** Signals are now sent over the network, older versions do not show them.

### Added

- **Signal wheel**, default key `~` (left of `1`). Hold the key, point at a signal and release. Tap it to keep the wheel open and click instead. The inner ring or the mouse wheel changes the category.
- New signals: Mount Up, Dismount, Silence, Listen, Watch, All Clear, Affirmative, Negative, Ready, Say Again.
- Contact Left and Contact Right are now available.
- Addon options for the wheel size and its highlight color.
- Polish translation.

### Changed

- Signals are sorted into seven categories: Movement, Combat, Security, Formations, Call Forward, Replies, Numbers. The wheel and the ACE menu share the same layout.
- Icons have a light outline, so they stay readable on dark backgrounds.
- New Move Left and Move Right icons, the soldier is now seen from behind and the arrow matches the direction.
- New mod icon.
- "Attack" now shows the message "ATTACK" instead of "RUSH".
- Formation, number and call signals have no separate keybinds, as before. Existing keybinds are kept.

### Fixed

- In multiplayer a signal was only shown to the player who gave it. Now everyone within the signal distance sees it.
- Medic Forward showed the Rally icon in the message.
- Hold and Advance played their gesture twice.
- Keybinds still worked with the signals disabled in the addon options.
- Signals could be given while dead or unconscious.
