/**
 * @module
 * The built docs site as the browser tests open it: a server per file, a page that is awake, and the
 * parts of a playground by their names.
 */
import { existsSync, globSync, readFileSync } from 'node:fs';
import type { IncomingMessage } from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { type Locator, type Page, test } from '@playwright/test';
import { serve } from 'vitepress';
import { ROOT } from '../../../scripts/docs/repo-references';
import { closeNetwork } from './stage';

/** The page of the private component the site is tried on. */
export const FIXTURE = '/library/fixture.html';

/** The site's server, once it runs. */
let server: Awaited<ReturnType<typeof serve>>['server'] | undefined;

/** Serves the built site for the tests of one file. Call it once, at the top of the file. */
export const serveSite = (): void => {
    test.beforeAll(async () => {
        if (!existsSync(path.join(ROOT, 'docs/.vitepress/dist/library/fixture.html')))
            throw new Error('There is no built docs site: run npm run docs:build first.');
        // Port 0 is any free one: each worker has a server of its own.
        ({ server } = await serve({ root: path.join(ROOT, 'docs'), port: 0 }));
        if (!server.listening) await new Promise((resolve) => server!.once('listening', resolve));
        // It packs the style sheet anew for each page, and Brotli takes a second for that: gzip does not.
        server.prependListener('request', ({ headers }: IncomingMessage) => {
            headers['accept-encoding'] = 'gzip';
        });
    });

    test.afterAll(() => {
        server?.close();
    });
};

/** Opens a page of the site; everything its console says goes into the list given back. */
export const open = async (page: Page, address: string): Promise<string[]> => {
    const said: string[] = [];
    page.on('console', (message) => said.push(message.text()));
    page.on('pageerror', (error) => said.push(error.message));
    const origin = `http://127.0.0.1:${(server!.address() as AddressInfo).port}`;
    // A slow server elsewhere is no fault of the site: Safari waits for a whole film.
    await closeNetwork(page, origin);
    await page.goto(origin + address);
    return said;
};

/** Opens a page and waits until its controls answer. */
export const openLive = async (page: Page, address: string): Promise<string[]> => {
    const said = await open(page, address);
    // The width slider learns its room when the page wakes up; the search button stands in for the
    // home page, which has no demo.
    await page.waitForFunction(
        () => '__vue_app__' in document.querySelector('#app')! && document.readyState === 'complete'
    );
    return said;
};

/** The pages of the site whose text answers a question, by their address. */
export const pagesWhere = (isAsked: (text: string) => boolean): string[] =>
    globSync('{components,guide,library,recipes}/**/*.md', { cwd: path.join(ROOT, 'docs') })
        .filter((file) => isAsked(readFileSync(path.join(ROOT, 'docs', file), 'utf8')))
        .map((file) => `/${file.replace(/\.md$/, '.html')}`);

/** The box of a playground: the fixture's, or another component's. */
export const playground = (page: Page, component = 'UiFixture'): Locator =>
    page.getByRole('group', { name: `Playground of ${component}`, exact: true });

/** The live component in the playground of the fixture. */
export const live = (page: Page): Locator => playground(page).locator('.demo-live > *');

/** The code the playground of the fixture shows. */
export const code = (page: Page): Locator => playground(page).locator('.demo-code code');
