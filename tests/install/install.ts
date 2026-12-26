#!/usr/bin/env tsx
/**
 * The library installed for real — `npm run test:install`: the packed file and css-ui's, with npm, in
 * an empty folder outside the repo, where none of our `node_modules` is near. The app is the one of
 * `docs/guide/getting-started.md`. It is type-checked and built there, and a browser opens it.
 *
 * It asks the npm registry for Vue and the build tools, so it is no part of `npm run complete`.
 */
import { execFile } from 'node:child_process';
import {
    cpSync,
    existsSync,
    mkdirSync,
    mkdtempSync,
    readdirSync,
    readFileSync,
    rmSync,
    writeFileSync
} from 'node:fs';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';
import { preview } from 'vite';
import { z } from 'zod';

const ROOT = path.resolve(import.meta.dirname, '../..');

/** The app of the first page of the guide. */
const APP = path.join(ROOT, 'tests/package/apps/getting-started');

/** What an app has beside our two packages, in the versions of our lock file. */
const TOOLS = ['vue', 'vite', '@vitejs/plugin-vue', 'typescript', 'vue-tsc'];

/** Ends the running command on Ctrl-C, so that the clean-up below still happens. */
const stop = new AbortController();

for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => stop.abort());

const execute = promisify(execFile);

/** The environment without what `npm run` hands on: the settings of our `.npmrc` are not an app's. */
const environment = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !name.toLowerCase().startsWith('npm_'))
);

/** Runs a command to its end; its own words are in the error when it fails. */
const run = async (command: string, args: string[], cwd: string): Promise<void> => {
    console.log(`> ${[command, ...args].join(' ')}`);
    try {
        await execute(command, args, {
            cwd,
            env: environment,
            signal: stop.signal,
            maxBuffer: 16 * 1024 * 1024
        });
    } catch (error) {
        const { stdout = '', stderr = '' } = error as { stdout?: string; stderr?: string };
        throw new Error(`${command} ${args[0]} failed\n${stdout}${stderr}`.trim(), {
            cause: error
        });
    }
};

/** Reads a json file of the repo. */
const readJson = (file: string): unknown => JSON.parse(readFileSync(path.join(ROOT, file), 'utf8'));

/** The version of a package in our `node_modules`. */
const installedVersion = (name: string): string =>
    z.object({ version: z.string() }).parse(readJson(`node_modules/${name}/package.json`)).version;

/** An app of its own in `folder`: the files of the guide's app, and a `package.json`. */
const writeApp = (folder: string): void => {
    for (const file of ['index.html', 'vite.config.ts', 'tsconfig.app.json', 'src'])
        cpSync(path.join(APP, file), path.join(folder, file), { recursive: true });
    writeFileSync(
        path.join(folder, 'package.json'),
        JSON.stringify({
            name: 'getting-started',
            private: true,
            type: 'module',
            dependencies: Object.fromEntries(TOOLS.map((name) => [name, installedVersion(name)]))
        })
    );
};

/** Packs the library into `folder`, and gives the path of the file. */
const packLibrary = async (folder: string): Promise<string> => {
    mkdirSync(folder);
    // `--ignore-scripts`: packing must not run `prepare`.
    await run('npm', ['pack', '--ignore-scripts', '--pack-destination', folder], ROOT);
    return path.join(folder, readdirSync(folder)[0]);
};

/** The `rgb(…)` a browser prints for the `--primary` of the app's theme. */
const primaryColour = (): string => {
    const theme = readFileSync(path.join(APP, 'src/theme.css'), 'utf8');
    const [, red, green, blue] = /--primary: (\d+) (\d+) (\d+);/.exec(theme)!;
    return `rgb(${red}, ${green}, ${blue})`;
};

/**
 * Opens the built app in Chromium.
 *
 * @returns what is wrong with it, in words
 */
const look = async (folder: string): Promise<string[]> => {
    const problems: string[] = [];
    // Port 0: the computer gives a free one.
    const server = await preview({
        root: folder,
        configFile: false,
        logLevel: 'warn',
        preview: { port: 0, host: '127.0.0.1' }
    });
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        page.on('console', (message) => problems.push(`the console says: ${message.text()}`));
        page.on('pageerror', (error) => problems.push(`the page failed: ${error.message}`));
        const { port } = server.httpServer.address() as AddressInfo;
        await page.goto(`http://127.0.0.1:${String(port)}/`);
        const button = page.getByRole('button', { name: 'Clicked 0 times' });
        const colour = await button.evaluate(
            (element) => getComputedStyle(element).backgroundColor,
            undefined,
            { timeout: 5000 }
        );
        if (colour !== primaryColour())
            problems.push(`the button is ${colour}, the theme says ${primaryColour()}`);
        await button.click();
        if ((await page.getByRole('button', { name: 'Clicked 1 times' }).count()) !== 1)
            problems.push('a click does not count');
    } finally {
        await browser.close();
        await server.close();
    }
    return problems;
};

/** The whole check. */
const check = async (work: string): Promise<string[]> => {
    const library = await packLibrary(path.join(work, 'packed'));
    const { tarball } = z.object({ tarball: z.string() }).parse(readJson('vendor/origin.json'));
    const app = path.join(work, 'app');
    mkdirSync(app);
    writeApp(app);
    const flags = ['--no-audit', '--no-fund'];
    await run('npm', ['install', ...flags, library, path.join(ROOT, tarball)], app);
    await run('npx', ['vue-tsc', '--project', 'tsconfig.app.json'], app);
    await run('npx', ['vite', 'build'], app);
    stop.signal.throwIfAborted();
    return look(app);
};

if (existsSync(path.join(ROOT, 'dist'))) {
    const work = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-install-'));
    try {
        const problems = await check(work);
        for (const problem of problems) console.error(`test:install: ${problem}`);
        if (problems.length > 0) process.exitCode = 1;
        else console.log('test:install: the packed library works in an app of its own.');
    } catch (error) {
        console.error(`test:install: ${error instanceof Error ? error.message : String(error)}`);
        process.exitCode = 1;
    } finally {
        rmSync(work, { recursive: true, force: true, maxRetries: 5 });
    }
} else {
    console.error('test:install: run npm run build first');
    process.exitCode = 1;
}
