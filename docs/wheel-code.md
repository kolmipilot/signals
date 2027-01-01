# Wheel code

The Eden module "Signal Wheel" takes this code. Normally the [web editor](https://kolmipilot.github.io/signals/) writes it.

```
["KHS", 1, "Name", [entry, entry, ...]]
```

`1` is the version of the format. The main menu has 1 to 10 entries, a submenu 1 to 10 actions. There is one level of submenus. Without a submenu the wheel has a single ring.

**Submenu** `["m", category, name, icon, [actions]]`

- `category`: a category of the mod (`Movement`, `Combat`, `Security`, `Formations`, `Call`, `Replies`, `Numbers`) or `""`
- empty or missing `name` and `icon` come from the category, without actions it gets all signals of the category

**Action** `["a", signal, name, icon, gesture, message, script, where]`

- `signal`: a signal of the mod (classes in `addons/signals/CfgSignals.hpp`) or `""`. Everything empty or missing below comes from the signal.
  The 16 signals starting with `Sog` need SOG Prairie Fire. Without it they use similar gestures and icons of the mod.
- `icon`: name of an icon of the mod without the extension, e.g. `IconCar`, or a path to a `.paa` of the mission or another mod
- `gesture`: action or gesture for `playActionNow`, or a full body animation (`CfgMovesMaleSdr >> States`). If it does not exist, the gesture of the signal is used. `"-"`: none
- `message`: text the players in range see. Empty: the name in capitals. `"-"`: no message
- `script`: SQF, gets `params ["_unit", "_id"]` and may use `sleep`
- `where`: `0` player who signals, `1` every player in range, `2` server

Inside of texts `%22` is a quote, `%0A` a new line and `%25` a percent sign.

Scripts can change the wheel during the mission, on every machine:

```sqf
["Simple"] remoteExecCall ["kolmi_signals_fnc_setWheel", 0, "myWheel"]; // preset or code
```
