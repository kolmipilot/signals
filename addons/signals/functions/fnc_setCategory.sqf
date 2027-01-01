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
GVAR(wheelSelection) = "";

private _highlight = +GVAR(wheelColor);
_highlight set [3, 0.85];
{
    _x ctrlSetTextColor ([COLOR_SLICE, _highlight] select (_forEachIndex == _categoryIndex));
} forEach (_display getVariable QGVAR(innerSlices));
{
    _x ctrlSetTextColor ([COLOR_ICON_IDLE, COLOR_ICON_ACTIVE] select (_forEachIndex == _categoryIndex));
} forEach (_display getVariable QGVAR(innerIcons));

{
    _x params ["_slice", "_icon", "_text"];
    ctrlDelete _slice;
    ctrlDelete _icon;
    ctrlDelete _text;
} forEach (_display getVariable QGVAR(outerControls));

private _ids = GVAR(categories) select _categoryIndex select 3;
private _count = count _ids;

_display setVariable [QGVAR(outerControls), _ids apply {
    private _index = _ids find _x;
    private _angle = _index * 360 / _count;
    GVAR(signals) get _x params ["_name", "_icon"];

    private _slice = [_display, format ["outer%1_%2", _count, _index], COLOR_SLICE] call FUNC(createSlice);
    [_slice] + ([_display, _icon, _angle, RADIUS_OUTER_ICON, 0.22, _name] call FUNC(createIcon))
}];

[""] call FUNC(selectSignal);
