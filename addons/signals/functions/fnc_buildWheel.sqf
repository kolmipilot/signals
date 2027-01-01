#include "../script_component.hpp"
/*
 * Author: kolmipilot
 * Turns wheel items into the entries shown by the wheel and the ACE menu. Does not change the current wheel.
 *
 * Arguments:
 * 0: Items, see CfgPresets.hpp <ARRAY>
 *
 * Return Value:
 * [entries, own signals], or a localized error message <ARRAY or STRING>
 *   entry: [name, icon, signal ids of the submenu, signal id of the action]
 *   own signals: signal id -> same values as in GVAR(signals)
 *
 * Example:
 * [[["m", "Movement"], ["a", "Wedge"]]] call kolmi_signals_fnc_buildWheel;
 *
 * Public: No
 */

params ["_items"];

private _error = "";
private _signals = createHashMap;

// The web editor escapes these, so the code stays on one line and has no quotes inside of texts
private _fnc_unescape = {
    params ["_text"];
    {
        _text = [_text, _x select 0, _x select 1] call CBA_fnc_replace;
    } forEach [["%22", """"], ["%0A", endl], ["%25", "%"]];
    _text
};

// Names and messages end up in structured text
private _fnc_escapeXML = {
    params ["_text"];
    {
        _text = [_text, _x select 0, _x select 1] call CBA_fnc_replace;
    } forEach [["&", "&amp;"], ["<", "&lt;"], [">", "&gt;"]];
    _text
};

// compile does not know comments, texts are kept
private _fnc_stripComments = {
    params ["_script"];
    _script regexReplace ["(""[^""]*""|'[^']*')|//[^\r\n]*|/\*[\s\S]*?\*//g", "$1"]
};

private _fnc_icon = {
    params ["_icon", "_default"];
    if (_icon == "") exitWith {_default};

    // Only a name: icon of this mod
    private _isPath = "\" in _icon || {"/" in _icon} || {"." in _icon};
    private _path = if (_isPath) then {_icon} else {format [QPATHTOF(img\%1.paa), _icon]};
    if (fileExists _path) exitWith {_path};
    if (_isPath && {fileExists getMissionPath _path}) exitWith {getMissionPath _path};

    WARNING_1("Icon not found [%1]",_icon);
    _default
};

// Gestures of a mod or DLC which is not loaded: the ones of the signal
private _fnc_gestures = {
    params ["_gesture", "_default"];
    if (
        isText (configFile >> "CfgMovesBasic" >> "ManActions" >> _gesture)
        || {isClass (configFile >> "CfgGesturesMale" >> "States" >> _gesture)}
        || {isClass (configFile >> "CfgMovesMaleSdr" >> "States" >> _gesture)}
    ) exitWith {[_gesture]};

    WARNING_1("Gesture not found [%1]",_gesture);
    _default
};

private _fnc_valid = {
    params ["_entry", "_strings"];
    _entry isEqualType [] && {(_entry select [0, _strings]) findIf {!(_x isEqualType "")} == -1}
};

// Returns the signal id
private _fnc_action = {
    params ["_entry", "_customId"];
    if !([_entry, 7] call _fnc_valid) exitWith {_error = LLSTRING(error_format); ""};

    private _fields = (_entry select [1, 6]) apply {[_x] call _fnc_unescape};
    _fields params [["_id", ""], ["_name", ""], ["_icon", ""], ["_gesture", ""], ["_message", ""], ["_script", ""]];
    private _isSignal = _id in GVAR(signals);
    if (_id != "" && {!_isSignal}) then {
        WARNING_1("Unknown signal in the wheel [%1]",_id); // e.g. made for a newer version of the mod
    };

    if (_isSignal && {_name + _icon + _gesture + _message + _script == ""}) exitWith {_id};

    private _base = if (_isSignal) then {GVAR(signals) get _id} else {["?", QPATHTOF(img\IconStar.paa), [], ""]};
    _base params ["_baseName", "_baseIcon", "_baseGestures", "_baseMessage"];

    // "-" stands for none
    _message = switch (true) do {
        case (_message == "-"): {""};
        case (_message != ""): {[_message] call _fnc_escapeXML};
        case (_name != ""): {[toUpper _name] call _fnc_escapeXML};
        default {_baseMessage};
    };
    _signals set [_customId, [
        if (_name == "") then {_baseName} else {[_name] call _fnc_escapeXML},
        [_icon, _baseIcon] call _fnc_icon,
        switch (_gesture) do {
            case "": {_baseGestures};
            case "-": {[]};
            default {[_gesture, _baseGestures] call _fnc_gestures};
        },
        _message,
        if (_script == "") then {{}} else {compile ([_script] call _fnc_stripComments)},
        _entry param [7, SCRIPT_LOCAL]
    ]];
    _customId
};

if !(_items isEqualType [] && {count _items >= 1} && {count _items <= MAX_ENTRIES}) exitWith {LLSTRING(error_count)};

private _entries = [];
{
    private _entry = _x;
    private _index = _forEachIndex;
    private _type = if (_entry isEqualType [] && {_entry isNotEqualTo []}) then {_entry select 0} else {""};

    switch (true) do {
        case (_type isEqualTo "a"): {
            private _id = [_entry, format ["custom_%1", _index]] call _fnc_action;
            private _signal = _signals getOrDefault [_id, GVAR(signals) getOrDefault [_id, ["", ""]]];
            _entries pushBack [_signal select 0, _signal select 1, [], _id];
        };
        case (_type isEqualTo "m" && {[_entry, 4] call _fnc_valid}): {
            private _fields = (_entry select [1, 3]) apply {[_x] call _fnc_unescape};
            _fields params [["_id", ""], ["_name", ""], ["_icon", ""]];
            private _category = GVAR(categories) select {_x select 0 == _id} param [0, ["", "?", QPATHTOF(img\IconStar.paa), []]];
            _category params ["", "_baseName", "_baseIcon", "_ids"];

            private _children = _entry param [4, []];
            if (_children isEqualType [] && {_children isNotEqualTo []}) then {
                _ids = [];
                {
                    if !(_x isEqualType [] && {_x param [0, ""] isEqualTo "a"}) exitWith {_error = LLSTRING(error_format)};
                    _ids pushBack ([_x, format ["custom_%1_%2", _index, _forEachIndex]] call _fnc_action);
                } forEach _children;
            };
            if (_error != "") exitWith {};
            if (_ids isEqualTo [] || {count _ids > MAX_ENTRIES}) exitWith {_error = LLSTRING(error_count)};

            _entries pushBack [
                if (_name == "") then {_baseName} else {[_name] call _fnc_escapeXML},
                [_icon, _baseIcon] call _fnc_icon,
                _ids,
                ""
            ];
        };
        default {_error = LLSTRING(error_format)};
    };
    if (_error != "") exitWith {};
} forEach _items;

if (_error != "") exitWith {_error};
[_entries, _signals]
