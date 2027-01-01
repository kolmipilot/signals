// Ready-made wheels for the Eden module. items[] uses the same format as the code of the web editor, see docs/wheel-code.md.
//   {"m", category id, name, icon, {actions}}    submenu. Empty or missing fields come from CfgSignals.hpp, without actions it gets all signals of the category
//   {"a", signal id, name, icon, gesture, message, script, where}    action

class GVAR(presets) {
    class Default {
        displayName = CSTRING(preset_Default);
        items[] = {{"m", "Movement"}, {"m", "Combat"}, {"m", "Security"}, {"m", "Formations"}, {"m", "Call"}, {"m", "Replies"}, {"m", "Numbers"}};
    };
    // Without a submenu the wheel has one ring with big slices
    class Simple {
        displayName = CSTRING(preset_Simple);
        items[] = {{"a", "Advance"}, {"a", "FollowMe"}, {"a", "EnemySpotted"}, {"a", "TakeCover"}, {"a", "Hold"}, {"a", "Rally"}, {"a", "Negative"}, {"a", "Affirmative"}};
    };
    // Same signals in the same order as the gesture menu of SOG Prairie Fire (module "Wheel Menu: Gesture - Standard")
    class Sog {
        displayName = CSTRING(preset_Sog);
        items[] = {{"a", "SogRegroup"}, {"a", "SogAttack"}, {"a", "SogMoveRight"}, {"a", "SogEnemySpotted"}, {"a", "SogTrap"}, {"a", "SogFreeze"}, {"a", "SogGetDown"}, {"a", "SogMoveOut"}, {"a", "SogMoveLeft"}, {"a", "SogCover"}};
    };
};
