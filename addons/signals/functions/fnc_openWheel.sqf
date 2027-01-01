#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Opens the signal wheel. Pressing the key again closes it.
 *
 * Arguments:
 * None
 *
 * Return Value:
 * Key press was handled <BOOL>
 *
 * Example:
 * call kolmi_signals_fnc_openWheel;
 *
 * Public: No
 */

if (!isNull WHEEL_DISPLAY) exitWith {
    [false] call FUNC(closeWheel);
    true
};
if (dialog || {!([ACE_player] call FUNC(canSignal))}) exitWith {false};

private _display = findDisplay 46 createDisplay QGVAR(RscDisplayWheel);
if (isNull _display) exitWith {false};

uiNamespace setVariable [QGVAR(wheelDisplay), _display];
GVAR(wheelOpenTime) = diag_tickTime;
GVAR(wheelSelection) = "";
GVAR(wheelHover) = [-1, 0];

// The display swallows the input, so CBA has to be told about it. Needed for the key release.
_display displayAddEventHandler ["KeyDown", {
    if (_this select 1 == 1) exitWith { // Esc
        [false] call FUNC(closeWheel);
        true
    };
    _this call CBA_events_fnc_keyHandlerDown
}];
_display displayAddEventHandler ["KeyUp", {_this call CBA_events_fnc_keyHandlerUp}];
_display displayAddEventHandler ["MouseButtonUp", {_this call CBA_events_fnc_mouseHandlerUp}];
_display displayAddEventHandler ["MouseButtonDown", {
    params ["", "_button"];
    if (_button == 0 && {GVAR(wheelSelection) != ""}) then {[true] call FUNC(closeWheel)};
    if (_button == 1) then {[false] call FUNC(closeWheel)};
}];
_display displayAddEventHandler ["MouseZChanged", {
    params ["", "_change"];
    private _count = count GVAR(categories);
    GVAR(wheelHover) set [1, 1e39]; // the slice below the cursor must not switch it back
    [(GVAR(wheelCategory) + ([1, -1] select (_change > 0)) + _count) mod _count] call FUNC(setCategory);
}];

private _radius = GVAR(wheelScale) * safeZoneH / 2;
[_display, "center", COLOR_CENTER, RADIUS_CENTER * 0.95] call FUNC(createSlice);
[_display, "rim", COLOR_RIM] call FUNC(createSlice);

private _count = count GVAR(categories);
private _slices = [];
private _icons = [];
{
    private _angle = _forEachIndex * 360 / _count;
    _slices pushBack ([_display, format ["inner%1_%2", _count, _forEachIndex], COLOR_SLICE] call FUNC(createSlice));
    _icons pushBack ([_display, _x select 2, _angle, RADIUS_INNER_ICON, 0.13] call FUNC(createIcon));
} forEach GVAR(categories);

// Preview of the selected signal, above its name
private _preview = [_display, "", 0, 0.065, 0.19] call FUNC(createIcon);
_preview ctrlSetTextColor COLOR_ICON_ACTIVE;
_display setVariable [QGVAR(preview), _preview];

// pixelW and pixelH differ, a height has to be converted to get a round wheel
private _label = _display ctrlCreate ["RscStructuredText", -1];
private _labelW = _radius * 2 * RADIUS_CENTER * 0.94 * pixelW / pixelH;
private _labelH = _radius * 0.26;
_label ctrlSetPosition [0.5 - _labelW / 2, 0.5 - _labelH / 2, _labelW, _labelH];
_label ctrlSetBackgroundColor [0, 0, 0, 0];
_label ctrlEnable false;
_label ctrlCommit 0;

_display setVariable [QGVAR(innerSlices), _slices];
_display setVariable [QGVAR(innerIcons), _icons];
_display setVariable [QGVAR(label), _label];
_display setVariable [QGVAR(outerControls), []];

[GVAR(wheelCategory)] call FUNC(setCategory);
setMousePosition [0.5, 0.5];

GVAR(wheelPFH) = [LINKFUNC(updateWheel)] call CBA_fnc_addPerFrameHandler;

true
