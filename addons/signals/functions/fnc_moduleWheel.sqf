#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Eden module, sets the wheel of the mission. Runs on every machine, also for players who join later.
 *
 * Arguments:
 * 0: Module <OBJECT>
 * 1: Synchronized units <ARRAY>
 * 2: Activated <BOOL>
 *
 * Return Value:
 * None
 *
 * Example:
 * [_logic, [], true] call kolmi_signals_fnc_moduleWheel;
 *
 * Public: No
 */

params ["_logic", "", ["_activated", true]];
if (!_activated) exitWith {};

private _wheel = _logic getVariable [QGVAR(preset), "Default"];
if (_wheel == "Custom") then {
    _wheel = _logic getVariable [QGVAR(code), ""];
};

private _error = [_wheel] call FUNC(setWheel);

// Only for those who can fix it
if (_error != "" && {hasInterface} && {is3DENPreview || {serverCommandAvailable "#kick"}}) then {
    [{!isNull findDisplay 46}, {
        systemChat format ["%1 %2", LLSTRING(error_prefix), _this];
    }, _error] call CBA_fnc_waitUntilAndExecute;
};
