#define COMPONENT signals


// This is being used for the Addon's Name and can be "My Addon Template Framework"
#define COMPONENT_BEAUTIFIED signals


// Code of the web editor
#define WHEEL_EDITOR_URL "https://kolmipilot.github.io/signals/"
#define WHEEL_CODE_VERSION 1
#define MAX_ENTRIES 10
// Nested arrays in the code: wheel, items, submenu, its actions, action
#define MAX_DEPTH 5
// Where the own script of a signal runs
#define SCRIPT_LOCAL 0
#define SCRIPT_RECEIVERS 1
#define SCRIPT_SERVER 2

#define GUI_GRID_X	(0)
#define GUI_GRID_Y	(0)
#define GUI_GRID_W	(0.025)
#define GUI_GRID_H	(0.04)
#define GUI_GRID_WAbs	(1)
#define GUI_GRID_HAbs	(1)

#include "\x\kolmi\addons\main\script_mod.hpp"
#include "\x\kolmi\addons\main\script_macros.hpp"
