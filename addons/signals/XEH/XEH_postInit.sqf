#include "../script_component.hpp"

if (!hasInterface) exitWith {};

[QGVAR(showSignal), LINKFUNC(showSignal)] call CBA_fnc_addEventHandler;
