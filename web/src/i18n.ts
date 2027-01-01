import type { Lang, Problem } from './model';

const en = {
  title: 'Signal wheel editor', subtitle: "for the Arma 3 mod kolmipilot's hand signals",
  startFrom: 'Start from', empty: 'Empty wheel', import: 'Load code', undo: 'Undo', redo: 'Redo',
  structure: 'Menu', mainMenu: 'Main menu', addAction: 'Action', addMenu: 'Submenu', addHere: 'Add to this submenu',
  dragHint: 'Drag to change the order, also on the wheel.',
  nothing: 'Nothing here yet. Add an action or a submenu.',
  select: 'Select a slice to edit it.', action: 'Action', submenu: 'Submenu',
  name: 'Name', icon: 'Icon', changeIcon: 'Change', resetIcon: 'Default', signal: 'Signal', ownAction: 'Own action', changeSignal: 'Change',
  gesture: 'Gesture', gestureDefault: 'Same as the signal', gestureNone: 'None', gestureOther: 'Other (class name)',
  gestureClass: 'Class of a gesture or animation', gestureHelp: 'Any gesture, or a full body animation from CfgMovesMaleSdr. Also from other mods.',
  message: 'Message for others', messageHelp: 'Players in range see it with your name.', messageShow: 'Show a message', advanced: 'Advanced',
  iconPath: 'Own icon (.paa path)', iconPathHelp: 'From the mission, e.g. images\\icon.paa, or from another mod. Not shown here, only in the game.',
  script: 'Own script (SQF)', scriptHelp: '_this is [unit, signal]. sleep is allowed.', where: 'Runs for',
  where0: 'The player who signals', where1: 'Every player in range', where2: 'The server',
  duplicate: 'Duplicate', remove: 'Delete', moveUp: 'Move back', moveDown: 'Move forward', toMain: 'Move to the main menu', toMenu: 'Move to a submenu',
  code: 'Code for the Eden module', copy: 'Copy code', copied: 'Copied', copyFailed: 'Copying was blocked. Select the code and press Ctrl+C.',
  howTo: 'In Eden place the module Systems (F5) > Hand Signals > Signal Wheel, set the wheel to Custom and paste the code.',
  wheelName: 'Wheel name', wheelNamePlaceholder: 'My wheel',
  pickTitle: 'Add signals', pickOne: 'Choose a signal', pickHelp: 'Click to add, you can pick several.', iconTitle: 'Choose an icon', search: 'Search',
  iconsUniversal: 'Universal', iconsSignals: 'Signals', iconsCategories: 'Categories', noResults: 'Nothing found.',
  close: 'Close', done: 'Done', cancel: 'Cancel', load: 'Load', importTitle: 'Load code', importHelp: 'Paste a code from here or from the module to keep editing it.',
  errFormat: 'This code is damaged or incomplete.', errVersion: 'This code was made for a newer version of the editor. Reload the page.',
  replaceConfirm: 'This replaces your current wheel. You can undo it.', full: 'Full, 10 is the limit', newMenu: 'New menu', newAction: 'New action',
  language: 'Language', previewHint: 'Hover to try it out, click to edit.', emptyRing: 'Add actions', source: 'Source code',
};
const pl: typeof en = {
  title: 'Edytor koła sygnałów', subtitle: "do moda Arma 3 kolmipilot's hand signals",
  startFrom: 'Zacznij od', empty: 'Puste koło', import: 'Wczytaj kod', undo: 'Cofnij', redo: 'Ponów',
  structure: 'Menu', mainMenu: 'Menu główne', addAction: 'Akcja', addMenu: 'Podmenu', addHere: 'Dodaj do tego podmenu',
  dragHint: 'Przeciągnij, aby zmienić kolejność, także na kole.',
  nothing: 'Jeszcze nic tu nie ma. Dodaj akcję albo podmenu.',
  select: 'Wybierz pole na kole, aby je edytować.', action: 'Akcja', submenu: 'Podmenu',
  name: 'Nazwa', icon: 'Ikona', changeIcon: 'Zmień', resetIcon: 'Domyślna', signal: 'Sygnał', ownAction: 'Własna akcja', changeSignal: 'Zmień',
  gesture: 'Animacja', gestureDefault: 'Taka jak w sygnale', gestureNone: 'Brak', gestureOther: 'Inna (nazwa klasy)',
  gestureClass: 'Klasa gestu lub animacji', gestureHelp: 'Dowolny gest albo animacja całego ciała z CfgMovesMaleSdr. Może być z innego moda.',
  message: 'Komunikat dla innych', messageHelp: 'Gracze w zasięgu zobaczą go razem z Twoją nazwą.', messageShow: 'Pokaż komunikat', advanced: 'Zaawansowane',
  iconPath: 'Własna ikona (ścieżka .paa)', iconPathHelp: 'Z misji, np. images\\ikona.paa, albo z innego moda. Widać ją dopiero w grze.',
  script: 'Własny skrypt (SQF)', scriptHelp: '_this to [jednostka, sygnał]. Można używać sleep.', where: 'Uruchom u',
  where0: 'Gracza, który daje sygnał', where1: 'Każdego gracza w zasięgu', where2: 'Serwera',
  duplicate: 'Powiel', remove: 'Usuń', moveUp: 'Przesuń wstecz', moveDown: 'Przesuń dalej', toMain: 'Przenieś do menu głównego', toMenu: 'Przenieś do podmenu',
  code: 'Kod do modułu w Edenie', copy: 'Kopiuj kod', copied: 'Skopiowano', copyFailed: 'Kopiowanie zablokowane. Zaznacz kod i naciśnij Ctrl+C.',
  howTo: 'W Edenie postaw moduł Systemy (F5) > Sygnały ręczne > Koło sygnałów, wybierz koło Własne i wklej kod.',
  wheelName: 'Nazwa koła', wheelNamePlaceholder: 'Moje koło',
  pickTitle: 'Dodaj sygnały', pickOne: 'Wybierz sygnał', pickHelp: 'Kliknij, aby dodać. Możesz wybrać kilka.', iconTitle: 'Wybierz ikonę', search: 'Szukaj',
  iconsUniversal: 'Uniwersalne', iconsSignals: 'Sygnały', iconsCategories: 'Kategorie', noResults: 'Nic nie znaleziono.',
  close: 'Zamknij', done: 'Gotowe', cancel: 'Anuluj', load: 'Wczytaj', importTitle: 'Wczytaj kod', importHelp: 'Wklej kod stąd albo z modułu, aby dalej go edytować.',
  errFormat: 'Ten kod jest uszkodzony lub niepełny.', errVersion: 'Ten kod powstał w nowszej wersji edytora. Odśwież stronę.',
  replaceConfirm: 'To zastąpi obecne koło. Możesz to cofnąć.', full: 'Pełne, limit to 10', newMenu: 'Nowe menu', newAction: 'Nowa akcja',
  language: 'Język', previewHint: 'Najedź, aby wypróbować, kliknij, aby edytować.', emptyRing: 'Dodaj akcje', source: 'Kod źródłowy',
};
export const strings: Record<Lang, typeof en> = { en, pl };
export type Strings = typeof en;

