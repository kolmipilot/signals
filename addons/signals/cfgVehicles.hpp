class CfgVehicles {
    class Man;
    class CAManBase: Man {
        class ACE_SelfActions {
            class ACE_gestures {
                displayName = CSTRING(menu);
                // Categories and signals come from CfgSignals.hpp
                insertChildren = QUOTE(if (GVAR(enableSignals)) then {_this call FUNC(getActions)} else {[]});

                // The ACE gestures are replaced by the signals above
                class ace_gestures_Advance {
                    condition = "false";
                };
                class ace_gestures_Up {
                    condition = "false";
                };
                class ace_gestures_Forward {
                    condition = "false";
                };
                class ace_gestures_Warning {
                    condition = "false";
                };
                class ace_gestures_Stop {
                    condition = "false";
                };
                class ace_gestures_Regroup {
                    condition = "false";
                };
                class ace_gestures_Follow {
                    condition = "false";
                };
                class ace_gestures_Go {
                    condition = "false";
                };
                class ace_gestures_Engage {
                    condition = "false";
                };
                class ace_gestures_CeaseFire {
                    condition = "false";
                };
                class ace_gestures_Point {
                    condition = "false";
                };
                class ace_gestures_Cover {
                    condition = "false";
                };
                class ace_gestures_Hold {
                    condition = "false";
                };
                class ace_gestures_Freeze {
                    condition = "false";
                };
            };
        };
    };
};
