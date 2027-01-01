#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Changes the wheel and the ACE menu on this machine. Has to run on every machine, with the same wheel.
 * On an error the default wheel is used.
 *
 * Arguments:
 * 0: Preset from CfgPresets.hpp, or code from the web editor <STRING>
 *
 * Return Value:
 * Error message, empty if everything is fine <STRING>
 *
 * Example:
 * ["Simple"] call kolmi_signals_fnc_setWheel;
 *
 * Public: Yes
 */

params [["_wheel", "Default", [""]]];

private _preset = configFile >> QGVAR(presets) >> _wheel;
private _items = if (_wheel != "" && {!("[" in _wheel)} && {isClass _preset}) then {
    getArray (_preset >> "items")
} else {
    [_wheel] call FUNC(decodeWheel)
};
private _result = if (_items isEqualType "") then {_items} else {[_items] call FUNC(buildWheel)};

if (_result isEqualType "") exitWith {
    ERROR_1("Wheel not loaded, using the default one. %1",_result);
    ["Default"] call FUNC(setWheel);
    _result
};

[false] call FUNC(closeWheel);

{GVAR(signals) deleteAt _x} forEach GVAR(customSignals);
_result params ["_entries", "_signals"];
GVAR(customSignals) = keys _signals;
GVAR(signals) merge [_signals, true];

GVAR(wheel) = _entries;
// Opened first. -1: no submenus, the wheel has a single ring
GVAR(wheelCategory) = _entries findIf {_x select 2 isNotEqualTo []};
GVAR(wheelSingle) = GVAR(wheelCategory) == -1;
GVAR(actionsCache) = [objNull, []];

""
