#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Plays the gesture and shows the signal to every player in range.
 *
 * Arguments:
 * 0: Unit <OBJECT>
 * 1: Signal id, class in CfgSignals.hpp <STRING>
 *
 * Return Value:
 * Signal was sent <BOOL>
 *
 * Example:
 * [player, "Wedge"] call kolmi_signals_fnc_sendSignal;
 *
 * Public: No
 */

params [["_unit", objNull, [objNull]], ["_id", "", [""]]];

if !(_id in GVAR(signals)) exitWith {
    ERROR_1("Unknown signal [%1]",_id);
    false
};
if !([_unit] call FUNC(canSignal)) exitWith {false};

private _receivers = allPlayers select {_x distance _unit <= GVAR(signalDistance)};
_receivers pushBackUnique _unit;

// The message has to be shown by the receiver's machine, ACE only displays it for the local player
[QGVAR(showSignal), [_unit, _id], _receivers] call CBA_fnc_targetEvent;

private _gestures = GVAR(signals) get _id select 2;
if (_gestures isNotEqualTo []) then {
    private _gesture = selectRandom _gestures;
    if (_gesture select [0, 4] == "ace_") then {
        _gesture call ACEFUNC(gestures,playSignal); // picks the variant for the current stance
    } else {
        [_unit, _gesture] call ACEFUNC(common,doGesture);
    };
};

true
