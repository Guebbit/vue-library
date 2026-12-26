/**
 * Which browser runs what, from the `VISUAL_…` variables, and which folders must have an
 * accessibility snapshot.
 */
// @vitest-environment node
import { createServer } from 'node:net';
import { describe, expect, it, onTestFinished } from 'vitest';
import {
    chosenBrowsers,
    createProjects,
    ENGINES_ONLY,
    pageUrl
} from '../../support/browser/projects';
import { checkServers, createServers, portError } from '../../support/browser/servers';
import { foldersToSnapshot, listSnapshots } from '../../support/browser/snapshots';

/** One project of the config. */
const project = (name: string, environment = {}) =>
    createProjects(environment).find((one) => one.name === name);

/** The commands of the servers. */
const commands = (environment = {}, args: string[] = []) =>
    [createServers(environment, args)].flat().map(({ command }) => command);

describe('the browsers', () => {
    it('are all three, in one window', () => {
        const projects = createProjects({});

        expect(projects.map(({ name }) => name)).toEqual(['chromium', 'firefox', 'webkit']);
        for (const { use } of projects)
            expect(use).toMatchObject({
                viewport: { width: 1280, height: 720 },
                deviceScaleFactor: 1,
                colorScheme: 'light'
            });
    });

    it('are those of VISUAL_BROWSERS', () => {
        expect(chosenBrowsers({ VISUAL_BROWSERS: 'firefox, chromium' })).toEqual([
            'chromium',
            'firefox'
        ]);
        expect(() => chosenBrowsers({ VISUAL_BROWSERS: 'chrome' })).toThrow(
            'VISUAL_BROWSERS names "chrome"'
        );
    });

    it('take the Chromium of VISUAL_CHROMIUM', () => {
        expect(project('chromium')?.use?.launchOptions).not.toHaveProperty('executablePath');
        expect(project('chromium', { VISUAL_CHROMIUM: '/usr/bin/chromium' })?.use).toMatchObject({
            launchOptions: { executablePath: '/usr/bin/chromium' }
        });
    });
});

describe('what Firefox and WebKit run', () => {
    it.each([
        ['webkit compare.spec.ts input/input-default#text', true],
        ['webkit axe.spec.ts light field/field-default', true],
        ['webkit keyboard/input-choice.spec.ts input-choice/vue-group', true],
        ['webkit keyboard/button.spec.ts button/vue-toggle @engines', true],
        ['webkit compare.spec.ts button/button-default', false],
        ['webkit keyboard/input.spec.ts button/vue-toggle', false],
        ['webkit compare.spec.ts card-input/x', false]
    ])('%s: %s', (title, runs) => {
        expect(ENGINES_ONLY.test(title)).toBe(runs);
    });

    it('leaves Chromium everything, and the snapshots to it alone', () => {
        expect(project('chromium')).not.toHaveProperty('grep');
        expect(project('chromium')).not.toHaveProperty('testIgnore');
        for (const name of ['firefox', 'webkit'])
            expect(project(name)).toMatchObject({
                grep: ENGINES_ONLY,
                testIgnore: '**/snapshots.spec.ts'
            });
    });
});

describe('the servers', () => {
    it('are the page alone, on the port of VISUAL_PORT', () => {
        expect(commands({ VISUAL_PORT: '5000' })).toHaveLength(1);
        expect(pageUrl({ VISUAL_PORT: '5000' })).toContain('http://127.0.0.1:5000/');
        expect(() => pageUrl({ VISUAL_PORT: 'x' })).toThrow('VISUAL_PORT="x" is no port');
    });

    it('build the page for a whole run, and serve it at once for a part', () => {
        expect(commands()).toEqual(['node tests/browser/serve-page.ts']);
        for (const args of [['-g', 'button/'], ['--grep', 'button/'], ['--grep=button/']])
            expect(commands({ VISUAL_PORT: '5000' }, args)).toEqual([
                expect.stringContaining('vite.config.ts --port 5000')
            ]);
    });

    it('add a container for WebKit, which never downloads', () => {
        const environment = { VISUAL_WEBKIT: 'container', VISUAL_PORT: '5000' };

        expect(commands(environment)[1]).toMatch(
            /^docker run --rm .*--pull=never .*127\.0\.0\.1:5001:5001 .*\/node_modules:ro".*playwright:v[\d.]+-noble /
        );
        // It ends by itself, also when the server inside is deaf to the first signal.
        expect(commands(environment)[1]).toContain(' timeout --kill-after=2 1800 node ');
        expect(project('webkit', environment)?.use?.connectOptions?.wsEndpoint).toBe(
            'ws://127.0.0.1:5001/'
        );
        expect(project('webkit')?.use?.connectOptions).toBeUndefined();
    });

    it('add none when WebKit is left out, and refuse any other word', () => {
        const environment = { VISUAL_WEBKIT: 'container', VISUAL_BROWSERS: 'chromium' };

        expect(commands(environment)).toHaveLength(1);
        expect(() => commands({ VISUAL_WEBKIT: 'docker' })).toThrow('the only value is');
    });

    it('stop at a taken port, and name VISUAL_PORT', async () => {
        const other = createServer();
        await new Promise<void>((resolve) => {
            other.listen(0, '127.0.0.1', () => resolve());
        });
        onTestFinished(() => {
            other.close();
        });
        const { port } = other.address() as { port: number };

        await expect(checkServers({ VISUAL_PORT: String(port) })).rejects.toThrow(
            `Port ${port} is taken`
        );
        await expect(checkServers({ VISUAL_PORT: String(port) })).rejects.toThrow('VISUAL_PORT=');
    });

    it('do not call a port taken that is refused for another reason', () => {
        const refused = Object.assign(new Error('listen EACCES'), { code: 'EACCES' });
        const { message, cause } = portError(80, refused);

        expect(message).toContain('Port 80 cannot be used: listen EACCES');
        expect(message).not.toContain('taken');
        expect(cause).toBe(refused);
    });
});

describe('the accessibility snapshots', () => {
    it('are asked of forms, molecules and organisms', () => {
        expect(foldersToSnapshot(['button', 'card-book', 'input', 'list-opening-hours'])).toEqual([
            'card-book',
            'input',
            'list-opening-hours'
        ]);
    });

    it('are named after the drawing they describe', () => {
        expect(listSnapshots().map(({ title }) => title)).toContain(
            'fixture/button-tonal-default#icon-only'
        );
    });
});
