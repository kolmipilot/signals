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

private _text = if (_error != "") then {
    format ["%1 %2", LLSTRING(error_prefix), _error]
} else {
    // The wheel works without the DLC, but with other gestures and icons
    private _needsSog = _wheel == "Sog" || {"""Sog" in _wheel} || {"vn_handsignal_" in _wheel} || {"ui_wm_selector_hand_" in _wheel};
    private _hasSog = isText (configFile >> "CfgMovesBasic" >> "ManActions" >> "vn_handsignal_freeze");
    ["", LLSTRING(warning_sog)] select (_needsSog && {!_hasSog})
};

// Only for those who can fix it
if (_text != "" && {hasInterface} && {is3DENPreview || {serverCommandAvailable "#kick"}}) then {
    [{!isNull findDisplay 46}, {
        systemChat _this;
    }, _text] call CBA_fnc_waitUntilAndExecute;
};
