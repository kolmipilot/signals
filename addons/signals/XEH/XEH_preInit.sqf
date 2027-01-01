#include "../script_component.hpp"

ADDON = false;

PREP_RECOMPILE_START;
#include "XEH_PREP.hpp"
PREP_RECOMPILE_END;

GVAR(actionsCache) = [objNull, []];
GVAR(wheelPFH) = -1;
GVAR(wheelCategory) = 0;
GVAR(wheelSelection) = "";

call FUNC(initSignals);

#include "initSettings.inc.sqf"
#include "initKeybinds.inc.sqf"

ADDON = true;
