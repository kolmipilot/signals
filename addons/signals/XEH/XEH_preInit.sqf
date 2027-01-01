#include "../script_component.hpp"

ADDON = false;

PREP_RECOMPILE_START;
#include "XEH_PREP.hpp"
PREP_RECOMPILE_END;

GVAR(actionsCache) = [objNull, []];
GVAR(wheelPFH) = -1;
GVAR(wheelSelection) = "";
GVAR(customSignals) = [];

call FUNC(initSignals);
["Default"] call FUNC(setWheel);

#include "initSettings.inc.sqf"
#include "initKeybinds.inc.sqf"

ADDON = true;
