#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Creates one slice of the wheel. Every texture covers the whole wheel, so all slices share the same position.
 * No ctrlSetAngle here, it skews the picture.
 *
 * Arguments:
 * 0: Display <DISPLAY>
 * 1: Texture name in img\wheel <STRING>
 * 2: Color <ARRAY>
 * 3: Size relative to the wheel <NUMBER> (default: 1)
 *
 * Return Value:
 * Control <CONTROL>
 *
 * Example:
 * [_display, "outer8_1", [0, 0, 0, 1]] call kolmi_signals_fnc_createSlice;
 *
 * Public: No
 */

params ["_display", "_texture", "_color", ["_size", 1]];

private _h = GVAR(wheelScale) * safeZoneH * _size;
private _w = _h * pixelW / pixelH;

private _ctrl = _display ctrlCreate ["RscPicture", -1];
_ctrl ctrlSetPosition [0.5 - _w / 2, 0.5 - _h / 2, _w, _h];
_ctrl ctrlSetText format [QPATHTOF(img\wheel\%1.paa), _texture];
_ctrl ctrlSetTextColor _color;
_ctrl ctrlCommit 0;

_ctrl
