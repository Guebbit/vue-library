/**
 * @module
 * The API data of one folder, `docs/generated/api/<folder>.json`: what the tables and the
 * playground of its page are made from.
 */
import type { OptionRow } from '../../../src/internal/option-table.ts';
import type { VarValues } from '../../../src/internal/variables.ts';

/** css-ui's level of a folder, in the singular. */
export type Level = 'atom' | 'molecule' | 'organism';

/** What the playground draws for a prop, read from its type alone. */
export type PropKind =
    'choice' | 'choices' | 'boolean' | 'text' | 'number' | 'date' | 'vars' | 'other';

/** Where a prop stands in the panel of the playground. */
export type PropGroup = 'look' | 'state' | 'content' | 'behaviour';

/** One of the words a prop takes. */
export type ApiValue = string | number | boolean;

/** One prop. */
export interface ApiProp {
    name: string;
    /** As a reader would write it, without `| undefined`. */
    type: string;
    kind: PropKind;
    /** For `choice` and `choices`, in source order. */
    values?: ApiValue[];
    required: boolean;
    /** Its source text. Absent: unset, also for an explicit `default: undefined`. */
    default?: string;
    /** What happens without it, from `@docDefault`: a value it takes, or a word such as `runs`. */
    unset?: string;
    /** Its group in the panel, from `@docGroup`: only where the rule would put it in a wrong one. */
    group?: PropGroup;
    description: string;
}

/** One slot, or one event. `type` is what it gives, empty when it gives nothing. */
export interface ApiEntry {
    name: string;
    type: string;
    description: string;
}

/** One css-ui variable the prop `vars` takes. */
export interface ApiVariable {
    /** As in `vars`: `main-color`. */
    name: string;
    /** As in css: `--button-main-color`. */
    css: string;
    type: keyof VarValues;
    /** css-ui calculates with it, so it takes one value and never several. */
    single?: true;
    /** The variable to set as well, and then it may take several values after all. */
    freedBy?: string;
    /** A single one that mixes a colour: a percentage, never a length. */
    share?: true;
    /** Where css-ui starts it, as Markdown. Absent: its page does not say. */
    start?: string;
    description: string;
}

/** A type of ours that the tables of a folder name. */
export interface ApiType {
    name: string;
    /** For a type that is no list of fields. */
    type?: string;
    /** The type its fields come on top of. */
    extends?: string;
    fields: { name: string; type: string; required: boolean; description: string }[];
    description: string;
}

/** One component. */
export interface ApiComponent {
    name: string;
    description: string;
    /** In source order. */
    props: ApiProp[];
    slots: ApiEntry[];
    events: ApiEntry[];
    /** The option table, `null` rows included. */
    classes: OptionRow[];
    /** The classes written whatever the options are. */
    parts: { part: string; class: string }[];
    /** The rows of the host-class function, for the folders that have one. */
    hostClasses: OptionRow[];
    variables: ApiVariable[];
}

/** One file. */
export interface ApiFile {
    folder: string;
    level: Level;
    components: ApiComponent[];
    /** What the types in the tables stand for. */
    types: ApiType[];
}
