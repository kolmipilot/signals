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

// [ring, slice]. Ring 0: main, 1: submenu
private _slice = [-1, -1];
private _hovered = -1;

if (_distance > RADIUS_CENTER) then {
    private _main = [count GVAR(wheel)] call _fnc_slice;
    if (GVAR(wheelSingle)) exitWith {_slice = [0, _main]};

    if (_distance <= RADIUS_SPLIT) exitWith {
        _hovered = _main;
        if (GVAR(wheel) select _main select 2 isEqualTo []) then {_slice = [0, _main]};
    };

    // No outer limit, a quick flick in the right direction is enough
    private _ids = GVAR(wheel) select GVAR(wheelCategory) select 2;
    _slice = if (_ids isEqualTo []) then {
        [0, GVAR(wheelCategory)] // an action of the main ring has no outer ring, moving further out keeps it selected
    } else {
        [1, [count _ids] call _fnc_slice]
    };
};

if (_hovered >= 0) then {
    GVAR(wheelHover) params ["_last", "_since"];
    if (_hovered != _last) then {
        _since = diag_tickTime;
        GVAR(wheelHover) = [_hovered, _since];
    };
    if (_hovered != GVAR(wheelCategory) && {diag_tickTime - _since >= CATEGORY_DWELL}) then {
        GVAR(wheelHover) set [1, 1e39];
        [_hovered] call FUNC(setCategory);
    };
} else {
    GVAR(wheelHover) = [-1, 0];
};

if (_slice isNotEqualTo GVAR(wheelSlice)) then {
    _slice call FUNC(selectSignal);
};
