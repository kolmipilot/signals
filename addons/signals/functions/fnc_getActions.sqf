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

private _actions = GVAR(categories) apply {
    _x params ["_categoryId", "_categoryName", "_categoryIcon", "_ids"];

    private _children = _ids apply {
        GVAR(signals) get _x params ["_name", "_icon"];
        private _action = [
            QGVAR(signal_) + _x, _name, _icon,
            {params ["", "_player", "_id"]; [_player, _id] call FUNC(sendSignal)},
            {true},
            {},
            _x
        ] call ACEFUNC(interact_menu,createAction);
        [_action, [], _target]
    };

    private _action = [QGVAR(category_) + _categoryId, _categoryName, _categoryIcon, {}, {true}] call ACEFUNC(interact_menu,createAction);
    [_action, _children, _target]
};

GVAR(actionsCache) = [_target, _actions];
_actions
