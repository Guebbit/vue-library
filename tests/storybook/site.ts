/**
 * @module
 * The stories as the pages of the docs have them, for the tests that compare the two.
 */
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { type DefaultTreeAdapterTypes, parse as parseHtml } from 'parse5';
import { parse } from 'vue/compiler-sfc';
import { type PageStory, storiesOf } from '../../docs/.vitepress/theme/demo/stories';
import { readExample } from '../../scripts/docs/examples/read';
import { ROOT } from '../../scripts/docs/repo-references';

/** The built site. */
export const SITE = path.join(ROOT, 'docs/.vitepress/dist');

const pages = globSync('{components,recipes,guide}/*.md', { cwd: path.join(ROOT, 'docs') });

/** Every story of every page. */
export const stories: PageStory[] = pages.flatMap((page) => {
    const file = path.join(ROOT, 'docs', page);
    return storiesOf(file, readFileSync(file, 'utf8'));
});

type Node = DefaultTreeAdapterTypes.Node;

const attributeOf = (node: Node, name: string): string =>
    'attrs' in node ? (node.attrs.find((one) => one.name === name)?.value ?? '') : '';

/** The nodes under one, itself included. */
const under = (node: Node): Node[] => [
    node,
    ...('childNodes' in node ? node.childNodes.flatMap((child) => under(child)) : [])
];

const textOf = (node: Node): string =>
    under(node)
        .map((one) => ('value' in one ? one.value : ''))
        .join('');

/** The code of each playground in the pages as they were built, by the id of its story. */
export const docsCodes = (): Record<string, string> =>
    Object.fromEntries(
        globSync('{components,recipes,guide}/*.html', { cwd: SITE })
            .flatMap((page) => under(parseHtml(readFileSync(path.join(SITE, page), 'utf8'))))
            .filter((node) => attributeOf(node, 'aria-label').startsWith('Playground of '))
            .map((box) => {
                const link = under(box).find(
                    (node) => attributeOf(node, 'class') === 'demo-storybook'
                )!;
                const code = under(box).find((node) => attributeOf(node, 'class') === 'vp-code')!;
                const [, id] = /\/story\/([^&]+)/.exec(attributeOf(link, 'href'))!;
                return [id, textOf(code).trim()];
            })
    );

/** Only what is read here of a node of a template. */
interface TemplateNode {
    type: number;
    content?: unknown;
    children?: TemplateNode[];
}

/** An element, a text and a `{{ … }}`, as Vue's parser numbers them. */
const [TEXT, INTERPOLATION] = [2, 5];

const hasWords = ({ type, content, children = [] }: TemplateNode): boolean =>
    type === INTERPOLATION ||
    (type === TEXT && String(content).trim() !== '') ||
    children.some((child) => hasWords(child));

/** Whether the example of each tile of a story has a text of its own, outside of its attributes. */
export const tilesWithText = ({ file, only }: PageStory): boolean[] => {
    const { regions } = readExample(file);
    const shown = only
        ? only.map((name) => regions.find((region) => region.name === name)!)
        : regions;
    return shown.map(({ template }) =>
        hasWords(
            parse(`<template>${template}</template>`, { sourceMap: false }).descriptor.template!
                .ast as TemplateNode
        )
    );
};
