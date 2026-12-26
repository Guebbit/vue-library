/**
 * The docs' claims about npm scripts, and headings lost in a paragraph — `scripts/docs/document-facts.ts`, the pure half of the
 * docs-reference check. Driven with fixture pages, so a rule that stopped seeing what it is for
 * fails here rather than passing a tree it can no longer read.
 */
import { describe, expect, it } from 'vitest';
import {
    lineBreakSigns,
    lostHeadings,
    missingScripts,
    npmScriptsCited,
    planMarks
} from '../../../../scripts/docs/document-facts';

describe('npmScriptsCited / missingScripts', () => {
    it('reads a script from prose, an inline span and a fence, and drops the argument list', () => {
        const text = 'Run `npm run test:unit -- src/x` or\n```sh\nnpm run lint:fix\n```';

        expect(npmScriptsCited(text)).toEqual(['test:unit', 'lint:fix']);
    });

    it('flags a script that exists nowhere, and only that one', () => {
        const pages = [{ path: 'docs/a.md', text: '`npm run test:module` and `npm run lint`' }];

        expect(missingScripts(pages, new Set(['lint']))).toEqual([
            { page: 'docs/a.md', problem: '`npm run test:module` is not a script' }
        ]);
    });
});

describe('a script of an app of the reader', () => {
    it('is accepted on a line that says so, and on no other', () => {
        const text = '`npm run dev` <!-- doc-paths:ignore -->\n`npm run serve`';

        expect(npmScriptsCited(text)).toEqual(['serve']);
    });
});

describe('lineBreakSigns', () => {
    it('accepts a comment on two lines', () => {
        expect(lineBreakSigns([{ path: 'src/a.ts', text: '/**\n * One.\n * Two.\n */' }])).toEqual(
            []
        );
    });

    it('refuses the sign, and says on which line', () => {
        expect(
            lineBreakSigns([{ path: 'src/a.ts', text: 'let a;\n/** One. \u23CE Two. */' }])
        ).toEqual([{ page: 'src/a.ts', problem: 'line 2 holds the sign U+23CE: break the line' }]);
    });
});

describe('lostHeadings', () => {
    it('accepts a heading on its own line, and code', () => {
        const text = [
            '## Try it',
            '### `##` in a heading',
            '#### Deeper',
            'Write `a ## b` for it.',
            '```md',
            'text ## not a heading',
            '```',
            'The end, issue #2.'
        ].join('\n');

        expect(lostHeadings([{ path: 'docs/a.md', text }])).toEqual([]);
    });

    it.each(['## Try it', '### UiButton'])('refuses `%s` after a sentence', (heading) => {
        const text = `# A\n\n\`\`\`ts\nx\n\`\`\`\n\nOne sentence. ${heading}\n`;

        expect(lostHeadings([{ path: 'docs/a.md', text }])).toEqual([
            {
                page: 'docs/a.md:7',
                problem: `the heading "${heading}" stands after other text: give it a line of its own`
            }
        ]);
    });
});

describe('planMarks', () => {
    it('accepts what only looks like one', () => {
        const text = [
            'd="M78 150 C60 205 98 240"',
            'Barcode of booking R7 5521 08',
            '`src/a.ts`, and/or, S-shaped, (C)',
            'https://example.com/a/C'
        ].join('\n');

        expect(planMarks([{ path: 'src/a.ts', text }])).toEqual([]);
    });

    // In two parts, or this file would hold what it refuses.
    it.each([
        ['AD', '-17'],
        ['FR', '-closing.3'],
        ['S', '-panels-grid-2'],
        ['card-choice', '/C3'],
        ['(C', '4)'],
        ['.wo', 'rk/']
    ])('refuses %s%s', (start, end) => {
        const mark = start + end;

        expect(planMarks([{ path: 'src/a.ts', text: `let a;\n// Never throws ${mark}.` }])).toEqual(
            [
                {
                    page: 'src/a.ts:2',
                    problem: `"${mark}" points to a plan nobody can read here: write the reason`
                }
            ]
        );
    });
});
