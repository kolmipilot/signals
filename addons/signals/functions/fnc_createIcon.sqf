#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Creates an icon on the wheel, optionally with a text below it.
 *
 * Arguments:
 * 0: Display <DISPLAY>
 * 1: Icon path <STRING>
 * 2: Angle, clockwise from the top <NUMBER>
 * 3: Distance from the center, relative to the wheel radius <NUMBER>
 * 4: Icon size, relative to the wheel radius <NUMBER>
 * 5: Text <STRING> (default: "")
 *
 * Return Value:
 * Icon control, or [icon, text] if there is a text <CONTROL or ARRAY>
 *
 * Example:
 * [_display, _icon, 45, 0.7, 0.2, "Wedge"] call kolmi_signals_fnc_createIcon;
 *
 * Public: No
 */

params ["_display", "_icon", "_angle", "_distance", "_size", ["_text", ""]];

private _radius = GVAR(wheelScale) * safeZoneH / 2;
private _ratio = pixelW / pixelH;
private _h = _radius * _size;
private _w = _h * _ratio;
private _x0 = 0.5 + sin _angle * _distance * _radius * _ratio;
private _y0 = 0.5 - cos _angle * _distance * _radius;
private _textH = [0, _radius * 0.065] select (_text != "");

private _ctrlIcon = _display ctrlCreate ["RscPicture", -1];
_ctrlIcon ctrlSetPosition [_x0 - _w / 2, _y0 - (_h + 2 * _textH) / 2, _w, _h];
_ctrlIcon ctrlSetText _icon;
_ctrlIcon ctrlSetTextColor COLOR_ICON_IDLE;
_ctrlIcon ctrlCommit 0;

if (_text == "") exitWith {_ctrlIcon};

// Two lines, long names wrap
private _textW = _radius * 0.4 * _ratio;
private _ctrlText = _display ctrlCreate ["RscStructuredText", -1];
_ctrlText ctrlSetPosition [_x0 - _textW / 2, _y0 + _h / 2 - _textH, _textW, _textH * 2.4];
_ctrlText ctrlSetBackgroundColor [0, 0, 0, 0];
_ctrlText ctrlSetFontHeight _textH;
_ctrlText ctrlSetStructuredText parseText format ["<t align='center' shadow='2'>%1</t>", _text];
_ctrlText ctrlEnable false;
_ctrlText ctrlCommit 0;

[_ctrlIcon, _ctrlText]
