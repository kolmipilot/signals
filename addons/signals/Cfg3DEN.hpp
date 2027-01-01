// Grid of the Eden attribute window
#define GRID_W (pixelW * pixelGrid * 0.5)
#define GRID_H (pixelH * pixelGrid * 0.5)

class CfgFactionClasses {
    class NO_CATEGORY;
    class GVAR(modules): NO_CATEGORY {
        displayName = CSTRING(module_category);
    };
};

class ctrlButton;

class Cfg3DEN {
    class Attributes {
        class Default;
        class Title: Default {
            class Controls {
                class Title;
            };
        };
        // Button that opens the web editor in the browser
        class GVAR(editorLink): Title {
            class Controls: Controls {
                class Title: Title {};
                class GVAR(link): ctrlButton {
                    text = CSTRING(module_openEditor);
                    tooltip = WHEEL_EDITOR_URL;
                    url = WHEEL_EDITOR_URL;
                    onLoad = "(_this select 0) ctrlSetURL 'https://kolmipilot.github.io/signals/'"; // same as WHEEL_EDITOR_URL
                    x = QUOTE(48 * GRID_W);
                    w = QUOTE(82 * GRID_W);
                    h = QUOTE(5 * GRID_H);
                };
            };
        };
    };
};
