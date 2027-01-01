#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Checks if the unit is able to give hand signals.
 *
 * Arguments:
 * 0: Unit <OBJECT>
 *
 * Return Value:
 * Can signal <BOOL>
 *
 * Example:
 * [player] call kolmi_signals_fnc_canSignal;
 *
 * Public: No
 */

params [["_unit", objNull, [objNull]]];

GVAR(enableSignals)
&& {alive _unit}
&& {[_unit, objNull, ["isNotInside", "isNotSwimming", "isNotSitting", "isNotDragging", "isNotCarrying", "isNotEscorting", "notOnMap"]] call ACEFUNC(common,canInteractWith)}
