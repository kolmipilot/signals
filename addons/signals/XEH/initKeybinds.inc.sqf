#include "\x\kolmi\addons\main\data\hpp\defineDIKCodes.hpp"

[
    LSTRING(set_cat_main), QGVAR(wheel),
    [LLSTRING(wheel), LLSTRING(wheel_desc)],
    {call FUNC(openWheel)},
    {call FUNC(releaseWheel)},
    [DIK_GRAVE, [false, false, false]]
] call CBA_fnc_addKeybind;

// One keybind per signal, unbound by default
{
    _x params ["", "", "", "_ids", "_hasKeybinds"];
    if (_hasKeybinds) then {
        {
            private _name = GVAR(signals) get _x select 0;
            [
                LSTRING(set_cat_main), QGVAR(Signal_) + _x,
                [_name, format [LLSTRING(keybind_desc), _name]],
                compile format ["[ACE_player, '%1'] call %2", _x, QFUNC(sendSignal)],
                {}
            ] call CBA_fnc_addKeybind;
        } forEach _ids;
    };
} forEach GVAR(categories);

// Kept so existing bindings from 1.1 still work
[
    LSTRING(set_cat_main), QGVAR(Signal_Stop),
    [LLSTRING(signal_Stop), LLSTRING(signal_Stop)],
    {[ACE_player, "Hold"] call FUNC(sendSignal)},
    {}
] call CBA_fnc_addKeybind;
