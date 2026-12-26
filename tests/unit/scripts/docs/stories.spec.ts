import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { pageOf, storiesOf } from '../../../../docs/.vitepress/theme/demo/stories';
import { ROOT } from '../../../../scripts/docs/repo-references';

const pages = globSync('docs/{components,recipes,guide}/*.md', { cwd: ROOT }).toSorted();

const read = (page: string) => storiesOf(page, readFileSync(path.join(ROOT, page), 'utf8'));

describe('the stories of a page', () => {
    it('are one for each demo and playground, with a name and an id of their own', () => {
        const ids = pages.flatMap((page) => read(page).map(({ id }) => id));

        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.length).toBeGreaterThan(500);
    });

    it.each(pages)('%s: no two stories have one name, and every example is there', (page) => {
        const stories = read(page);
        const labels = stories.map(({ label }) => label);

        expect(new Set(labels).size).toBe(labels.length);
        // The second half says what is seen: not the kind of file, nor how often it was shown.
        expect(
            labels.filter((label) => /: (?:.* )?(?:vue|more|example|\d+)(?: |$)/.test(label))
        ).toEqual([]);
        expect(stories.filter(({ file }) => !existsSync(file))).toEqual([]);
    });

    it('are named after the heading above them, a second one by its example too', () => {
        const page = [
            '# Button',
            '<Demo name="button/button-showcase-default" only="filled" />',
            '### UiButton',
            '<Playground of="UiButton" />',
            '### Sizes',
            '<Demo name="button/button-sizes-default" />',
            '<Demo name="button/button-sizes-icons-default" min="6em" wide />',
            '```vue',
            '<Demo name="button/in-code" />',
            '```'
        ].join('\n');

        expect(
            storiesOf('docs/components/button.md', page).map(({ id, label }) => [id, label])
        ).toEqual([
            ['button--showcase', 'Overview'],
            ['button--playground-button', 'Playground: UiButton'],
            ['button--sizes', 'Sizes'],
            ['button--sizes-icons', 'Sizes: icons']
        ]);
    });

    it('are named by what is seen where the example has a name for files only', () => {
        const page = [
            '# Card',
            '### Alerts',
            '<Demo name="card/card-alert-default" only="top-center-icon,left-icon" />',
            '<Demo name="card/card-alert-primary" />',
            '### Links',
            '<Demo name="card-foil/card-foil-links-default" />',
            // Its first region is `to`, with the caption "a route".
            '<Demo name="card-foil/vue-link" />'
        ].join('\n');

        expect(
            storiesOf('docs/components/card.md', page).map(({ id, label }) => [id, label])
        ).toEqual([
            ['card--alert', 'Alerts: top center icon'],
            ['card--alert-primary', 'Alerts: primary'],
            ['card--foil-links', 'Links: foil'],
            ['card--vue-link', 'Links: a route']
        ]);
    });

    it('are none where the page is of another kind', () => {
        expect(pageOf('docs/library/fixture.md')).toBeUndefined();
        expect(storiesOf('index.md', '<Demo name="button/button-sizes-default" />')).toEqual([]);
    });
});
