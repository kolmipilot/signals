#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Reads the signals and categories from the config (CfgSignals.hpp).
 *
 * Arguments:
 * None
 *
 * Return Value:
 * None
 *
 * Example:
 * call kolmi_signals_fnc_initSignals;
 *
 * Public: No
 */

// id -> [name, icon, gestures, message, own script, where it runs], the last two only for signals from buildWheel
GVAR(signals) = createHashMap;
// [id, name, icon, signal ids, has keybinds]
GVAR(categories) = [];

{
    private _ids = getArray (_x >> "signals");
    private _messageFormat = getText (_x >> "messageFormat");
    if (_messageFormat == "") then {_messageFormat = "%1"};

    {
        private _config = configFile >> QGVAR(signals) >> _x;
        private _name = getText (_config >> "displayName");

        GVAR(signals) set [_x, [
            _name,
            getText (_config >> "icon"),
            getArray (_config >> "gestures"),
            toUpper format [_messageFormat, _name]
        ]];
    } forEach _ids;

    GVAR(categories) pushBack [
        configName _x,
        getText (_x >> "displayName"),
        getText (_x >> "icon"),
        _ids,
        getNumber (_x >> "keybinds") == 1
    ];
} forEach ("true" configClasses (configFile >> QGVAR(categories)));
