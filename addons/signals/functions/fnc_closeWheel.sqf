#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Closes the wheel.
 *
 * Arguments:
 * 0: Send the selected signal <BOOL>
 *
 * Return Value:
 * None
 *
 * Example:
 * [true] call kolmi_signals_fnc_closeWheel;
 *
 * Public: No
 */

params ["_send"];

if (isNull WHEEL_DISPLAY) exitWith {};

private _id = GVAR(wheelSelection);
WHEEL_DISPLAY closeDisplay 2;
call FUNC(onWheelUnload);

if (_send && {_id != ""}) then {
    [ACE_player, _id] call FUNC(sendSignal);
};
