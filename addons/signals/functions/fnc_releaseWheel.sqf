#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Handles the release of the wheel key. After a short tap without a selection the wheel stays open.
 *
 * Arguments:
 * None
 *
 * Return Value:
 * None
 *
 * Example:
 * call kolmi_signals_fnc_releaseWheel;
 *
 * Public: No
 */

if (isNull WHEEL_DISPLAY) exitWith {};
if (GVAR(wheelSelection) == "" && {diag_tickTime - GVAR(wheelOpenTime) < TAP_TIME}) exitWith {};

[true] call FUNC(closeWheel);
