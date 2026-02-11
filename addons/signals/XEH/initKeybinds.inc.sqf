#include "\x\kolmi\addons\main\data\hpp\defineDIKCodes.hpp"

// --- Numbers ---
/*
[
    LSTRING(set_cat_main), QGVAR(Signal_NumberOne),
    ["Number One", "Signal Number One"],
    { ACE_player call FUNC(NumberOne); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberTwo),
    ["Number Two", "Signal Number Two"],
    { ACE_player call FUNC(NumberTwo); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberThree),
    ["Number Three", "Signal Number Three"],
    { ACE_player call FUNC(NumberThree); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberFour),
    ["Number Four", "Signal Number Four"],
    { ACE_player call FUNC(NumberFour); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberFive),
    ["Number Five", "Signal Number Five"],
    { ACE_player call FUNC(NumberFive); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberSix),
    ["Number Six", "Signal Number Six"],
    { ACE_player call FUNC(NumberSix); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberSeven),
    ["Number Seven", "Signal Number Seven"],
    { ACE_player call FUNC(NumberSeven); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberEight),
    ["Number Eight", "Signal Number Eight"],
    { ACE_player call FUNC(NumberEight); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberNine),
    ["Number Nine", "Signal Number Nine"],
    { ACE_player call FUNC(NumberNine); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_NumberZero),
    ["Number Zero", "Signal Number Zero"],
    { ACE_player call FUNC(NumberZero); },
    {}
] call CBA_fnc_addKeybind;
*/
/*
// --- Call Somebody (Forward) ---
[
    LSTRING(set_cat_main), QGVAR(Signal_RTOForward),
    ["RTO Forward", "Signal RTO Forward"],
    { ACE_player call FUNC(RTOForward); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_PLForward),
    ["PL Forward", "Signal PL Forward"],
    { ACE_player call FUNC(PLForward); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_PSgtForward),
    ["PSG Forward", "Signal PSG Forward"],
    { ACE_player call FUNC(PSgtForward); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_MedicForward),
    ["Medic Forward", "Signal Medic Forward"],
    { ACE_player call FUNC(MedicForward); },
    {}
] call CBA_fnc_addKeybind;

*/
// --- Movement ---
[
    LSTRING(set_cat_main), QGVAR(Signal_Stop),
    ["Stop", "Signal Stop"],
    { ACE_player call FUNC(Halt); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_MoveLeft),
    ["Move Left", "Signal Move Left"],
    { ACE_player call FUNC(MoveLeft); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_MoveRight),
    ["Move Right", "Signal Move Right"],
    { ACE_player call FUNC(MoveRight); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_MoveBackward),
    ["Move Backward", "Signal Move Backward"],
    { ACE_player call FUNC(MoveBackward); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Advance),
    ["Advance", "Signal Advance"],
    { ACE_player call FUNC(Advance); [ACE_player, 'gestureAdvance'] call ace_common_fnc_doGesture; },
    {}
] call CBA_fnc_addKeybind;

/*
// --- Formations ---
[
    LSTRING(set_cat_main), QGVAR(Signal_Wedge),
    ["Wedge", "Signal Wedge"],
    { ACE_player call FUNC(Wedge); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Vee),
    ["Vee", "Signal Vee"],
    { ACE_player call FUNC(Vee); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Line),
    ["Line", "Signal Line"],
    { ACE_player call FUNC(Line); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_EchelonL),
    ["Echelon Left", "Signal Echelon Left"],
    { ACE_player call FUNC(EchelonL); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_EchelonR),
    ["Echelon Right", "Signal Echelon Right"],
    { ACE_player call FUNC(EchelonR); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_StaggeredColumn),
    ["Staggered Column", "Signal Staggered Column"],
    { ACE_player call FUNC(StaggeredColumn); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Column),
    ["Column", "Signal Column"],
    { ACE_player call FUNC(Column); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Herringbone),
    ["Herringbone", "Signal Herringbone"],
    { ACE_player call FUNC(Herringbone); },
    {}
] call CBA_fnc_addKeybind;
*/

// --- Basic Signals ---
[
    LSTRING(set_cat_main), QGVAR(Signal_Disperse),
    ["Disperse", "Signal Disperse"],
    { ACE_player call FUNC(Disperse); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Rally),
    ["Rally", "Signal Rally"],
    { ACE_player call FUNC(Rally); "ace_gestures_regroup" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_FollowMe),
    ["Follow Me", "Signal Follow Me"],
    { ACE_player call FUNC(FollowMe); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Attack),
    ["Attack", "Signal Attack"],
    { ACE_player call FUNC(Attack); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Engage),
    ["Engage", "Signal Engage"],
    { ACE_player call FUNC(Engage); "ace_gestures_engage" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_CeaseFire),
    ["Cease Fire", "Signal Cease Fire"],
    { ACE_player call FUNC(HoldFire); },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_EnemySpotted),
    ["Enemy Spotted", "Signal Enemy Spotted"],
    { ACE_player call FUNC(EnemySpotted); "ace_gestures_point" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_TakeCover),
    ["Take Cover", "Signal Take Cover"],
    { ACE_player call FUNC(TakeCover); "ace_gestures_cover" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Hold),
    ["Hold", "Signal Hold"],
    { ACE_player call FUNC(Halt); "ace_gestures_hold" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;

[
    LSTRING(set_cat_main), QGVAR(Signal_Freeze),
    ["Freeze", "Signal Freeze"],
    { ACE_player call FUNC(Freeze); "ace_gestures_freeze" call ace_gestures_fnc_playSignal; },
    {}
] call CBA_fnc_addKeybind;
