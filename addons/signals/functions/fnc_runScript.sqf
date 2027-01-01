#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Runs the own script of a signal. Only the signal id is sent over the network, the script is always the one of the mission.
 *
 * Arguments:
 * 0: Unit that gave the signal <OBJECT>
 * 1: Signal id <STRING>
 *
 * Return Value:
 * None
 *
 * Example:
 * [player, "custom_0"] call kolmi_signals_fnc_runScript;
 *
 * Public: No
 */

params ["_unit", "_id"];

private _script = GVAR(signals) getOrDefault [_id, []] param [4, {}];
if (_script isNotEqualTo {}) then {[_unit, _id] spawn _script};
