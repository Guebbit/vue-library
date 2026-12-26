/**
 * @module
 * The table of controls of a playground. Which control a prop has, its words and its group are the
 * rule of the docs' own panel (`rule.ts`): here they are only written as Storybook wants them.
 */
import type { ArgTypes, InputType, SBType } from 'storybook/internal/types';
import type { ApiProp, PropGroup } from '../../scripts/docs/api/types.ts';
import {
    readRange,
    readSide,
    writtenSide
} from '../../docs/.vitepress/theme/playground/controls.ts';
import {
    choicesOf,
    controlOf,
    GROUPS,
    meaningOfUnset,
    type Playground,
    restingWord,
    unsetLabel
} from '../../docs/.vitepress/theme/playground/rule.ts';
import { sampleWord, isNamed, SLOT, VARIABLE } from './args.ts';

/** The groups after those of the props. */
const OTHER_GROUPS = { variables: 'Variables', slots: 'Slots', events: 'Events' };

/** `close` to `onClose`, `update:open` to `onUpdate:open`. */
export const listenerOf = (event: string): string =>
    `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;

/** A list to choose one from: "unset" where nothing else says it, then the words. */
const oneOf = (prop: ApiProp, playground: Playground, type: 'inline-radio' | 'select') => {
    const { settings } = playground;
    const choices = choicesOf(prop, settings);
    // A list as a value fits no word: it is written out.
    if (
        choices.some(([, value]) => typeof value === 'object' && value !== null) &&
        !isNamed(prop, playground)
    )
        return { control: 'object' as const };
    const unset = unsetLabel(prop, settings);
    const resting = restingWord(prop, settings)?.[0];
    const words = choices.map(([name, value]) => ({
        label: name === resting ? `${name} (default)` : name,
        option: isNamed(prop, playground) ? sampleWord(name) : value
    }));
    const all = unset === undefined ? words : [{ label: unset, option: undefined }, ...words];
    return {
        options: all.map(({ option }) => option),
        control: {
            type,
            labels: Object.fromEntries(all.map(({ label, option }) => [String(option), label]))
        }
    };
};

/** The control of one prop, and how an address brings its value. */
const controlFor = (prop: ApiProp, playground: Playground): InputType => {
    const { type, required } = prop;
    const asWritten: SBType = { name: 'other', value: type, required };
    switch (controlOf(prop, playground.settings)) {
        case 'swatches':
        case 'words':
        case 'three': {
            // An empty `mapping` lets a list through, which an address may hold for a model.
            return { ...oneOf(prop, playground, 'inline-radio'), type: asWritten, mapping: {} };
        }
        case 'select': {
            return { ...oneOf(prop, playground, 'select'), type: asWritten, mapping: {} };
        }
        case 'checkboxes': {
            return {
                options: prop.values,
                control: 'inline-check',
                type: { name: 'array', value: { name: 'string' }, required }
            };
        }
        case 'switch': {
            return { control: 'boolean', type: { name: 'boolean', required } };
        }
        case 'number': {
            return { control: 'number', type: { name: 'number', required } };
        }
        case 'text':
        case 'date': {
            return { control: 'text', type: { name: 'string', required } };
        }
        default: {
            return { control: false, type: asWritten };
        }
    }
};

/** Why a prop, or a word of it, has no control, and what the types refuse beside it. */
const remarksOf = (prop: string, { settings }: Playground): string[] => [
    ...Object.entries(settings.skip ?? {})
        .filter(([side]) => readSide(side).prop === prop)
        .map(
            ([side, reason]) =>
                `\`${writtenSide(side)}\` is not here. ${reason.replace(/ below\.$/, ' on its docs page.')}`
        ),
    ...(settings.apart ?? [])
        .filter((pair) => pair.some((side) => readSide(side).prop === prop))
        .map(
            ([one, other]) =>
                `\`${writtenSide(one)}\` not with \`${writtenSide(other)}\`: the types refuse it.`
        )
];

const table = (category: string, type: string, start?: string) => ({
    category,
    type: { summary: type },
    ...(start !== undefined && { defaultValue: { summary: start } })
});

/** The rows of the props, group after group. */
const propRows = (playground: Playground, groups: Readonly<Record<string, PropGroup>>) =>
    (Object.keys(GROUPS) as PropGroup[]).flatMap((group) =>
        playground.component.props
            .filter(({ name, kind }) => kind !== 'vars' && groups[name] === group)
            .map((prop) => [
                prop.name,
                {
                    name: prop.name,
                    description: [prop.description, ...remarksOf(prop.name, playground)].join(
                        '\n\n'
                    ),
                    table: table(GROUPS[group], prop.type, meaningOfUnset(prop)),
                    ...controlFor(prop, playground)
                }
            ])
    );

/** The rows of the css variables, in the order of the `controls` file. */
const variableRows = ({ component, settings }: Playground) =>
    Object.entries(settings.vars ?? {}).flatMap(([name, range]) => {
        const variable = component.variables.find((one) => one.name === name);
        if (!variable) return [];
        const slider = range === true ? undefined : readRange(range);
        const { type, start, description } = variable;
        return [
            [
                VARIABLE + name,
                {
                    name,
                    description,
                    type: { name: slider ? 'number' : 'string' },
                    table: table(OTHER_GROUPS.variables, type, start?.replaceAll('`', '')),
                    control: slider
                        ? { type: 'range', min: slider.min, max: slider.max, step: slider.step }
                        : { type: 'color' }
                }
            ]
        ];
    });

/**
 * The table of controls.
 *
 * @param playground - whose
 * @param groups - the group of each prop
 */
export const controlsOf = (
    playground: Playground,
    groups: Readonly<Record<string, PropGroup>>
): ArgTypes => {
    const { slots, events } = playground.component;
    return Object.fromEntries([
        ...propRows(playground, groups),
        ...slots.map(({ name, type, description }) => [
            SLOT + name,
            {
                name: `#${name}`,
                description: `${description} Write a template: text, html or our components.`,
                type: { name: 'string' },
                table: table(OTHER_GROUPS.slots, type || 'nothing given'),
                control: 'text'
            }
        ]),
        ...variableRows(playground),
        ...events.map(({ name, type, description }) => [
            listenerOf(name),
            {
                name,
                description,
                type: { name: 'other', value: type },
                table: table(OTHER_GROUPS.events, type),
                control: false
            }
        ])
    ]) as ArgTypes;
};
