/**
 * `tests/support/examples/fenced-blocks.ts`: no block of a page is passed over, whatever stands
 * behind its language.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { fencedBlocks } from '../../support/examples/fenced-blocks';

describe('fencedBlocks', () => {
    it.each(['ts', 'ts{1}', 'ts {1,3-4}', 'ts:line-numbers', 'ts [vite.config.ts]'])(
        'sees a block that opens with %s',
        (opening) => {
            expect(fencedBlocks(`Text\n\n\`\`\`${opening}\nconst a = 1;\n\`\`\`\n`)).toEqual([
                { language: 'ts', code: 'const a = 1;\n' }
            ]);
        }
    );

    it('sees one in a list, one after the other, and one that shows another', () => {
        const page = [
            '- A step:',
            '  ```sh',
            '  npm ci',
            '  ```',
            '```vue-html{2}',
            '<b />',
            '```',
            '````md',
            '```ts',
            'x',
            '```',
            '````'
        ].join('\n');

        expect(fencedBlocks(page)).toEqual([
            { language: 'sh', code: '  npm ci\n' },
            { language: 'vue-html', code: '<b />\n' },
            { language: 'md', code: '```ts\nx\n```\n' }
        ]);
    });

    it('gives the languages asked for', () => {
        const page = '```ts\na\n```\n```sh\nb\n```\n```vue\nc\n```';

        expect(fencedBlocks(page, 'ts', 'vue').map(({ code }) => code)).toEqual(['a\n', 'c\n']);
    });
});
