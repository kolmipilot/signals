# Changelog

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