export const problemText: Record<Lang, Record<Problem, string>> = {
  en: {
    noEntries: 'The main menu is empty.', tooMany: 'The main menu has more than 10 entries.',
    emptyMenu: 'has no actions.', fullMenu: 'has more than 10 actions.', noName: 'An action or submenu has no name.',
  },
  pl: {
    noEntries: 'Menu główne jest puste.', tooMany: 'Menu główne ma więcej niż 10 pozycji.',
    emptyMenu: 'nie ma żadnej akcji.', fullMenu: 'ma więcej niż 10 akcji.', noName: 'Jedna z akcji lub podmenu nie ma nazwy.',
  },
};

/** Checked in the game: CfgMovesBasic >> ManActions */
export const gestures: { id: string; en: string; pl: string }[] = [
  { id: 'ace_gestures_hold', en: 'Hold (open hand up)', pl: 'Stój (otwarta dłoń w górze)' },
  { id: 'ace_gestures_freeze', en: 'Freeze (fist up)', pl: 'Zamarcie (pięść w górze)' },
  { id: 'ace_gestures_forward', en: 'Forward', pl: 'Naprzód' },
  { id: 'ace_gestures_point', en: 'Point', pl: 'Wskazanie' },
  { id: 'ace_gestures_regroup', en: 'Regroup', pl: 'Zbiórka' },
  { id: 'ace_gestures_cover', en: 'Take cover', pl: 'Do osłony' },
  { id: 'ace_gestures_engage', en: 'Engage', pl: 'Atakuj' },
  { id: 'ace_gestures_warning', en: 'Warning', pl: 'Ostrzeżenie' },
  { id: 'gestureHi', en: 'Wave', pl: 'Machanie' },
  { id: 'gestureHiB', en: 'Wave 2', pl: 'Machanie 2' },
  { id: 'gestureHiC', en: 'Wave 3', pl: 'Machanie 3' },
  { id: 'gestureYes', en: 'Yes', pl: 'Tak' },
  { id: 'gestureNo', en: 'No', pl: 'Nie' },
  { id: 'gestureNod', en: 'Nod', pl: 'Kiwnięcie głową' },
  { id: 'gestureFollow', en: 'Follow', pl: 'Za mną' },
  { id: 'gestureGo', en: 'Go', pl: 'Ruszaj' },
  { id: 'gestureGoB', en: 'Go 2', pl: 'Ruszaj 2' },
  { id: 'gestureAdvance', en: 'Advance', pl: 'Naprzód 2' },
  { id: 'gestureUp', en: 'Up', pl: 'W górę' },
  { id: 'gesturePoint', en: 'Point 2', pl: 'Wskazanie 2' },
  { id: 'gestureAttack', en: 'Attack', pl: 'Do ataku' },
  { id: 'gestureCover', en: 'Cover 2', pl: 'Do osłony 2' },
  { id: 'gestureFreeze', en: 'Freeze 2', pl: 'Zamarcie 2' },
  { id: 'gestureCeaseFire', en: 'Cease fire', pl: 'Wstrzymaj ogień' },
  { id: 'Salute', en: 'Salute', pl: 'Salutowanie' },
];

