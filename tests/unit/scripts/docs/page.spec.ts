/**
 * The Markdown step of the docs: what a page of ours becomes, and which page stops the build. It
 * runs on VitePress's own renderer, as the site does.
 */
// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createMarkdownRenderer, type MarkdownEnv, type MarkdownRenderer } from 'vitepress';
import { beforeAll, describe, expect, it } from 'vitest';
import { createCodeFiles } from '../../../../docs/.vitepress/theme/markdown/code-files';
import type { PageSources } from '../../../../docs/.vitepress/theme/markdown/context';
import { importBlock, startCodeOf } from '../../../../docs/.vitepress/theme/markdown/import-block';
import { renderForSearch, siteMarkdown } from '../../../../docs/.vitepress/theme/markdown/index';
import type {
    ApiComponent,
    ApiFile,
    ApiProp,
    ApiVariable
} from '../../../../scripts/docs/api/types';
import { apiFiles } from '../../../../scripts/docs/api';
import { CATEGORIES, TAGS } from '../../../../scripts/docs/catalog/words';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { FIXTURE, type SiteFolder } from '../../../../scripts/docs/sources';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';

/** Two made-up members of css-ui's `card-fan`, with the fixture's source files. */
const FAN: SiteFolder = {
    folder: 'card-fan',
    level: 'organism',
    components: ['UiCardFan', 'UiCardFanCard'].map((name) => ({
        ...FIXTURE.components[0],
        name
    }))
};

/** A made-up folder css-ui does not have: nobody ever writes a playground for it. */
const BARE: SiteFolder = {
    folder: 'bare',
    level: 'atom',
    components: [{ ...FIXTURE.components[0], name: 'UiBare' }]
};

/** A folder an app can import, unlike the fixture. */
const BUTTON: SiteFolder = {
    folder: 'button',
    level: 'atom',
    components: [{ ...FIXTURE.components[0], name: 'UiButton' }]
};

/** One member of a folder. */
const member = (name: string, more: Partial<ApiComponent> = {}): ApiComponent => ({
    name,
    description: '',
    props: [
        {
            name: 'spreadAngle',
            type: "'a' | 'b'",
            kind: 'choice',
            values: ['a', 'b'],
            required: true,
            description: 'How far, in `<deg>` or <b>{{ words }}</b>.'
        }
    ],
    slots: [],
    events: [],
    classes: [],
    parts: [],
    hostClasses: [],
    variables: [],
    ...more
});

/** A prop of the API data. */
const prop = (name: string, more: Partial<ApiProp> = {}): ApiProp => ({
    name,
    type: 'string',
    kind: 'text',
    required: false,
    description: 'c',
    ...more
});

/** One variable per thing the "Takes" column can say of css. */
const VARIABLES: ApiVariable[] = [
    { name: 'corner', start: '`6px`' },
    { name: 'padding', start: '`8px`', single: true as const },
    { name: 'radius', start: '`6px`', single: true as const, freedBy: 'image-radius' },
    { name: 'thickness', start: '`11%`', single: true as const },
    { name: 'fade', start: '`3em`, steep `12%`', single: true as const },
    { name: 'tint', start: '`6%`', single: true as const, share: true as const },
    { name: 'turn', start: '`5deg`', single: true as const },
    { name: 'shape', start: '`4 / 3`', single: true as const }
].map((variable) => ({
    css: `--bare-${variable.name}`,
    type: 'css',
    description: 'c',
    ...variable
}));

/** The catalogue's row of a folder. */
const row = (folder: string, bases: string[]): PageSources['catalog']['items'][number] => ({
    folder,
    title: folder,
    level: 'atom',
    components: [],
    description: '',
    category: 'panels',
    tags: [],
    keywords: '',
    bases
});

let renderer: MarkdownRenderer;

/** Renders a page as the site does. */
const render = (text: string, frontmatter: Record<string, unknown> = {}): string => {
    const environment: MarkdownEnv = {
        path: path.join(ROOT, 'docs/components/x.md'),
        relativePath: 'components/x.md',
        cleanUrls: false,
        frontmatter
    };
    const html = renderer.render(text, environment);
    // VitePress takes the script blocks out of the html, for the page's component.
    const scripts = environment.sfcBlocks?.scripts.map(({ content }) => content) ?? [];
    return [html, ...scripts].join('\n');
};

