/**
 * @module
 * What Playwright starts beside the browsers: the page's server and, where WebKit cannot start on
 * this computer, a container with it.
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import type { PlaywrightTestConfig } from '@playwright/test';
import { isWebkitInContainer, pageUrl, portOf, type VisualEnvironment } from './projects';

/** The repo root. */
const ROOT = path.resolve(import.meta.dirname, '../../..');

/** Playwright's own image, of the very version that is installed: client and server must match. */
const webkitImage = (): string => {
    const file = path.join(ROOT, 'node_modules/@playwright/test/package.json');
    const { version } = JSON.parse(readFileSync(file, 'utf8')) as { version: string };
    return `mcr.microsoft.com/playwright:v${version}-noble`;
};

/**
 * The command that serves our source. Module by module it starts at once, but a test with a page of
 * its own then asks for nearly 300 files; a build takes two seconds and saves a whole run twelve.
 *
 * @param port - where
 * @param args - Playwright's arguments
 */
const pageCommand = (port: number, args: readonly string[]): string =>
    args.some((argument) => /^(?:-g|--grep)/.test(argument))
        ? `npx vite --config tests/browser/vite.config.ts --port ${port}`
        : 'node tests/browser/serve-page.ts';

/**
 * The servers of the Playwright config.
 *
 * @param environment - `process.env`
 * @param args - Playwright's arguments: only a run without `--grep` builds the page
 */
export const createServers = (
    environment: VisualEnvironment,
    args: readonly string[]
): Exclude<PlaywrightTestConfig['webServer'], undefined> => {
    const port = portOf(environment);
    const page = {
        command: pageCommand(port, args),
        // Vite builds for users otherwise, without the warnings `stage.ts` listens to.
        env: { NODE_ENV: 'development' },
        url: pageUrl(environment),
        // Another checkout's server would show its own source.
        reuseExistingServer: false
    };
    if (!isWebkitInContainer(environment)) return [page];
    const container = [
        'docker run --rm --init --pull=never',
        `--name vue-ui-webkit-${port + 1}`,
        '--label vue-ui=visual',
        `--publish 127.0.0.1:${port + 1}:${port + 1}`,
        // The image has the browsers, the repo has Playwright.
        `--volume "${ROOT}/node_modules:/work/node_modules:ro" --workdir /work`,
        webkitImage(),
        // A killed run cannot stop it, so it ends by itself. A server that is still closing a browser
        // hears SIGTERM and stays: two seconds later it is killed.
        `timeout --kill-after=2 1800 node node_modules/playwright/cli.js run-server --port ${port + 1} --host 0.0.0.0`
    ];
    return [
        page,
        {
            command: container.join(' '),
            port: port + 1,
            reuseExistingServer: false,
            // The container goes when its server is told to stop, not when it is killed.
            gracefulShutdown: { signal: 'SIGTERM', timeout: 10_000 }
        }
    ];
};

/**
 * Why a port cannot be used, in words.
 *
 * @param port - the port
 * @param error - what Node said: `EADDRINUSE`, or `EACCES` below 1024
 */
export const portError = (port: number, error: NodeJS.ErrnoException): Error =>
    new Error(
        error.code === 'EADDRINUSE'
            ? `Port ${port} is taken, perhaps by the tests of another checkout. Choose another: VISUAL_PORT=<number>`
            : `Port ${port} cannot be used: ${error.message}. Choose another: VISUAL_PORT=<number>`,
        { cause: error }
    );

/** Refuses a port something listens on. */
const checkPort = (port: number): Promise<void> =>
    new Promise((resolve, reject) => {
        const probe = createServer();
        probe.once('error', (error) => reject(portError(port, error)));
        probe.listen(port, '127.0.0.1', () => probe.close(() => resolve()));
    });

/**
 * Checks what the servers need, before Playwright starts them.
 *
 * @param environment - `process.env`
 * @throws {Error} when a port is taken or the image is not on this computer
 */
export const checkServers = async (environment: VisualEnvironment): Promise<void> => {
    const port = portOf(environment);
    await checkPort(port);
    if (!isWebkitInContainer(environment)) return;
    await checkPort(port + 1);
    const image = webkitImage();
    const { status } = spawnSync('docker', ['image', 'inspect', image], { stdio: 'ignore' });
    if (status !== 0)
        throw new Error(
            `VISUAL_WEBKIT=container needs an image that is not here (2.6 GB): docker pull ${image}`
        );
};
