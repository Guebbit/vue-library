/**
 * `scripts/docs/code-citations.ts` — the `docs/…` links cited outside `docs/`, run through the
 * same function `check-references.ts` calls, against a scratch tree and its file list.
 */
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { deadCodeCitations, headingSlugs } from '../../../../scripts/docs/code-citations';

describe('headingSlugs', () => {
    it('reads a block of code to its own fence, also when it shows a shorter one', () => {
        const page = [
            '# Page',
            '',
            '````md',
            '```ts',
            '# in the inner block',
            '```',
            '# in the outer block',
            '````',
            '',
            '- a list',
            '',
            '    ```sh',
            '    # in a list',
            '    ```',
            '',
            '## After'
        ].join('\n');

        expect([...headingSlugs(page)]).toEqual(['page', 'after']);
        // The inner fence alone: an odd number of marks turns the page inside out.
        expect([...headingSlugs(page.replace('\n```\n', '\n'))]).toEqual(['page', 'after']);
    });
});

describe('deadCodeCitations', () => {
    /** A scratch tree, so the case controls exactly which pages and citing files exist. */
    let root: string;

    /** Writes `files` under the scratch root and returns their list. */
    const track = async (files: Record<string, string>): Promise<string[]> => {
        for (const [file, text] of Object.entries(files)) {
            await mkdir(path.dirname(path.join(root, file)), { recursive: true });
            await writeFile(path.join(root, file), text);
        }
        return Object.keys(files);
    };

    beforeEach(async () => {
        root = await mkdtemp(path.join(os.tmpdir(), 'code-citations-'));
    });

    afterEach(() => rm(root, { recursive: true, force: true }));

    it('accepts a cited page and a cited anchor that is one of its headings', async () => {
        const files = await track({
            'docs/guide/theming.md': '# Theming\n\n## Which file wins\n',
            'src/a.ts': '// See: docs/guide/theming.md#which-file-wins\n',
            '.github/workflows/a.yml': '# docs/guide/theming.md\n'
        });

        expect(deadCodeCitations(root, files)).toEqual([]);
    });

    it('reports an anchor that no heading of the page answers to', async () => {
        const files = await track({
            'docs/guide/theming.md': '# Theming\n\n## Colours\n',
            'src/a.ts': '// See: docs/guide/theming.md#renamed-heading\n'
        });

        expect(deadCodeCitations(root, files)).toEqual([
            'src/a.ts: docs/guide/theming.md#renamed-heading'
        ]);
    });

    it('reports a page that does not exist, and ignores sentence punctuation after it', async () => {
        const files = await track({
            'docs/guide/theming.md': '# Theming\n',
            'scripts/x.ts': '// see docs/guide/gone.md#x.\n'
        });

        expect(deadCodeCitations(root, files)).toEqual(['scripts/x.ts: docs/guide/gone.md#x']);
    });

    it("leaves a URL and another repo's page alone", async () => {
        const files = await track({
            'src/a.ts': '// https://example.com/docs/nope.md\n// css-ui/docs/guide/other.md#x\n'
        });

        expect(deadCodeCitations(root, files)).toEqual([]);
    });
});
