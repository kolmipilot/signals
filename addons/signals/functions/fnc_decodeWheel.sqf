#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Reads the code of the web editor. The code is data only, it is never compiled as a whole.
 *
 * Arguments:
 * 0: Code <STRING>
 *
 * Return Value:
 * Wheel items, or a localized error message <ARRAY or STRING>
 *
 * Example:
 * ["[""KHS"",1,""My wheel"",[[""a"",""Wedge""]]]"] call kolmi_signals_fnc_decodeWheel;
 *
 * Public: No
 */

params [["_code", "", [""]]];

_code = trim _code;
if (_code == "") exitWith {LLSTRING(error_empty)};

// parseSimpleArray throws a script error on damaged text, so the structure is checked first:
// every text and number becomes 0, then the innermost arrays become 0 until nothing is left
if (_code select [0, 7] != "[""KHS"",") exitWith {LLSTRING(error_format)};
private _structure = _code regexReplace ["(""[^""]*"")+/g", "0"] regexReplace ["-?[0-9]+(\.[0-9]+)?/g", "0"] regexReplace ["\s/g", ""];
for "_i" from 1 to MAX_DEPTH do {
    _structure = _structure regexReplace ["\[(0(,0)*)?\]/g", "0"];
};
if (_structure != "0") exitWith {LLSTRING(error_format)};

private _data = parseSimpleArray _code;
if !(_data isEqualTypeParams ["", 0, "", []]) exitWith {LLSTRING(error_format)};
if (_data select 1 > WHEEL_CODE_VERSION) exitWith {LLSTRING(error_version)};

_data select 3
