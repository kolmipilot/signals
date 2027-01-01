// Radii relative to the wheel radius. Keep in sync with R in tools/icons/generate.mjs
#define RADIUS_CENTER 0.20
#define RADIUS_SPLIT 0.48
#define RADIUS_INNER_ICON 0.345
#define RADIUS_OUTER_ICON 0.735

// Holding the key shorter than this keeps the wheel open and waits for a click
#define TAP_TIME 0.2
// Time on another inner slice before the category changes, so crossing the ring does not switch it by accident
#define CATEGORY_DWELL 0.12

#define COLOR_SLICE [0.07, 0.08, 0.07, 0.85]
#define COLOR_CENTER [0.04, 0.05, 0.04, 0.85]
#define COLOR_RIM [0.85, 0.87, 0.82, 0.55]
#define COLOR_ICON_IDLE [1, 1, 1, 0.9]
#define COLOR_ICON_ACTIVE [1, 1, 1, 1]

// Displays can not be stored in the mission namespace
#define WHEEL_DISPLAY (uiNamespace getVariable [QGVAR(wheelDisplay), displayNull])

// Single ring, used without submenus
#define RADIUS_SINGLE_ICON 0.63
