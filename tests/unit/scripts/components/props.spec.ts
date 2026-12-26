/**
 * `scripts/components/props.ts` — the written-out props. That they equal the components' own is held
 * by the type test it writes, and that Vue's compiler reads them by the package tests; here only
 * what neither sees.
 */
// @vitest-environment node
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { propsFiles } from '../../../../scripts/components/props';
import { componentMap } from '../../../../src/generated/component-map';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';

const ROOT = path.resolve(import.meta.dirname, '../../../..');

it.each([
    ['is not there', {}],
    ['has an unknown option', { 'tsconfig.src.json': '{ "compilerOptions": { "strikt": true } }' }],
    ['is broken', { 'tsconfig.src.json': '{ "compilerOptions": ' }]
])('stops where the settings of TypeScript cannot be read: the file %s', (_, files) => {
    expect(() => propsFiles(scratchFolder({ 'src/index.ts': '', ...files }))).toThrow(
        'tsconfig.src.json: '
    );
});

describe('the written-out props', () => {
    let props = '';
    let typeTest = '';

    // One reading of all types: a second or two.
    beforeAll(() => {
        const files = propsFiles(ROOT);
        props = files['src/generated/props.ts']!;
        typeTest = files['tests/types/generated/props.test-d.ts']!;
    }, 60_000);

    it('has one type per component, and the test names each three times over', () => {
        const names = Object.keys(componentMap);

        expect(names.length).toBeGreaterThan(80);
        for (const name of names) {
            expect(props).toMatch(
                new RegExp(String.raw`^export (?:interface|type) ${name}Props\b`, 'm')
            );
            expect(typeTest).toContain(`    ${name}: true,`);
            expect(typeTest).toContain(`    h(${name}, props.${name}),`);
        }
    });

    it('names no type that only TypeScript can work out', () => {
        const code = props.replaceAll(/\/\*\*[\s\S]*?\*\//g, '');

        expect(code).not.toMatch(/\b(?:InstanceType|Omit|OwnProps|typeof)\b/);
    });

    it('takes every type of ours from the root entry, where an app finds it too', () => {
        const from = [...props.matchAll(/^import type .* from '(.+)';$/gm)].map(([, name]) => name);

        expect(from).toEqual(['../index', 'vue']);
    });

    it('keeps the comments, the words in the order of the table, and the type of an item', () => {
        expect(props).toContain("    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';");
        expect(props).toMatch(/\/\*\* Size\. .+ \*\/\n {4}size\?/);
        expect(props).toMatch(/^export interface UiInputSelectProps<T extends ChoiceValue/m);
    });

    it('writes props of two shapes as a union over one shared base', () => {
        expect(props).toMatch(/^export type UiPanelStripsProps<.+ =/m);
        expect(props).toMatch(/^export interface UiPanelStripsSharedProps/m);
    });
});
