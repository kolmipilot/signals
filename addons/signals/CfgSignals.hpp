// Single source of truth for all signals: the wheel, the ACE menu, the keybinds and the messages are built from this.
//
// A category is one slice of the inner ring, its signals[] are the slices of the outer ring, clockwise from the top.
// A ring can have 1 to 10 slices, there is a set of textures for every size (tools/icons/generate.mjs).
// Which categories are on the wheel is set in CfgPresets.hpp or by the Eden module.
// keybinds = 1 registers a (by default unbound) CBA keybind for every signal of the category.
// gestures[]: one is picked at random. "ace_gestures_..." are the ACE ones, everything else is vanilla.

class GVAR(categories) {
    class Movement {
        displayName = CSTRING(category_Movement);
        icon = QPATHTOF(img\CategoryMovement.paa);
        keybinds = 1;
        signals[] = {"Advance", "FollowMe", "MoveRight", "Mount", "MoveBackward", "Dismount", "MoveLeft", "Rally"};
    };
    class Combat {
        displayName = CSTRING(category_Combat);
        icon = QPATHTOF(img\CategoryCombat.paa);
        keybinds = 1;
        signals[] = {"EnemySpotted", "ContactRight", "Engage", "CeaseFire", "Attack", "ContactLeft"};
    };
    class Security {
        displayName = CSTRING(category_Security);
        icon = QPATHTOF(img\CategorySecurity.paa);
        keybinds = 1;
        signals[] = {"Hold", "Freeze", "TakeCover", "Silence", "Disperse", "Listen", "Look", "AllClear"};
    };
    class Formations {
        displayName = CSTRING(category_Formations);
        icon = QPATHTOF(img\CategoryFormations.paa);
        keybinds = 0;
        messageFormat = CSTRING(message_Formation);
        signals[] = {"Wedge", "EchelonR", "Line", "Herringbone", "Column", "StaggeredColumn", "Vee", "EchelonL"};
    };
    class Call {
        displayName = CSTRING(category_Call);
        icon = QPATHTOF(img\CategoryCall.paa);
        keybinds = 0;
        signals[] = {"MedicForward", "RTOForward", "PLForward", "PSgtForward"};
    };
    class Replies {
        displayName = CSTRING(category_Replies);
        icon = QPATHTOF(img\CategoryReplies.paa);
        keybinds = 1;
        signals[] = {"Affirmative", "SayAgain", "Negative", "Ready"};
    };
    class Numbers {
        displayName = CSTRING(category_Numbers);
        icon = QPATHTOF(img\CategoryNumbers.paa);
        keybinds = 0;
        signals[] = {"NumberOne", "NumberTwo", "NumberThree", "NumberFour", "NumberFive", "NumberSix", "NumberSeven", "NumberEight", "NumberNine", "NumberZero"};
    };
};

