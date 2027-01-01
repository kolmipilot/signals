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

    class Logic;
    class Module_F: Logic {
        class AttributesBase {
            class Combo;
            class ModuleDescription;
        };
        class ModuleDescription;
    };
    class GVAR(module): Module_F {
        author = "kolmipilot";
        scope = 2;
        scopeCurator = 1;
        displayName = CSTRING(module);
        icon = QPATHTOF(img\IconWheel.paa);
        category = QGVAR(modules);
        function = QFUNC(moduleWheel);
        functionPriority = 1;
        isGlobal = 2; // everywhere, also for players who join later
        isTriggerActivated = 0;
        isDisposable = 0;

        class Attributes: AttributesBase {
            class GVAR(preset): Combo {
                property = QGVAR(preset);
                displayName = CSTRING(module_preset);
                tooltip = CSTRING(module_preset_desc);
                typeName = "STRING";
                expression = QUOTE(_this setVariable [ARR_3(QQGVAR(preset),_value,true)]);
                defaultValue = """Default""";
                class Values {
                    class Default {
                        name = CSTRING(preset_Default);
                        value = "Default";
                        default = 1;
                    };
                    class Simple {
                        name = CSTRING(preset_Simple);
                        value = "Simple";
                    };
                    class Sog {
                        name = CSTRING(preset_Sog);
                        value = "Sog";
                    };
                    class Custom {
                        name = CSTRING(preset_Custom);
                        value = "Custom";
                    };
                };
            };
            class GVAR(editor) {
                control = QGVAR(editorLink);
                property = QGVAR(editor);
                displayName = CSTRING(module_editor);
                expression = "";
                defaultValue = "0";
            };
            class GVAR(code) {
                control = "EditMulti5";
                property = QGVAR(code);
                displayName = CSTRING(module_code);
                tooltip = CSTRING(module_code_desc);
                typeName = "STRING";
                expression = QUOTE(_this setVariable [ARR_3(QQGVAR(code),_value,true)]);
                defaultValue = """""";
            };
            class ModuleDescription: ModuleDescription {};
        };
        class ModuleDescription: ModuleDescription {
            description = CSTRING(module_desc);
        };
    };
};
