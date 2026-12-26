/**
 * @module
 * The rule of the panel: from the API data of a prop to its control, its group and the word that is
 * in force by itself. No component is named here, and nothing here needs Vue or a page, so that
 * another tool can draw the same panel.
 */
import type {
    ApiComponent,
    ApiProp,
    ApiValue,
    PropGroup
} from '../../../../scripts/docs/api/types.ts';
import type { Controls } from '../../../examples/types.ts';

/** The settings of one component, from the `controls` file. */
export type ControlSettings = Controls[string];

/** A component, and its settings. */
export interface Playground {
    component: ApiComponent;
    settings: ControlSettings;
}

/** What stands in the panel for a prop. */
export type ControlKind =
    /** Colour roles, each with a round of its colour. */
    | 'swatches'
    /** The words side by side, one of them chosen. */
    | 'words'
    /** The same words, too many for one line. */
    | 'select'
    /** The words side by side, several of them chosen. */
    | 'checkboxes'
    /** A yes/no with a default. */
    | 'switch'
    /** A yes/no without one: unset, true, false. */
    | 'three'
    | 'text'
    | 'number'
    | 'date'
    /** One control per variable. */
    | 'sliders'
    /** None: the `controls` file says why. */
    | 'reason';

/** One word of a list to choose from. */
export interface Word {
    name: string;
    value: unknown;
    /** Stands for the prop left out. */
    isUnset?: boolean;
    /** In force while the prop is left out. */
    isResting?: boolean;
}

/** css-ui's colour roles. */
export const ROLES: readonly string[] = ['primary', 'secondary', 'success', 'error', 'surface'];

/** What one line of the text column holds, "unset" and the room between the words included. */
const LINE_CHARACTERS = 48;

/** What the room around one word is worth, in characters. */
const WORD_ROOM = 2;

/** The longest meaning of "unset" that is said beside it, `unset: runs`. */
const MEANING_CHARACTERS = 14;

/** A state in the words of css-ui and ARIA: what the reader or the app does to a component. */
const STATE =
    /^(?:active|current|disabled|error|indeterminate|invalid|loading|modelValue|open|over|paused|pressed|readonly|required|status)$/;

/** Attributes of html, and what sets the tag, the language or the keyboard: nothing to see. */
const BEHAVIOUR =
    /^(?:accept|as|autocomplete|citeUrl|closedby|contentAs|contentAttrs|focusable|form|formScope|headingLevel|href|htmlSize|id|itemKey|keepOpen|locale|max|maxSize|modelModifiers|multiple|name|nonModal|removable|scrollable|timeZone|to|today|type|value)$|Label$/;

/** The kinds that offer words and take no text. */
const WORD_KINDS = new Set(['boolean', 'choice', 'choices']);

/** One word of a control, and what it stands for. */
export type Choice = readonly [name: string, value: unknown];

/**
 * What a prop can be set to by pressing a word: its samples, or its words.
 *
 * @param prop - from the API data
 * @param settings - of its component
 */
export const choicesOf = (
    { name, kind, values = [] }: ApiProp,
    { samples = {} }: ControlSettings
): Choice[] => {
    if (name in samples) return Object.entries(samples[name]);
    const words: ApiValue[] = kind === 'boolean' ? [true, false] : values;
    return words.map((word) => [String(word), word]);
};

/**
 * What happens without a prop, in a word: `filled`, `runs`. A default loses its quotes.
 *
 * @param prop - from the API data
 */
export const meaningOfUnset = ({ default: start, unset }: ApiProp): string | undefined =>
    start?.replace(/^'(.*)'$/, '$1') ?? unset;

/**
 * The word that is in force while a prop is unset, when the prop takes it: pressing it and leaving
 * the prop out are the same. A yes/no has none: it is a switch, or "unset" means something else.
 *
 * @param prop - from the API data
 * @param settings - of its component
 */
export const restingWord = (prop: ApiProp, settings: ControlSettings): Choice | undefined => {
    const meaning = meaningOfUnset(prop);
    if (meaning === undefined || prop.required || prop.kind === 'boolean') return undefined;
    return choicesOf(prop, settings).find(
        ([name, value]) => name === meaning || String(value) === meaning
    );
};

