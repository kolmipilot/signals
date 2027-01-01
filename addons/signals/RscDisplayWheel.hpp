// Empty on purpose, the controls are created by fnc_openWheel and fnc_setCategory
class GVAR(RscDisplayWheel) {
    idd = -1;
    movingEnable = 0;
    enableSimulation = 1;
    onUnload = QUOTE(call FUNC(onWheelUnload));
    class controlsBackground {};
    class controls {};
    class objects {};
};
