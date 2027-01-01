[
    QGVAR(enableSignals),
    "CHECKBOX",
    [LLSTRING(SETTING_STRING_enable), LLSTRING(SETTING_STRING_enable_desc)],
    [LSTRING(set_cat_main)],
    true,
    true
] call CBA_fnc_addSetting;

[
    QGVAR(signalDistance),
    "SLIDER",
    [LLSTRING(SETTING_STRING_DISTANCE), LLSTRING(SETTING_STRING_DISTANCE_DISC)],
    [LSTRING(set_cat_main)],
    [20, 200, 100, 2, false],
    true
] call CBA_fnc_addSetting;

[
    QGVAR(wheelScale),
    "SLIDER",
    [LLSTRING(set_wheelScale), LLSTRING(set_wheelScale_desc)],
    [LSTRING(set_cat_main), LSTRING(set_cat_wheel)],
    [0.4, 1, 0.75, 0, true]
] call CBA_fnc_addSetting;

[
    QGVAR(wheelColor),
    "COLOR",
    [LLSTRING(set_wheelColor), LLSTRING(set_wheelColor_desc)],
    [LSTRING(set_cat_main), LSTRING(set_cat_wheel)],
    [0.76, 0.5, 0.1]
] call CBA_fnc_addSetting;