/** Search words and names of the universal icons */
export const iconNames: Record<string, [string, string]> = {
  IconAmmo: ['Ammo', 'Amunicja'], IconArrowDown: ['Arrow down', 'Strzałka w dół'], IconArrowLeft: ['Arrow left', 'Strzałka w lewo'],
  IconArrowRight: ['Arrow right', 'Strzałka w prawo'], IconArrowUp: ['Arrow up', 'Strzałka w górę'], IconBinoculars: ['Binoculars', 'Lornetka'],
  IconBoat: ['Boat', 'Łódź'], IconCar: ['Car', 'Samochód'], IconChat: ['Chat', 'Rozmowa'], IconCheck: ['Check', 'Zatwierdź'],
  IconClock: ['Clock', 'Zegar'], IconCross: ['Cross', 'Krzyżyk'], IconDoor: ['Door', 'Drzwi'], IconDrone: ['Drone', 'Dron'], IconEye: ['Eye', 'Oko'],
  IconFire: ['Fire', 'Ogień'], IconFlag: ['Flag', 'Flaga'], IconFuel: ['Fuel', 'Paliwo'], IconGear: ['Gear', 'Zębatka'],
  IconGrenade: ['Grenade', 'Granat'], IconGroup: ['Group', 'Grupa'], IconHelicopter: ['Helicopter', 'Śmigłowiec'], IconHouse: ['House', 'Budynek'],
  IconKey: ['Key', 'Klucz'], IconLight: ['Light', 'Światło'], IconLock: ['Lock', 'Kłódka'], IconMedical: ['Medical', 'Medyk'], IconMine: ['Mine', 'Mina'],
  IconParachute: ['Parachute', 'Spadochron'], IconPin: ['Pin', 'Pinezka'], IconPlane: ['Plane', 'Samolot'], IconQuestion: ['Question', 'Pytanie'],
  IconRadio: ['Radio', 'Radio'], IconSkull: ['Skull', 'Czaszka'], IconStar: ['Star', 'Gwiazda'], IconStop: ['Stop', 'Stop'], IconTank: ['Tank', 'Czołg'],
  IconTruck: ['Truck', 'Ciężarówka'], IconWarning: ['Warning', 'Uwaga'], IconWheel: ['Wheel', 'Koło'], IconWrench: ['Wrench', 'Naprawa'],
};
