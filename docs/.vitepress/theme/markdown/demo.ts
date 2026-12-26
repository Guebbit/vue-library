/**
 * @module
 * `<Demo name="button/button-tonal-default" />`: the regions of an example file, live, and the
 * address of their code.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { EXAMPLES, type ExampleFile, readExample } from '../../../../scripts/docs/examples/read.ts';
import type { PageContext } from './context.ts';
import { codeBlock, codeTabs, dataAttribute, escapeAttribute } from './html.ts';
import type { TagAttributes } from './tags.ts';

/** Finds the example a tag names. */
const findExample = (name: string): ExampleFile => {
    const file = path.join(EXAMPLES, `${name}.vue`);
    if (!/^[a-z\d-]+\/[a-z\d-]+$/.test(name) || !existsSync(file))
        throw new Error(`there is no docs/examples/${name}.vue`);
    return readExample(file);
};

/** The regions `only` asks for, in its order; all of them without it. */
const pickRegions = ({ regions }: ExampleFile, only: string | undefined): ExampleFile['regions'] =>
    only === undefined
        ? regions
        : only.split(',').map((part) => {
              const name = part.trim();
              const found = regions.find((region) => region.name === name);
              if (!found || name === '') {
                  const names = regions.map((region) => region.name).filter(Boolean);
                  throw new Error(
                      `the example has no region "${name}". Its regions: ${names.join(', ') || 'none'}`
                  );
              }
              return found;
          });

/**
 * Motion that waits for the pointer, or that has ended before a reader scrolls to it. Only a first
 * answer, for the served page: the demo itself looks at the classes it has drawn.
 */
const PLAYS =
    /(?:animate|open-on)="(?:hover|once)"|:animate="\[[^"]*'hover'|when: 'hover'|(?:motion|entrance|effect)="(?:popup-)?(?:drop|bounce)"/;

/**
 * The live example. Its code goes in a file of its own.
 *
 * @param attributes - of the tag
 * @param context - of the page
 * @throws {Error} when the file or a region does not exist
 */
export const expandDemo = (attributes: TagAttributes, context: PageContext): string => {
    const {
        name,
        only,
        min,
        wide,
        'no-role': noRole
    } = attributes as Record<string, string | undefined>;
    const example = findExample(name!);
    const regions = pickRegions(example, only);
    const labels = regions.map(({ caption }) => caption);
    const code = regions.map(({ template }) => template).join('\n');

    const tiles = regions.map(({ name: region }, index) => {
        const file = path.posix.join(EXAMPLES, `${name}${region && `.${region}`}.vue`);
        return `<template #tile-${index}><${context.imports.add(file)} /></template>`;
    });
    const address =
        !context.isSearch &&
        context.sources.codeFiles.add(
            [name, ...(only?.split(',') ?? [])].map((part) => part!.trim()).join('.'),
            () => {
                const { source, ...rest } = findExample(name!);
                return codeTabs([
                    ...pickRegions({ source, ...rest }, only)
                        .filter((region) => region.name !== '')
                        .map((region) => codeBlock('vue-html', region.caption, region.template)),
                    codeBlock('vue', 'Full file', source)
                ]);
            }
        );
    const story = context.nextStory();
    const settings = [
        `example="${name}"`,
        dataAttribute('labels', labels),
        address && `code="${address}"`,
        story && `story="${story}"`,
        min && `min="${escapeAttribute(min)}"`,
        wide && 'wide',
        // A colour of its own would win over the role of the bar.
        /\s:?color="/.test(code) && 'has-color',
        noRole && 'no-role',
        PLAYS.test(code) && 'plays',
        /\scolor="brand"/.test(code) && 'uses-brand'
    ].filter(Boolean);
    return [`<LiveDemo ${settings.join(' ')}>`, ...tiles, '</LiveDemo>'].join('\n');
};
