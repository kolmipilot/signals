#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Shows the signals of a category on the outer ring.
 *
 * Arguments:
 * 0: Category index <NUMBER>
 *
 * Return Value:
 * None
 *
 * Example:
 * [0] call kolmi_signals_fnc_setCategory;
 *
 * Public: No
 */

params ["_categoryIndex"];

private _display = WHEEL_DISPLAY;
if (isNull _display) exitWith {};

GVAR(wheelCategory) = _categoryIndex;

{
    {ctrlDelete _x} forEach _x;
} forEach (_display getVariable QGVAR(outerControls));

// Empty for an action, the outer ring disappears
private _ids = if (GVAR(wheelSingle)) then {[]} else {GVAR(wheel) select _categoryIndex select 2};
private _count = count _ids;
if (!GVAR(wheelSingle)) then {
    (_display getVariable QGVAR(rim)) ctrlSetText format [QPATHTOF(img\wheel\%1.paa), ["rim", "rimInner"] select (_count == 0)];
};
private _controls = [];
{
    GVAR(signals) get _x params ["_name", "_icon"];
    private _slice = [_display, format ["outer%1_%2", _count, _forEachIndex], COLOR_SLICE] call FUNC(createSlice);
    _controls pushBack ([_slice] + ([_display, _icon, _forEachIndex * 360 / _count, RADIUS_OUTER_ICON, 0.22, _name] call FUNC(createIcon)));
} forEach _ids;
_display setVariable [QGVAR(outerControls), _controls];

[-1, -1] call FUNC(selectSignal);
