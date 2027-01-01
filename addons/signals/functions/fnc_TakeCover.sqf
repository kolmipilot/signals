#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * TakeCover hand signal. Shortcut for kolmi_signals_fnc_sendSignal, the signal itself is defined in CfgSignals.hpp.
 *
 * Arguments:
 * 0: Unit <OBJECT>
 *
 * Return Value:
 * Signal was sent <BOOL>
 *
 * Example:
 * [player] call kolmi_signals_fnc_TakeCover;
 *
 * Public: No
 */

params ["_unit"];

[_unit, "TakeCover"] call FUNC(sendSignal)