/** Whether a prop is one a component cannot do without: emptied, it gets its first value back. */
export const isNeeded = ({ name, required }: ApiProp, { keeps = [] }: ControlSettings): boolean =>
    required || keeps.includes(name);

/**
 * The first word of a control, "nothing"; `undefined` where a word of the prop says it already, or
 * where the prop cannot be left out.
 *
 * @param prop - from the API data
 * @param settings - of its component
 */
export const unsetLabel = (prop: ApiProp, settings: ControlSettings): string | undefined => {
    if (isNeeded(prop, settings) || restingWord(prop, settings)) return undefined;
    const meaning = meaningOfUnset(prop);
    return meaning !== undefined && meaning.length <= MEANING_CHARACTERS
        ? `unset: ${meaning}`
        : 'unset';
};

/** Whether the words of a prop are colour roles. */
const takesRole = ({ kind, values = [] }: ApiProp): boolean =>
    kind === 'choice' &&
    values.includes('primary') &&
    values.every((value) => ROLES.includes(String(value)));

/** Whether the words of a control stand on one line. */
const fitsLine = (prop: ApiProp, settings: ControlSettings): boolean => {
    const words = [
        unsetLabel(prop, settings) ?? [],
        ...choicesOf(prop, settings).map(([name]) => name)
    ].flat();
    return words.join('').length + words.length * WORD_ROOM <= LINE_CHARACTERS;
};

/**
 * The control of a prop; `undefined` when it has none and the `controls` file does not say why,
 * which the check of that file refuses.
 *
 * @param prop - from the API data
 * @param settings - of its component
 */
export const controlOf = (prop: ApiProp, settings: ControlSettings): ControlKind | undefined => {
    const { name, kind, default: start } = prop;
    const { samples = {}, skip = {}, vars = {} } = settings;
    if (name in skip) return 'reason';
    if (kind === 'vars') return Object.keys(vars).length > 0 ? 'sliders' : undefined;
    if (name in samples || kind === 'choice') {
        if (takesRole(prop)) return 'swatches';
        return fitsLine(prop, settings) ? 'words' : 'select';
    }
    if (kind === 'choices') return 'checkboxes';
    if (kind === 'boolean') return start === undefined ? 'three' : 'switch';
    return kind === 'other' ? undefined : kind;
};

/** The groups, in the order of the panel, and their titles. */
export const GROUPS: Readonly<Record<PropGroup, string>> = {
    look: 'Look',
    state: 'State',
    content: 'Content',
    behaviour: 'Tag and behaviour'
};

/**
 * What css-ui draws: the name of every option in the tables of all components. `variant` is a look
 * also where a component hands it on and writes no class itself.
 *
 * @param components - all of them
 */
export const drawnOptions = (
    components: readonly Pick<ApiComponent, 'classes'>[]
): ReadonlySet<string> =>
    new Set(components.flatMap(({ classes }) => classes.map(({ option }) => option)));

/**
 * The group of a prop.
 *
 * @param prop - from the API data; its `group` wins over the rule
 * @param component - its component
 * @param drawn - from {@link drawnOptions}
 */
export const groupOf = (
    prop: ApiProp,
    { slots, events }: Pick<ApiComponent, 'slots' | 'events'>,
    drawn: ReadonlySet<string>
): PropGroup => {
    const { name, kind, group } = prop;
    if (group) return group;
    const offersWords = WORD_KINDS.has(kind);
    // The text `title` fills the slot `title`; the words of `alert` only say where its slot stands.
    if (!offersWords && slots.some((slot) => slot.name === name)) return 'content';
    if (STATE.test(name) || events.some((event) => event.name === `update:${name}`)) return 'state';
    if (BEHAVIOUR.test(name)) return 'behaviour';
    // What draws no class: words arrange, everything else fills in.
    return takesRole(prop) || drawn.has(name) || offersWords ? 'look' : 'content';
};
