#include "../script_component.hpp"
#include "../wheel.hpp"
/*
 * Author: kolmipilot
 * Per frame handler of the open wheel, finds the slice below the cursor.
 *
 * Arguments:
 * None
 *
 * Return Value:
 * None
 *
 * Public: No
 */

if (isNull WHEEL_DISPLAY) exitWith {call FUNC(onWheelUnload)};
if !([ACE_player] call FUNC(canSignal)) exitWith {[false] call FUNC(closeWheel)};

getMousePosition params ["_mouseX", "_mouseY"];
private _radius = GVAR(wheelScale) * safeZoneH / 2;
private _dx = (_mouseX - 0.5) / _radius * pixelH / pixelW;
private _dy = (0.5 - _mouseY) / _radius;
private _distance = sqrt (_dx * _dx + _dy * _dy);

private _angle = _dx atan2 _dy; // clockwise from the top
private _fnc_slice = {
    params ["_count"];
    private _step = 360 / _count;
    floor ((_angle + 360 + _step / 2) / _step) mod _count
};

private _selection = "";

if (_distance > RADIUS_SPLIT) then {
    // No outer limit, a quick flick in the right direction is enough
    private _ids = GVAR(categories) select GVAR(wheelCategory) select 3;
    _selection = _ids select ([count _ids] call _fnc_slice);
};

if (_distance > RADIUS_CENTER && {_distance <= RADIUS_SPLIT}) then {
    private _category = [count GVAR(categories)] call _fnc_slice;
    GVAR(wheelHover) params ["_hovered", "_since"];
    if (_category != _hovered) then {
        _since = diag_tickTime;
        GVAR(wheelHover) = [_category, _since];
    };
    if (_category != GVAR(wheelCategory) && {diag_tickTime - _since >= CATEGORY_DWELL}) then {
        GVAR(wheelHover) set [1, 1e39];
        [_category] call FUNC(setCategory);
    };
} else {
    GVAR(wheelHover) = [-1, 0];
};

if (_selection != GVAR(wheelSelection)) then {
    [_selection] call FUNC(selectSignal);
};
