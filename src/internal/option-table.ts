/**
 * @module
 * The option table: each component writes one constant, option → value → css-ui class. The
 * types of its props, the classes it renders, the docs' rows and the drift check are read from it.
 *
 * Here are the words the components share, the types of a table and `optionRows`. What turns
 * set values into classes is in `classes.ts`.
 */

/**
 * `variant` of the Button and Card families: fill and border. `filled` writes no class.
 * A component takes the words css-ui draws for it.
 */
export type Variant = 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';

/** `variant` of the Input family. */
export type InputVariant = 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';

/** `variant` of PanelBento. */
export type BentoVariant = 'surface' | 'tonal' | 'outlined';

/** `size`: always a word, never a length. `md` writes no class. A length is one of `vars`. */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** `shape`: the corners. Unset is css-ui's own corner. */
export type Shape = 'rounded' | 'circular' | 'pill';

/** `shape` of PanelStrips, which alone has `straight` and `slanted`. */
export type PanelStripsShape = 'straight' | 'slanted' | 'rounded';

/** `elevation`: the shadow. Unset is css-ui's own depth. */
export type Elevation = 'flat' | 'elevated';

/**
 * `animate`: what sets the motion off. No component has a default: unset adds no class.
 * `hover` answers to keyboard focus too, `active` to the class `active`.
 */
export type Animate = 'hover' | 'active' | 'always' | 'once';

/**
 * `iconPlacement`: the icon before or after the words, in the reading direction. Unset is the
 * component's own side, which its prop comment names.
 */
export type IconPlacement = 'start' | 'end';

/** `status` of the Input family. Unset: css-ui reads the control itself. */
export type InputStatus = 'error' | 'success';

/** The side of a card's `border`. */
export type BorderSide = 'all' | 'left' | 'right' | 'top' | 'bottom';

/** When a card's `border` is drawn. */
export type BorderWhen = 'always' | 'active' | 'hover';

/** One `border` of the Card family. The prop takes one or a list. */
export interface CardBorder {
    /** The side. Unset means `all`. */
    side?: BorderSide;
    /** When the line is there. */
    when: BorderWhen;
}

/** The key of a `border` row in an option table. */
export type BorderKey = `${BorderSide}-${BorderWhen}`;

/**
 * The css-ui class of one value; two classes stand in one string, a space between them.
 * `null`: the value writes nothing, because css-ui draws it when the option is unset. So an option
 * has at most one `null` value, and unset looks the same.
 */
export type ClassEntry = string | null;

/** The rows of one option: some of the allowed words, each with its class. */
export type OptionWords<TWords extends string> = Readonly<Partial<Record<TWords, ClassEntry>>>;

/**
 * option → value → class, one constant per component, in its `.options.ts` file.
 *
 * The named keys take only the shared words: `outline` under `variant` does not compile. Any other
 * key is the component's own option.
 *
 * - Yes/no option: one row, `true`. `false` and unset write nothing.
 * - Numbers may be values: `bars: { 5: 'a', 6: 'b' }` gives `5 | 6`.
 * - An option that writes only an attribute is not in the table: its prop comment names it.
 * - `color` is never in the table: see `roleClass`.
 *
 * @example
 * export const options = {
 *     variant: { filled: null, tonal: 'button-tonal' },
 *     block: { true: 'button-block' }
 * } as const satisfies OptionTable;
 */
export interface OptionTable {
    readonly variant?: OptionWords<Variant | InputVariant | BentoVariant>;
    readonly size?: OptionWords<Size>;
    readonly shape?: OptionWords<Shape | PanelStripsShape>;
    readonly elevation?: OptionWords<Elevation>;
    readonly animate?: OptionWords<Animate>;
    readonly status?: OptionWords<InputStatus>;
    readonly iconPlacement?: OptionWords<IconPlacement>;
    /** The Card family takes a side and when it is drawn; Blockquote only the side. */
    readonly border?: OptionWords<BorderKey | Exclude<BorderSide, 'all'>>;
    readonly active?: OptionWords<'true'>;
    readonly disabled?: OptionWords<'true'>;
    readonly loading?: OptionWords<'true'>;
    readonly readonly?: OptionWords<'true'>;
    readonly color?: never;
    readonly [option: string]: Readonly<Record<string, ClassEntry | undefined>> | undefined;
}

/**
 * The css-ui classes a component writes whatever its options are: its root, if css-ui gives it a
 * class, and its parts.
 */
export interface PartList {
    readonly root?: string;
    readonly [part: string]: string | undefined;
}

/**
 * A prop's union, read from the table. Never write the union by hand.
 *
 * @example OptionValue<typeof options, 'variant'> // 'filled' | 'tonal'
 * @example OptionValue<typeof options, 'block'>   // boolean
 */
export type OptionValue<Table, TOption extends keyof Table> = [keyof Table[TOption]] extends [
    'true'
]
    ? boolean
    : keyof Table[TOption];

/** What `optionClasses` reads. The props object itself fits; an option may hold a list. */
export type OptionValues<Table> = {
    readonly [Option in keyof Table]?:
        OptionValue<Table, Option> | readonly OptionValue<Table, Option>[];
};

/**
 * The `validator` of `animate`, for a component that writes the class of its words on its root. An
 * effect wrapper reads it off its host: a word the host takes is not written a second time.
 *
 * @example animate: { type: …, default: undefined, validator: takesWordsOf(options.animate) }
 */
export const takesWordsOf =
    (words: OptionWords<Animate>) =>
    (value: unknown): boolean =>
        // A word that is not there yet writes nothing, and is no mistake.
        [value]
            .flat()
            .every(
                (word) =>
                    word === null ||
                    word === undefined ||
                    (typeof word === 'string' && Object.hasOwn(words, word))
            );

/** One row of a table, as the docs' class column and the drift check read it. */
export interface OptionRow {
    /** The option's name. */
    option: string;
    /** One of its values, as text. */
    value: string;
    /** Its classes. Empty: the value writes nothing. */
    classes: readonly string[];
}

/**
 * The table as rows, in the order written, `null` rows included.
 *
 * @example optionRows(options)[0] // { option: 'variant', value: 'filled', classes: [] }
 */
export const optionRows = (table: OptionTable): OptionRow[] =>
    Object.entries(table).flatMap(([option, words]) =>
        Object.entries(words ?? {}).map(([value, entry]) => ({
            option,
            value,
            classes: entry?.split(' ') ?? []
        }))
    );
