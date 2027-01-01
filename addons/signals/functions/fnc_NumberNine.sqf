#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * NumberNine hand signal. Shortcut for kolmi_signals_fnc_sendSignal, the signal itself is defined in CfgSignals.hpp.
 *
 * Arguments:
 * 0: Unit <OBJECT>
 *
 * Return Value:
 * Signal was sent <BOOL>
 *
 * Example:
 * [player] call kolmi_signals_fnc_NumberNine;
 *
 * Public: No
 */

params ["_unit"];

[_unit, "NumberNine"] call FUNC(sendSignal)