class GVAR(signals) {
    // --- Movement ---
    class Advance {
        displayName = CSTRING(signal_Advance);
        icon = QPATHTOF(img\MoveAdvance.paa);
        gestures[] = {"gestureAdvance"};
    };
    class FollowMe {
        displayName = CSTRING(signal_FollowMe);
        icon = QPATHTOF(img\SignalFollow.paa);
        gestures[] = {"gestureFollow"};
    };
    class MoveRight {
        displayName = CSTRING(signal_MoveRight);
        icon = QPATHTOF(img\MoveRight.paa);
        gestures[] = {"gestureGo", "gestureGoB"};
    };
    class Mount {
        displayName = CSTRING(signal_Mount);
        icon = QPATHTOF(img\MoveMount.paa);
        gestures[] = {"gestureUp"};
    };
    class MoveBackward {
        displayName = CSTRING(signal_MoveBackward);
        icon = QPATHTOF(img\MoveBackward.paa);
        gestures[] = {"gestureGo", "gestureGoB"};
    };
    class Dismount {
        displayName = CSTRING(signal_Dismount);
        icon = QPATHTOF(img\MoveDismount.paa);
        gestures[] = {"gestureGo", "gestureGoB"};
    };
    class MoveLeft {
        displayName = CSTRING(signal_MoveLeft);
        icon = QPATHTOF(img\MoveLeft.paa);
        gestures[] = {"gestureGo", "gestureGoB"};
    };
    class Rally {
        displayName = CSTRING(signal_Rally);
        icon = QPATHTOF(img\SignalRally.paa);
        gestures[] = {"ace_gestures_regroup"};
    };
    // --- Combat ---
    class EnemySpotted {
        displayName = CSTRING(signal_EnemySpotted);
        icon = QPATHTOF(img\SignalEnemySpotted.paa);
        gestures[] = {"ace_gestures_point"};
    };
    class ContactRight {
        displayName = CSTRING(signal_ContactRight);
        icon = QPATHTOF(img\ContactRight.paa);
        gestures[] = {"ace_gestures_point"};
    };
    class Engage {
        displayName = CSTRING(signal_Engage);
        icon = QPATHTOF(img\SignalEngage.paa);
        gestures[] = {"ace_gestures_engage"};
    };
    class CeaseFire {
        displayName = CSTRING(signal_CeaseFire);
        icon = QPATHTOF(img\SignalHoldFire.paa);
        gestures[] = {"gestureCeaseFire"};
    };
    class Attack {
        displayName = CSTRING(signal_Attack);
        icon = QPATHTOF(img\SignalAttack.paa);
        gestures[] = {"gestureGo", "gestureGoB"};
    };
    class ContactLeft {
        displayName = CSTRING(signal_ContactLeft);
        icon = QPATHTOF(img\ContactLeft.paa);
        gestures[] = {"ace_gestures_point"};
    };
    // --- Security ---
    class Hold {
        displayName = CSTRING(signal_Hold);
        icon = QPATHTOF(img\SignalHalt.paa);
        gestures[] = {"ace_gestures_hold"};
    };
    class Freeze {
        displayName = CSTRING(signal_Freeze);
        icon = QPATHTOF(img\SignalFreeze.paa);
        gestures[] = {"ace_gestures_freeze"};
    };
    class TakeCover {
        displayName = CSTRING(signal_TakeCover);
        icon = QPATHTOF(img\SignalTakeCover.paa);
        gestures[] = {"ace_gestures_cover"};
    };
    class Silence {
        displayName = CSTRING(signal_Silence);
        icon = QPATHTOF(img\SignalSilence.paa);
        gestures[] = {};
    };
    class Disperse {
        displayName = CSTRING(signal_Disperse);
        icon = QPATHTOF(img\SignalDisperse.paa);
        gestures[] = {};
    };
    class Listen {
        displayName = CSTRING(signal_Listen);
        icon = QPATHTOF(img\SignalListen.paa);
        gestures[] = {};
    };
    class Look {
        displayName = CSTRING(signal_Look);
        icon = QPATHTOF(img\SignalLook.paa);
        gestures[] = {"ace_gestures_point"};
    };
    class AllClear {
        displayName = CSTRING(signal_AllClear);
        icon = QPATHTOF(img\SignalAllClear.paa);
        gestures[] = {};
    };
    // --- Formations ---
    class Wedge {
        displayName = CSTRING(signal_Wedge);
        icon = QPATHTOF(img\FormationWedge.paa);
        gestures[] = {};
    };
    class EchelonR {
        displayName = CSTRING(signal_EchelonR);
        icon = QPATHTOF(img\FormationEchelonR.paa);
        gestures[] = {};
    };
    class Line {
        displayName = CSTRING(signal_Line);
        icon = QPATHTOF(img\FormationLine.paa);
        gestures[] = {};
    };
    class Herringbone {
        displayName = CSTRING(signal_Herringbone);
        icon = QPATHTOF(img\FormationHerringbone.paa);
        gestures[] = {};
    };
    class Column {
        displayName = CSTRING(signal_Column);
        icon = QPATHTOF(img\FormationColumn.paa);
        gestures[] = {};
    };
    class StaggeredColumn {
        displayName = CSTRING(signal_StaggeredColumn);
        icon = QPATHTOF(img\FormationStaggeredColumn.paa);
        gestures[] = {};
    };
    class Vee {
        displayName = CSTRING(signal_Vee);
        icon = QPATHTOF(img\FormationVee.paa);
        gestures[] = {};
    };
    class EchelonL {
        displayName = CSTRING(signal_EchelonL);
        icon = QPATHTOF(img\FormationEchelonL.paa);
        gestures[] = {};
    };
    // --- Call Forward ---
    class MedicForward {
        displayName = CSTRING(signal_MedicForward);
        icon = QPATHTOF(img\MedicForward.paa);
        gestures[] = {};
    };
    class RTOForward {
        displayName = CSTRING(signal_RTOForward);
        icon = QPATHTOF(img\RTOForward.paa);
        gestures[] = {};
    };
    class PLForward {
        displayName = CSTRING(signal_PLForward);
        icon = QPATHTOF(img\PLForward.paa);
        gestures[] = {};
    };
    class PSgtForward {
        displayName = CSTRING(signal_PSgtForward);
        icon = QPATHTOF(img\PSgtForward.paa);
        gestures[] = {};
    };
    // --- Replies ---
    class Affirmative {
        displayName = CSTRING(signal_Affirmative);
        icon = QPATHTOF(img\ReplyAffirmative.paa);
        gestures[] = {"gestureYes"};
    };
    class SayAgain {
        displayName = CSTRING(signal_SayAgain);
        icon = QPATHTOF(img\ReplySayAgain.paa);
        gestures[] = {};
    };
    class Negative {
        displayName = CSTRING(signal_Negative);
        icon = QPATHTOF(img\ReplyNegative.paa);
        gestures[] = {"gestureNo"};
    };
    class Ready {
        displayName = CSTRING(signal_Ready);
        icon = QPATHTOF(img\ReplyReady.paa);
        gestures[] = {"gestureHi"};
    };
    // --- Numbers ---
    class NumberOne {
        displayName = CSTRING(signal_NumberOne);
        icon = QPATHTOF(img\NumberOne.paa);
        gestures[] = {};
    };
    class NumberTwo {
        displayName = CSTRING(signal_NumberTwo);
        icon = QPATHTOF(img\NumberTwo.paa);
        gestures[] = {};
    };
    class NumberThree {
        displayName = CSTRING(signal_NumberThree);
        icon = QPATHTOF(img\NumberThree.paa);
        gestures[] = {};
    };
    class NumberFour {
        displayName = CSTRING(signal_NumberFour);
        icon = QPATHTOF(img\NumberFour.paa);
        gestures[] = {};
    };
    class NumberFive {
        displayName = CSTRING(signal_NumberFive);
        icon = QPATHTOF(img\NumberFive.paa);
        gestures[] = {};
    };
    class NumberSix {
        displayName = CSTRING(signal_NumberSix);
        icon = QPATHTOF(img\NumberSix.paa);
        gestures[] = {};
    };
    class NumberSeven {
        displayName = CSTRING(signal_NumberSeven);
        icon = QPATHTOF(img\NumberSeven.paa);
        gestures[] = {};
    };
    class NumberEight {
        displayName = CSTRING(signal_NumberEight);
        icon = QPATHTOF(img\NumberEight.paa);
        gestures[] = {};
    };
    class NumberNine {
        displayName = CSTRING(signal_NumberNine);
        icon = QPATHTOF(img\NumberNine.paa);
        gestures[] = {};
    };
    class NumberZero {
        displayName = CSTRING(signal_NumberZero);
        icon = QPATHTOF(img\NumberZero.paa);
        gestures[] = {};
    };
};
