#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Displays a received signal to the local player.
 *
 * Arguments:
 * 0: Unit that gave the signal <OBJECT>
 * 1: Signal id <STRING>
 *
 * Return Value:
 * None
 *
 * Example:
 * [player, "Wedge"] call kolmi_signals_fnc_showSignal;
 *
 * Public: No
 */

params ["_unit", "_id"];

if (!hasInterface || {!(_id in GVAR(signals))}) exitWith {};

GVAR(signals) get _id params ["", "_icon", "", "_message"];
if (_message == "") exitWith {};

private _text = format ["%1<br/><t size='0.7'>%2</t>", _message, [_unit, false, false] call ACEFUNC(common,getName)];
[_text, _icon, [1, 1, 1], ACE_player, 2] call ACEFUNC(common,displayTextPicture);