/** The code files the pages ask for. */
const codeFiles = createCodeFiles();

/** One of them, as the browser gets it. */
const codeAt = (address: string): string =>
    codeFiles.toPage(address, (markdown) => renderer.render(markdown, {}));

/** The names of its tabs. */
const tabsOf = (page: string): string[] =>
    [...page.matchAll(/<label data-title="([^"]*)"/g)].map(([, title]) => title);

beforeAll(async () => {
    const [fixture] = Object.values(await apiFiles(ROOT, [FIXTURE]));
    const files: Record<string, ApiFile> = {
        fixture: JSON.parse(fixture) as ApiFile,
        button: { folder: 'button', level: 'atom', types: [], components: [member('UiButton')] },
        bare: {
            folder: 'bare',
            level: 'atom',
            types: [],
            components: [member('UiBare', { variables: VARIABLES })]
        },
        'card-fan': {
            folder: 'card-fan',
            level: 'organism',
            types: [
                {
                    name: 'FanSide',
                    description: 'One side.',
                    fields: [{ name: 'at', type: 'string', required: true, description: 'Where.' }]
                },
                { name: 'FanOther', description: 'Another.', type: 'FanSide | null', fields: [] }
            ],
            components: [
                member('UiCardFan', {
                    props: [
                        ...member('').props,
                        prop('side', { type: 'FanSide', kind: 'other' }),
                        prop('animate', { type: "'once'", values: ['once'], unset: 'still' }),
                        prop('size', { type: "'sm' | 'md'", values: ['sm', 'md'], unset: 'md' }),
                        prop('tag', { default: "'div'" })
                    ],
                    slots: [{ name: 'default', type: '', description: 'The cards.' }],
                    events: [{ name: 'turn', type: '', description: 'It turned.' }]
                }),
                member('UiCardFanCard')
            ]
        }
    };
    renderer = await createMarkdownRenderer(path.join(ROOT, 'docs'), {
        config: siteMarkdown({
            folders: [FIXTURE, FAN, BARE, BUTTON],
            catalog: {
                items: [
                    row('card', []),
                    row('card-fan', ['card', 'list']),
                    row('card-x', ['card-fan'])
                ],
                categories: CATEGORIES,
                tags: TAGS
            },
            readApi: (folder) => files[folder],
            codeFiles
        })
    });
});

describe('<Demo>', () => {
    it('draws one tile per region, and its code from the file', () => {
        const html = render('<Demo name="fixture/button-tonal-default" only="icon,default" />');

        expect(html).toContain('<template #tile-0><Import0 /></template>');
        expect(html).toContain(':labels="[&quot;icon&quot;,&quot;default&quot;]"');
        expect(html).toMatch(/import Import0 from '.*fixture\/button-tonal-default\.icon\.vue';/);
        expect(html).toContain('code="/code/fixture/button-tonal-default.icon.default.html"');
        expect(tabsOf(codeAt('/code/fixture/button-tonal-default.icon.default.html'))).toEqual([
            'icon',
            'default',
            'Full file'
        ]);
    });

    it('keeps the code out of the page, in a page of its own', () => {
        const html = render('<Demo name="fixture/button-tonal-default" />\n\nAfter `it`.');
        const page = codeAt('/code/fixture/button-tonal-default.html');

        expect(html).not.toContain('<span');
        expect(html).toContain('After <code>it</code>.');
        expect(page).toMatch(/^<!doctype html>\n<html lang="en">/);
        expect(page).toContain('<title>fixture/button-tonal-default · vue-ui</title>');
        expect(/<main>(.*)<\/main>/s.exec(page)![1].match(/<span/g)?.length).toBeGreaterThan(50);
    });

    it('leaves the code of the page itself as it is', () => {
        const html = render('```ts\nconst one = 1;\n```');

        expect(html).toContain('<span');
        expect(html).not.toContain('v-html');
    });

    it('imports the same region once', () => {
        const tag = '<Demo name="fixture/vue-press" />';

        expect(render(`${tag}\n\n${tag}`).match(/^import /gm)).toHaveLength(1);
    });

    it('stays text inside a block of code', () => {
        expect(render('```md\n<Demo name="no/file" />\n```')).toContain('no/file');
    });
});

