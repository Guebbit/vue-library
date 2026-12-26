/**
 * @module
 * The story of a `<Demo>`: its regions beside each other as the docs draw them, or one of them.
 */
import { type Component, h } from 'vue';
import type { ExampleException } from '../../docs/examples/types.ts';
import { stage } from './stage.ts';

/** One region. */
export interface DemoPart {
    view: Component;
    region: string;
    caption: string;
    /** Its markup, as its tab in the docs has it. */
    template: string;
}

/** What the plugin knows of the demo. */
export interface DemoData {
    name: string;
    file: string;
    /** The whole file. */
    source: string;
    /** Its script, where that says more than the imports. */
    script: string;
    /** How many regions the file has. */
    regions: number;
    min?: string;
    wide?: boolean;
}

interface Args {
    example?: string;
}

/** The choice that shows them all. A region's name has no blank, and one is called `all`. */
const ALL = 'every example';

/** One level deeper; empty lines stay empty. */
const indent = (text: string): string => text.replaceAll(/^(?=.)/gm, '    ');

/** The code of what is drawn: the whole file, or some of its regions, which it then says. */
const codeOf = (shown: DemoPart[], { source, script, regions }: DemoData): string => {
    if (shown.length === regions) return source.trim();
    const template = shown
        .map(({ caption, template: own }) =>
            shown.length > 1 ? `<!-- ${caption} -->\n${own}` : own
        )
        .join('\n\n');
    return [
        '<!-- Part of the file -->',
        script ? `${script}\n\n<template>\n${indent(template)}\n</template>` : template
    ].join('\n');
};

/**
 * Makes the story.
 *
 * @param parts - its regions
 * @param data - its name, its file, its measures
 * @param exceptions - the accepted differences of its folder
 */
export const demoStory = (parts: DemoPart[], data: DemoData, exceptions: ExampleException[]) => {
    const { name, file, min, wide } = data;
    const regions = new Set(parts.map(({ region }) => region));
    const accepted = exceptions.flatMap((record) =>
        record.check === 'axe' && record.example === file && regions.has(record.region ?? '')
            ? [record.rule]
            : []
    );
    const hasChoice = parts.length > 1;
    const shownBy = ({ example }: Args): DemoPart[] => {
        const chosen = parts.filter(({ region }) => region && region === example);
        return chosen.length > 0 ? chosen : parts;
    };
    return {
        name,
        ...(hasChoice && {
            args: { example: ALL },
            argTypes: {
                example: {
                    control: 'select',
                    options: [ALL, ...parts.map(({ region }) => region)],
                    description: 'Which example to show',
                    table: { category: 'Example' }
                }
            }
        }),
        parameters: {
            controls: { disable: !hasChoice },
            docs: {
                source: {
                    type: 'dynamic',
                    language: 'html',
                    transform: (_: string, { args }: { args: Args }) => codeOf(shownBy(args), data)
                }
            },
            ...(accepted.length > 0 && {
                a11y: {
                    options: {
                        rules: Object.fromEntries(
                            accepted.map((rule) => [rule, { enabled: false }])
                        )
                    }
                }
            })
        },
        render:
            (args: Args, { parameters }: { parameters: { pageClass: string } }) =>
            () =>
                stage(
                    shownBy(args).map(({ view, caption }) => ({ caption, content: h(view) })),
                    { pageClass: parameters.pageClass, min, wide }
                )
    };
};
