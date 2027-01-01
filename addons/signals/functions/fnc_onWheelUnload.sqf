#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Resets the wheel state, no matter how the display was closed.
 *
 * Arguments:
 * None
 *
 * Return Value:
 * None
 *
 * Example:
 * call kolmi_signals_fnc_onWheelUnload;
 *
 * Public: No
 */

uiNamespace setVariable [QGVAR(wheelDisplay), displayNull];
GVAR(wheelSelection) = "";

if (GVAR(wheelPFH) >= 0) then {
    [GVAR(wheelPFH)] call CBA_fnc_removePerFrameHandler;
    GVAR(wheelPFH) = -1;
};
