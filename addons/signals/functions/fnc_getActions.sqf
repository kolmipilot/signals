#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Returns the ACE self interactions: one node per category with its signals as children.
 *
 * Arguments:
 * 0: Target <OBJECT>
 *
 * Return Value:
 * Actions <ARRAY>
 *
 * Example:
 * [player] call kolmi_signals_fnc_getActions;
 *
 * Public: No
 */

params ["_target"];

// Called several times per second while the menu is open
if (_target isEqualTo (GVAR(actionsCache) select 0)) exitWith {GVAR(actionsCache) select 1};

private _fnc_signal = {
    params ["_id"];
    GVAR(signals) get _id params ["_name", "_icon"];
    private _action = [
        QGVAR(signal_) + _id, _name, _icon,
        {params ["", "_player", "_id"]; [_player, _id] call FUNC(sendSignal)},
        {true},
        {},
        _id
    ] call ACEFUNC(interact_menu,createAction);
    [_action, [], _target]
};

private _actions = GVAR(wheel) apply {
    _x params ["_name", "_icon", "_ids", "_id"];

    if (_ids isEqualTo []) then {
        [_id] call _fnc_signal
    } else {
        private _children = _ids apply {[_x] call _fnc_signal};
        private _action = [format [QGVAR(category_%1), GVAR(wheel) find _x], _name, _icon, {}, {true}] call ACEFUNC(interact_menu,createAction);
        [_action, _children, _target]
    };
};
GVAR(actionsCache) = [_target, _actions];
_actions
