#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Highlights a signal of the open category and shows its name in the center.
 *
 * Arguments:
 * 0: Signal id, "" for none <STRING>
 *
 * Return Value:
 * None
 *
 * Example:
 * ["Wedge"] call kolmi_signals_fnc_selectSignal;
 *
 * Public: No
 */

params ["_id"];

private _display = WHEEL_DISPLAY;
GVAR(wheelSelection) = _id;
GVAR(categories) select GVAR(wheelCategory) params ["", "_categoryName", "", "_ids"];

private _selected = _ids find _id;
private _highlight = +GVAR(wheelColor);
_highlight set [3, 0.95];
{
    _x params ["_slice", "_icon"];
    private _active = _forEachIndex == _selected;
    _slice ctrlSetTextColor ([COLOR_SLICE, _highlight] select _active);
    _icon ctrlSetTextColor ([COLOR_ICON_IDLE, COLOR_ICON_ACTIVE] select _active);
} forEach (_display getVariable QGVAR(outerControls));

private _label = _display getVariable QGVAR(label);
private _hasSelection = _id != "";
(if (_hasSelection) then {GVAR(signals) get _id} else {[_categoryName, ""]}) params ["_name", "_icon"];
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
