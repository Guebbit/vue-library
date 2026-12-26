/**
 * The css-ui the repo holds: one package everywhere, and what the library counts on in it.
 */
// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { cssPath, walkSelectors } from '../../scripts/css-ui/class-lists';
import { checkCssUi } from '../../scripts/css-ui/generate';
import { filesBelow } from '../../scripts/css-ui/origin';
import { cssUiLevels } from '../../src/generated/css-ui-levels';

/** The repo root. */
const ROOT = path.resolve(import.meta.dirname, '../..');

/** The installed css-ui. */
const CSS_UI = path.join(ROOT, 'node_modules/@guebbit/css-ui');

/** Every component's css file. */
const cssFiles = Object.entries(cssUiLevels).map(([folder, level]) => cssPath(level, folder));

/** What one file declares: `at-rules | selector | property`, and the value that wins in the file. */
const declarationsOf = (file: string): Map<string, string> => {
    const declared = new Map<string, string>();
    const css = postcss.parse(readFileSync(path.join(CSS_UI, file), 'utf8'));
    walkSelectors(css, (rule) => {
        const around: string[] = [];
        for (let { parent } = rule; parent && parent.type !== 'root'; { parent } = parent)
            around.push(parent.type === 'atrule' ? (parent as postcss.AtRule).params : '');
        rule.each((node) => {
            if (node.type !== 'decl') return;
            for (const selector of rule.selectors)
                declared.set(
                    [...around, selector, node.prop].join(' | '),
                    `${node.value}${node.important ? ' !important' : ''}`
                );
        });
    });
    return declared;
};

describe('css-ui', () => {
    it('is one package: tarball, origin file, lockfile, installed files, copied docs, lists', () => {
        expect(checkCssUi(ROOT)).toEqual([]);
    });

    it('has a css file for every component', () => {
        expect(cssFiles).not.toHaveLength(0);
        expect(cssFiles.filter((file) => !existsSync(path.join(CSS_UI, file)))).toEqual([]);
    });

    // The resolver lists css files by the alphabet, so their order must never matter.
    it('never gives one selector and property two values in two component files', () => {
        const seen = new Map<string, { file: string; value: string }>();
        const conflicts: string[] = [];
        for (const file of cssFiles)
            for (const [key, value] of declarationsOf(file)) {
                const first = seen.get(key);
                if (!first) seen.set(key, { file, value });
                else if (first.value !== value)
                    conflicts.push(`${key}: ${first.value} (${first.file}), ${value} (${file})`);
            }

        expect(seen.size).toBeGreaterThan(cssFiles.length);
        expect(conflicts).toEqual([]);
    });

    // Red: a `RouterLink`, which writes `class=""` on every link, would no longer turn blue in a card.
    // Then our own `<a>` has one reason less (`src/composables/use-root.ts`).
    it('still colours only the links in a card that have no class attribute at all', () => {
        const css = postcss.parse(readFileSync(path.join(CSS_UI, 'dist/atoms/card.css'), 'utf8'));
        const found: string[] = [];
        walkSelectors(css, (rule) => {
            if (rule.selector.includes('a:not([class])')) found.push(rule.toString());
        });

        expect(found).toEqual([
            expect.stringMatching(/^\.card .*a:not\(\[class\]\).*color: ?inherit/s)
        ]);
    });

    // Red: css-ui ships types for its css. Then the resolver can write the short path,
    // `@guebbit/css-ui/atoms/button`, and the level map is no longer needed for it.
    it('still ships no type declaration for its css', () => {
        const manifest = readFileSync(path.join(CSS_UI, 'package.json'), 'utf8');

        expect(filesBelow(CSS_UI).filter((file) => /\.d\.[cm]?ts$/.test(file))).toEqual([]);
        expect(manifest).not.toContain('"types"');
    });
});