describe('the code files', () => {
    it('are written side by side, a folder per component', () => {
        const files = createCodeFiles();
        const root = scratchFolder({});
        const address = files.add('button/source', () => 'the code');
        files.writeTo(root, (markdown) => `<pre>${markdown}</pre>`);

        expect(files.has(address)).toBe(true);
        expect(files.has('/code/button/other.html')).toBe(false);
        expect(readFileSync(path.join(root, 'code/button/source.html'), 'utf8')).toContain(
            '<main><pre>the code</pre></main>'
        );
    });

    it('are read anew each time, for the dev server', () => {
        const files = createCodeFiles();
        let text = 'one';
        const address = files.add('x', () => text);
        const read = (): string => files.toPage(address, (markdown) => markdown);

        expect(read()).toContain('<main>one</main>');

        text = 'two';

        expect(read()).toContain('<main>two</main>');
    });
});

describe('a demo that moves', () => {
    it.each([
        ['fixture/ours-variant', false],
        ['animation-map-pin-pulse/animation-map-pin-pulse-default', true],
        ['fixture/button-tonal-default', true]
    ])('has a Play button where its motion waits or has ended: %s', (name, plays) => {
        expect(/<LiveDemo [^>]*\bplays\b/.test(render(`<Demo name="${name}" />`))).toBe(plays);
    });

    it('has no colour role where the page says so', () => {
        expect(render('<Demo name="fixture/vue-press" no-role />')).toMatch(
            /<LiveDemo [^>]*\bno-role\b/
        );
    });

    it('writes the caption of a region, not its name', () => {
        const html = render(
            '<Demo name="animation-status-circle/animation-status-circle-default" only="active" />'
        );

        expect(html).toContain(':labels="[&quot;always&quot;]"');
        expect(
            tabsOf(
                codeAt('/code/animation-status-circle/animation-status-circle-default.active.html')
            )
        ).toContain('always');
    });
});

describe('the word "engaged"', () => {
    it('is explained where a page first writes it, and only there', () => {
        const html = render('`engaged` is code.\n\nEngaged, it fills. Once more engaged.');

        expect(html).toContain('<code>engaged</code> is code.');
        expect(html).toContain(
            'Engaged (hovered, focused or active), it fills. Once more engaged.'
        );
    });
});

describe('"Import"', () => {
    const demo = '<Demo name="fixture/vue-press" />';

    it('stands under the first demo, with every css file and the way without them', () => {
        const html = render(`# X\n\n${demo}\n\n## More\n\n${demo}`, {
            component: 'button',
            description: 'd'
        });

        expect(html.match(/<h2 id="import"/g)).toHaveLength(1);
        expect(html.indexOf('</LiveDemo>')).toBeLessThan(html.indexOf('id="import"'));
        expect(html.indexOf('id="import"')).toBeLessThan(html.indexOf('id="more"'));
        expect(html).toContain('@guebbit/css-ui/dist/atoms/button.css');
        expect(html).toContain('href="/guide/resolver.html"');
    });

    it('names what the code under it uses: components, their css, and functions', () => {
        const code = [
            '# X',
            demo,
            '```vue-html',
            '<UiBare :class="animationTrapezoidHostClass()"><UiButton /></UiBare>',
            '```',
            '## More',
            '```vue-html',
            '<UiCard />',
            '```'
        ].join('\n');
        const text = importBlock(BUTTON, [], startCodeOf(code));

        expect(text).toContain(
            [
                'import {',
                '    UiButton,',
                '    UiBare,',
                '    animationTrapezoidHostClass',
                "} from '@guebbit/vue-ui';"
            ].join('\n')
        );
        expect(text).toContain('but no function: import `animationTrapezoidHostClass` yourself');
        expect(importBlock(BUTTON, [], '<UiCard />')).toContain('dist/atoms/card.css');
        expect(importBlock(BUTTON, [])).not.toContain('function');
    });

    it('speaks of the roles file only where a component has `color`', () => {
        const text = (props: ReturnType<typeof prop>[]): string =>
            importBlock(BUTTON, [member('UiButton', { props })]);

        expect(text([prop('color')])).toContain('dist/roles.css');
        expect(text([prop('size')])).toContain('/guide/resolver');
        expect(text([prop('size')])).not.toContain('dist/roles.css');
    });

    it('is not on the page of the private fixture', () => {
        expect(render(`# X\n\n${demo}`, { component: 'fixture', description: 'd' })).not.toContain(
            'id="import"'
        );
    });

    it.each([
        ['runs', 'it runs for ever'],
        ['still', 'it stands still']
    ])('says what a component without `animate` does: %s', (unset, words) => {
        const text = importBlock(BUTTON, [
            member('UiButton', { props: [prop('animate', { unset })] })
        ]);

        expect(text.startsWith('Without `animate`')).toBe(true);
        expect(text).toContain(words);
    });
});

