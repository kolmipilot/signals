#include "../script_component.hpp"

[QGVAR(runScript), LINKFUNC(runScript)] call CBA_fnc_addEventHandler;

if (!hasInterface) exitWith {};

[QGVAR(showSignal), LINKFUNC(showSignal)] call CBA_fnc_addEventHandler;
