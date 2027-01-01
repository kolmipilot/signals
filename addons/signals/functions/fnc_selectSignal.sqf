#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Highlights a slice and shows its name in the center.
 *
 * Arguments:
 * 0: Ring, 0: main, 1: open submenu, -1: none <NUMBER>
 * 1: Slice <NUMBER>
 *
 * Return Value:
 * None
 *
 * Example:
 * [1, 0] call kolmi_signals_fnc_selectSignal;
 *
 * Public: No
 */

params ["_ring", "_index"];

private _display = WHEEL_DISPLAY;
GVAR(wheelSlice) = [_ring, _index];

private _open = if (GVAR(wheelSingle)) then {["", "", [], ""]} else {GVAR(wheel) select GVAR(wheelCategory)};
private _id = switch (_ring) do {
    case 0: {GVAR(wheel) select _index select 3};
    case 1: {_open select 2 select _index};
    default {""};
};
GVAR(wheelSelection) = _id;

private _highlight = +GVAR(wheelColor);
_highlight set [3, 0.95];
private _fnc_highlight = {
    params ["_controls", "_active"];
    _controls params ["_slice", "_icon"];
    _slice ctrlSetTextColor ([COLOR_SLICE, _highlight] select _active);
    _icon ctrlSetTextColor ([COLOR_ICON_IDLE, COLOR_ICON_ACTIVE] select _active);
};
private _openSubmenu = [-1, GVAR(wheelCategory)] select (_open select 2 isNotEqualTo []);
{
    [_x, _forEachIndex == _openSubmenu || {_ring == 0 && _forEachIndex == _index}] call _fnc_highlight;
} forEach (_display getVariable QGVAR(mainControls));
{
    [_x, _ring == 1 && _forEachIndex == _index] call _fnc_highlight;
} forEach (_display getVariable QGVAR(outerControls));

private _label = _display getVariable QGVAR(label);
private _hasSelection = _id != "";
(if (_hasSelection) then {GVAR(signals) get _id} else {[["", _open select 0] select (_openSubmenu >= 0), ""]}) params ["_name", "_icon"];
(_display getVariable QGVAR(preview)) ctrlSetText _icon;

private _textH = GVAR(wheelScale) * safeZoneH / 2 * 0.058;
_label ctrlSetFontHeight _textH;
_label ctrlSetStructuredText parseText format ["<t align='center'>%1</t>", _name];

// Below the preview, or vertically centered without one
private _height = ctrlTextHeight _label;
ctrlPosition _label params ["_x0", "", "_w"];
private _y0 = if (_hasSelection) then {0.5 + GVAR(wheelScale) * safeZoneH / 2 * 0.035} else {0.5 - _height / 2};
_label ctrlSetPosition [_x0, _y0, _w, _height];
_label ctrlCommit 0;