describe('a page that points at nothing', () => {
    it.each([
        ['<Demo name="fixture/none" />', 'there is no docs/examples/fixture/none.vue'],
        [
            '<Demo name="fixture/button-tonal-default" only="none" />',
            'the example has no region "none". Its regions: default'
        ],
        ['<Demo name="../secret" />', 'there is no docs/examples/../secret.vue'],
        ['<Demo />', 'needs name="…"'],
        ['<Demo name="a/b" size="1" />', 'has no attribute "size"'],
        ['<Demo name="a/b">', 'write it on one line'],
        ['<Playground of="UiNone" />', 'there is no component "UiNone"'],
        ['<Playground of="UiBare" />', 'there is no docs/examples/bare/vue-playground.vue'],
        ['<Api name="none" />', 'there is no component in a folder "none"']
    ])('stops the build: %s', (tag, message) => {
        expect(() => render(`# X\n\n${tag}`)).toThrow(`docs/components/x.md: ${tag}: ${message}`);
    });

    it('stops it for a script beside a tag, and for a missing title', () => {
        expect(() =>
            render('<Demo name="fixture/vue-press" />\n\n<script setup lang="ts">\n</script>')
        ).toThrow('docs/components/x.md: a page with a tag has no <script setup> of its own');
        // In a block of code it is only shown.
        expect(
            render(
                '<Demo name="fixture/vue-press" />\n\n```vue\n<script setup lang="ts">\n</script>\n```'
            )
        ).toContain('setup');
        expect(() => render('text', { component: 'fixture', description: 'd' })).toThrow(
            'it has no # heading'
        );
        expect(() => render('# X', { component: 'fixture' })).toThrow('a description');
    });
});

describe("the fixture's page", () => {
    it('has the intro, the tables and the source, and nothing of css-ui', () => {
        const html = render('# Fixture\n\n<Api name="fixture" />', {
            component: 'fixture',
            description: 'The *private* one.'
        });

        expect(html).toContain('<PageIntro level="atom">\n<p>The <em>private</em> one.</p>');
        expect([...html.matchAll(/<h2 id="([^"]+)"/g)].map(([, id]) => id)).toEqual([
            'props',
            'slots',
            'events',
            'classes',
            'variables',
            'source'
        ]);
        expect(html).toContain('the default, no class');
        expect(html).toContain('<code>use-&lt;color&gt;</code>');
        expect(html).toContain(
            '<SourceCode address="/code/fixture/source.html" :files="[&quot;UiFixture.tsx&quot;]" />'
        );
        expect(tabsOf(codeAt('/code/fixture/source.html'))).toEqual(['UiFixture.tsx']);
        expect(html).not.toContain('github.com/Guebbit/css-ui');
        expect(html).not.toContain('RelatedComponents');
    });
});

