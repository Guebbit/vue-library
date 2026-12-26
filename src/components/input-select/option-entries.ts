/**
 * @module
 * How Select and List read `options`: a mix of entries and of groups under a heading. An entry is
 * known by its place, never by its text.
 */
import { h, type VNode, type VNodeChild } from 'vue';
import {
    type ChoiceOption,
    type ChoiceOptionGroup,
    type ChoiceValue,
    present,
    uiClass
} from '../../internal/index';
import { parts } from './UiInputSelect.options';

/** What `options` takes in Select and List. */
export type Entries<T extends ChoiceValue = ChoiceValue> = readonly (
    ChoiceOption<T> | ChoiceOptionGroup<T>
)[];

/** An entry or a group, told apart. A single entry has no `label` of a group. */
export interface EntryBlock {
    /** The heading of a group. */
    label?: string;
    options: readonly ChoiceOption[];
}

/** The entries as they are drawn: a group with its heading, and each single entry by itself. */
export const entryBlocks = (entries: Entries | null | undefined): EntryBlock[] =>
    present(entries).map((entry) =>
        'options' in entry
            ? { label: entry.label, options: present(entry.options) }
            : { options: [entry] }
    );

/** All entries in one list, groups opened. */
export const flatOptions = (entries: Entries | null | undefined): ChoiceOption[] =>
    entryBlocks(entries).flatMap(({ options }) => options);

/** The place of a value in that list, `-1` for none. `1` is not `'1'`. */
export const optionPlace = (
    options: readonly ChoiceOption[],
    value: ChoiceValue | null | undefined
): number => options.findIndex((option) => option.value === value);

/** Text without case and accents. */
const plain = (text: string): string =>
    text.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase();

/** Whether the label or the note of an entry holds a text, whatever its case and accents. */
export const isMatch = ({ label, note }: ChoiceOption, text: string): boolean =>
    plain(`${label} ${note ?? ''}`).includes(plain(text.trim()));

/** The words of an entry in css-ui's element, with its second line. */
export const drawWords = ({ label, note }: ChoiceOption): VNode =>
    h(
        'span',
        { class: uiClass(parts.text) },
        note
            ? ([
                  `${label} `,
                  h('span', { class: uiClass(parts.note) }, note)
              ] satisfies VNodeChild[])
            : label
    );
