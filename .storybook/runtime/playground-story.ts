/**
 * @module
 * The story of a playground: a control for each prop, slot and variable, the events in the Actions
 * panel, and the code the docs would print.
 */
import { action } from 'storybook/actions';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';
import { type Component, h } from 'vue';
import { cssFilesOf } from '../../docs/.vitepress/theme/markdown/import-block.ts';
import { modelsOf, printPlayground } from '../../docs/.vitepress/theme/playground/print.ts';
import type { ControlSettings, Playground } from '../../docs/.vitepress/theme/playground/rule.ts';
import { componentMap } from '../../src/generated/component-map.ts';
import type { PlaygroundData } from '../playground-file.ts';
import { type Args, broughtArgs, notesOf, SLOT, startArgs, valuesOf } from './args.ts';
import { controlsOf, listenerOf } from './controls.ts';
import { stage } from './stage.ts';

/** The contents of the slots as they stand in the args. */
const textsOf = (args: Args): Record<string, string> =>
    Object.fromEntries(
        Object.entries(args)
            .filter(
                ([name, text]) => name.startsWith(SLOT) && typeof text === 'string' && text !== ''
            )
            .map(([name, text]) => [name.slice(SLOT.length), text as string])
    );

const indent = (text: string, by: string): string => text.replaceAll(/^(?=.)/gm, () => by);

/** A tag of a component, written in either way Vue takes. */
const TAG = /<(Ui[A-Z]\w*|ui-[\w-]+)/g;

/** `ui-button` to `UiButton`. */
const pascal = (tag: string): string =>
    tag.replaceAll(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Our components in the contents of the slots, each once. */
const componentsIn = (texts: Readonly<Record<string, string>>): string[] => [
    ...new Set(
        Object.values(texts)
            .flatMap((text) => [...text.matchAll(TAG)].map(([, tag]) => pascal(tag)))
            .filter((name) => Object.hasOwn(componentMap, name))
    )
];

/** The file with other contents: it imports what they use, and no more what only the old ones did. */
const withContents = (
    { source, slots }: PlaygroundData,
    after: string,
    components: string[]
): PlaygroundData['source'] => {
    const gone = new Set(
        componentsIn(slots).filter(
            (name) =>
                !components.includes(name) &&
                [source.script, source.before, after].every(
                    (code) => !new RegExp(String.raw`\b${name}\b`).test(code)
                )
        )
    );
    return {
        ...source,
        after,
        imports: source.imports.map(({ from, names }) => ({
            from,
            names: names.filter((name) => !gone.has(name))
        })),
        styles: {
            ...source.styles,
            ...Object.fromEntries(components.map((name) => [name, cssFilesOf([name])]))
        }
    };
};

/** The code: the file as it stands while its slots are untouched, else with the new contents. */
const codeOf = (args: Args, playground: Playground, data: PlaygroundData): string => {
    const { source, slots, frame } = data;
    const { component, settings } = playground;
    const texts = textsOf(args);
    const names = [...new Set([...Object.keys(slots), ...Object.keys(texts)])];
    const isTouched = names.some((name) => (texts[name] ?? '') !== (slots[name] ?? ''));
    const line = source.before.slice(source.before.lastIndexOf('\n') + 1);
    const by = /^\s*/.exec(line)![0];
    const tag = /^\w+/.exec(source.before.slice(source.before.lastIndexOf('<') + 1))![0];
    // As the examples are written: the named slots first, the default one without a tag.
    const children = names
        .filter((name) => texts[name])
        .toSorted((first, second) => Number(first === 'default') - Number(second === 'default'))
        .map((name) =>
            name === 'default'
                ? indent(texts[name], `${by}    `)
                : `${by}    <template #${name}>\n${indent(texts[name], `${by}        `)}\n${by}    </template>`
        )
        .join('\n');
    const after = children
        ? `${frame.open}>\n${children}\n${by}</${tag}>${frame.close}`
        : `${frame.open} />${frame.close}`;
    const components = isTouched ? componentsIn(texts) : [];
    return printPlayground(isTouched ? withContents(data, after, components) : source, component, {
        values: valuesOf(args, playground),
        samples: settings.samples ?? {},
        base: import.meta.env.BASE_URL,
        components
    }).trim();
};

/** What a press on it does: the click goes in the Actions panel too, though no component emits it. */
const PRESSED = 'button, a, summary, label, [role=button]';

/**
 * Makes the story.
 *
 * @param view - the example file, drawn through `StorySubject`
 * @param settings - its entry in the `controls` file
 * @param data - its API and its code
 * @param name - its name
 */
export const playgroundStory = (
    view: Component,
    settings: ControlSettings,
    data: PlaygroundData,
    name: string
) => {
    const { component, slots, groups } = data;
    const playground: Playground = { component, settings };
    const start = startArgs(playground, slots);
    // A model the example binds itself (a `skip` in the controls file) stays its own.
    const models = modelsOf(component).filter((prop) => !(prop.name in (settings.skip ?? {})));
    return {
        name,
        args: start,
        argTypes: controlsOf(playground, groups),
        parameters: {
            docs: {
                source: {
                    type: 'dynamic',
                    language: 'html',
                    transform: (_: string, { args }: { args: Args }) =>
                        codeOf(args, playground, data)
                }
            }
        },
        render: (args: Args, { parameters }: { parameters: { pageClass: string } }) => {
            const [present, updateArgs] = useArgs<Args>();
            // A copy: Storybook's Vue renderer writes the next args into the object it was given.
            const before = useRef({ ...present });
            useEffect(() => {
                const brought = broughtArgs(before.current, present, playground);
                before.current = { ...present };
                if (Object.keys(brought).length > 0) updateArgs(brought);
            });
            return () => {
                const listeners = Object.fromEntries(
                    component.events.map(({ name: event }) => [
                        listenerOf(event),
                        (...given: unknown[]) => {
                            action(event)(...given);
                            const model = models.find((prop) => event === `update:${prop.name}`);
                            // The control moves with the component.
                            if (model) updateArgs({ [model.name]: given[0] });
                        }
                    ])
                );
                // At once, or the component is drawn half set until the controls follow.
                const settled = { ...args, ...broughtArgs(before.current, args, playground) };
                const content = h(view, {
                    values: { ...valuesOf(settled, playground), ...listeners },
                    slotTexts: textsOf(args)
                });
                return stage([{ caption: '', content }], {
                    pageClass: parameters.pageClass,
                    wide: true,
                    notes: notesOf(settled, start, playground),
                    onClick: (event) => {
                        if ((event.target as Element).closest(PRESSED)) action('click')(event);
                    }
                });
            };
        }
    };
};