describe('the page of a family', () => {
    it('has a heading per component, only the sections with rows, and its relations', () => {
        const html = render('# Fan\n\n<Api name="card-fan" />', {
            component: 'card-fan',
            description: 'A fan.'
        });

        expect([...html.matchAll(/<h[23] id="([^"]+)"/g)].map(([, id]) => id)).toEqual([
            'props',
            'uicardfan',
            'uicardfancard',
            'types',
            'slots',
            'uicardfan-1',
            'events',
            'uicardfan-2',
            'source'
        ]);
        expect(html).toContain('category="Lists &amp; panels"');
        expect(html).toContain('kind="bases" :folders="[&quot;card&quot;]"');
        expect(html).toContain('kind="users" :folders="[&quot;card-x&quot;]"');
        expect(html).toContain(
            'https://github.com/Guebbit/css-ui/blob/main/docs/components/organisms/card-fan.md'
        );
    });

    it('says in the Default column what happens without a prop', () => {
        const html = render('<Api name="card-fan" />');

        /** The Default cell of a prop. */
        const start = (name: string): string | undefined =>
            new RegExp(`<code>${name}</code></td>.*?data-label="Default">(.*?)</td>`, 's').exec(
                html
            )?.[1];

        expect(start('spreadAngle')).toBe('required');
        expect(start('side')).toBe('none');
        expect(start('animate')).toBe('still');
        expect(start('size')).toBe('<code>md</code>');
        expect(start('tag')).toContain("'div'");
    });

    it('says what a variable takes, and how one length may be several', () => {
        const html = render('<Api name="bare" />');
        const cells = [...html.matchAll(/data-label="Takes">(.*?)<\/td>/g)].map(([, cell]) => cell);

        expect(cells).toEqual([
            'any css value',
            'one length',
            'one length; several values: set <code>image-radius</code> too',
            'one length or percentage',
            'one length or percentage',
            'one percentage',
            'one angle',
            'one ratio'
        ]);
    });

    it('shows the types its tables name, and links to them', () => {
        const html = render('<Api name="card-fan" />');

        expect(html).toMatch(/<a href="#type-fanside"[^>]*><code class="api-type"[^>]*>FanSide/);
        expect(html).toContain('id="type-fanother"');
        expect(html).toContain('Where.');
    });

    it('leaves out a column nobody filled', () => {
        const html = render('<Api name="card-fan" />');

        expect(html).toContain('>Slot</th>');
        expect(html).not.toContain('>Slot props</th>');
        expect(html).not.toContain('>Sends</th>');
    });

    it('gives every cell its role and the name of its column, for a phone', () => {
        const html = render('<Api name="card-fan" />');

        expect(html).toContain('role="table"');
        expect(html).toContain('role="columnheader"');
        expect(html).toMatch(/<td role="cell" data-label="Description"/);
    });

    it('writes a type and a description as text, never as markup', () => {
        const html = render('<Api name="card-fan" />');

        expect(html).toContain("'a' | 'b'");
        expect(html).toContain('<code>&lt;deg&gt;</code>');
        expect(html).toContain('&lt;b&gt;&#123;&#123; words }}&lt;/b&gt;');
    });
});

/** What the search reads of a page. */
const index = (text: string, frontmatter: Record<string, unknown>): string =>
    renderForSearch(
        text,
        {
            path: path.join(ROOT, 'docs/components/x.md'),
            relativePath: 'components/x.md',
            frontmatter
        },
        renderer
    );

describe('the search', () => {
    it('finds the props of a component, without its code', () => {
        const html = index(
            '# Fan\n\n<Demo name="fixture/vue-press" />\n\n<Api name="card-fan" />',
            {
                component: 'card-fan',
                description: 'A fan.'
            }
        );

        expect(html).toContain('spreadAngle');
        expect(html).not.toContain('data-title');
        expect(html).not.toContain('id="source"');
    });

    it('finds a component by its keywords, and no css class', () => {
        const html = index('# Fixture\n\n<Api name="fixture" />', {
            component: 'fixture',
            description: 'd',
            keywords: 'spinner'
        });

        expect(html).toContain('spinner');
        expect(html).not.toContain('id="classes"');
    });

    it('finds nothing of a page with search: false', () => {
        expect(
            index('# Fixture\n\n<Api name="fixture" />', {
                component: 'fixture',
                description: 'd',
                search: false
            })
        ).toBe('');
    });
});
