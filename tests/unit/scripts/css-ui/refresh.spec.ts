/**
 * `scripts/css-ui/refresh.ts` — a whole refresh of a made-up css-ui into a made-up repo, with real
 * npm: what it writes, what it says, and that every failure leaves the repo as it was.
 */
// @vitest-environment node
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { integrityOf, packageProblems, readOrigin } from '../../../../scripts/css-ui/origin';
import { refresh, type RefreshOptions } from '../../../../scripts/css-ui/refresh';
import { stampSource } from '../../../../scripts/css-ui/source';
import {
    CSS_UI_SOURCE,
    readTree,
    scratchFolder,
    type Tree,
    writeTree
} from '../../../support/unit/made-up-css-ui';

/** A repo with the scripts a refresh runs; each one writes down that it ran. */
const REPO: Tree = {
    'package.json': `${JSON.stringify(
        {
            name: 'made-up-library',
            private: true,
            scripts: {
                gen: `node -e "require('fs').writeFileSync('generated/ran.txt', 'gen')"`,
                'gen:css-ui': `node -e "require('fs').writeFileSync('generated/ran.txt', 'gen:css-ui')"`
            }
        },
        null,
        4
    )}\n`,
    'package-lock.json': JSON.stringify({
        name: 'made-up-library',
        lockfileVersion: 3,
        packages: {}
    }),
    'generated/ran.txt': 'never',
    'src/index.ts': 'export {};\n'
};

/** One made-up repo beside one made-up css-ui, and what a run says on the way. */
const setUp = () => {
    const from = scratchFolder(CSS_UI_SOURCE);
    const repo = scratchFolder(REPO);
    const log: string[] = [];
    /** Runs the refresh; `onStep` sees every line of progress as it comes. */
    const run = (options: Partial<RefreshOptions> = {}, onStep?: (line: string) => void) =>
        refresh({
            repo,
            from,
            dryRun: false,
            patience: { quietMs: 40, limitMs: 20_000, pollMs: 10 },
            log: (line) => {
                log.push(line);
                onStep?.(line);
            },
            ...options
        });
    return { from, repo, log, run };
};

/** Does something the first time a line of progress starts with a word. */
const once = (word: string, action: () => void) => {
    let isDone = false;
    return (line: string) => {
        if (isDone || !line.startsWith(word)) return;
        isDone = true;
        action();
    };
};

/** Button's Sass in the made-up css-ui. */
const BUTTON = 'src/components/atoms/button/index.scss';

describe('a refresh', () => {
    it('writes one dated tarball, the docs, a true origin file and both css-ui lines', async () => {
        const { from, repo, run } = setUp();
        const before = stampSource(from);

        await expect(run()).resolves.toBe('first copy: 4 components\n');

        const origin = readOrigin(repo);
        const tree = readTree(repo);
        const manifest = JSON.parse(readFileSync(path.join(repo, 'package.json'), 'utf8')) as {
            devDependencies: Tree;
            peerDependencies: Tree;
        };
        expect(origin?.tarball).toMatch(
            /^vendor\/guebbit-css-ui-2\.0\.0-beta\.1-\d{8}-\d{4}\.tgz$/
        );
        expect(Object.keys(tree).filter((file) => file.startsWith('vendor/'))).toEqual([
            origin?.tarball,
            'vendor/origin.json'
        ]);
        expect(origin?.integrity).toBe(integrityOf(path.join(repo, origin?.tarball ?? '')));
        expect(origin).toMatchObject({ commit: null, uncommitted: null });
        expect(tree).toHaveProperty(['tests/reference/css-ui/examples/core/roles.html']);
        expect(tree).toHaveProperty(['tests/reference/css-ui/public/art/cat.svg']);
        expect(manifest.devDependencies).toEqual({
            '@guebbit/css-ui': `file:${origin?.tarball ?? ''}`
        });
        expect(manifest.peerDependencies).toEqual({ '@guebbit/css-ui': '^2.0.0-beta.1' });
        expect(packageProblems(repo)).toEqual([]);
        expect(readFileSync(path.join(repo, 'generated/ran.txt'), 'utf8')).toBe('gen');
        // Only read: css-ui has no new file, and none was touched.
        expect(stampSource(from)).toEqual(before);
        expect(existsSync(path.join(from, 'node_modules'))).toBe(false);
        expect(existsSync(path.join(from, 'dist'))).toBe(false);
    });

    it('lists a change, then says there is none and changes no file', async () => {
        const { from, repo, run } = setUp();
        await run();
        const first = readOrigin(repo);
        writeTree(from, { [BUTTON]: '.button { color: red } .button-newlook { color: red }' });

        await expect(run()).resolves.toContain('- class added: button-newlook');
        const second = readOrigin(repo);
        // Both runs fall in one minute: the names must still differ.
        expect(second?.tarball).not.toBe(first?.tarball);
        expect(packageProblems(repo)).toEqual([]);

        const before = readTree(repo);
        await expect(run()).resolves.toBe(
            `css-ui: no change since ${second?.snapshot ?? 'no snapshot'}\n`
        );
        expect(readTree(repo)).toEqual(before);
    });

    it('keeps the new files when css-ui dropped a folder we have a component for', async () => {
        const { from, repo, run } = setUp();
        writeTree(repo, {
            'src/components/button-neon/index.ts': '',
            'src/generated/component-map.ts':
                "export const componentMap = { UiButtonNeon: { folder: 'button-neon', styles: ['button-neon'] } } as const;"
        });
        await run();
        rmSync(path.join(from, 'src/components/atoms/button-neon'), { recursive: true });

        const report = await run();

        expect(report).toContain('## button-neon (atoms) · UiButtonNeon\n- component removed');
        expect(report).toContain(
            'npm run gen was not run: rename or remove src/components/button-neon first'
        );
        expect(readFileSync(path.join(repo, 'generated/ran.txt'), 'utf8')).toBe('gen:css-ui');
        expect(packageProblems(repo)).toEqual([]);
    });
});

describe('a file of css-ui that moves during the copy', () => {
    it.each([
        {
            what: 'changed',
            move: (from: string) => writeTree(from, { 'src/_roles.scss': '.use-x { top: 0 }' }),
            line: 'file changed: dist/roles.css'
        },
        {
            what: 'added',
            move: (from: string) => writeTree(from, { 'docs/public/dog.svg': '<svg/>' }),
            line: 'file added: docs/public/dog.svg'
        },
        {
            what: 'deleted',
            move: (from: string) => rmSync(path.join(from, 'docs/public/art/cat.svg')),
            line: 'file removed: docs/public/art/cat.svg'
        }
    ])('$what: the copy is made again, and a dry run leaves the repo', async ({ move, line }) => {
        const { from, repo, log, run } = setUp();
        await run();
        const before = readTree(repo);
        log.length = 0;

        const report = await run(
            { dryRun: true },
            once('Copying', () => move(from))
        );

        expect(log.filter((entry) => entry.startsWith('Changed during the copy'))).toHaveLength(1);
        expect(report).toContain(line);
        expect(readTree(repo)).toEqual(before);
    });

    it('gives up when css-ui is never at rest, and names what changed last', async () => {
        const { from, repo, run } = setUp();
        const before = readTree(repo);
        const patience = { quietMs: 40, limitMs: 300, pollMs: 10 };

        const busy = run({ patience }, (line) => {
            if (line.startsWith('Copying')) writeTree(from, { 'README.md': String(Date.now()) });
        });

        await expect(busy).rejects.toThrow(/still being changed.*README\.md.*--from/s);
        expect(readTree(repo)).toEqual(before);
    });
});

describe('a failure leaves the repo as it was', () => {
    it('css-ui does not build: its own message is shown', async () => {
        const { from, repo, run } = setUp();
        await run();
        const before = readTree(repo);
        writeTree(from, { 'build.js': "throw new Error('undefined mixin');" });

        const broken = run();

        await expect(broken).rejects.toThrow(`css-ui from ${from} cannot be packed`);
        await expect(broken).rejects.toThrow('undefined mixin');
        expect(readTree(repo)).toEqual(before);
    });

    it('the package lacks a file its exports name', async () => {
        const { from, repo, run } = setUp();
        const before = readTree(repo);
        const manifest = JSON.parse(CSS_UI_SOURCE['package.json']) as object;
        writeTree(from, {
            'package.json': JSON.stringify({ ...manifest, exports: { './reset': './reset.css' } })
        });

        await expect(run()).rejects.toThrow('without files its exports name: ./reset.css');
        expect(readTree(repo)).toEqual(before);
    });

    it.each([
        { what: 'the install fails', change: { dependencies: { gone: 'file:./gone.tgz' } } },
        { what: 'a generator fails', change: { scripts: { gen: 'exit 3' } } }
    ])('$what, also on the very first copy', async ({ change }) => {
        const { repo, run } = setUp();
        const manifest = JSON.parse(REPO['package.json']) as object;
        writeTree(repo, { 'package.json': JSON.stringify({ ...manifest, ...change }) });
        const before = readTree(repo);

        await expect(run()).rejects.toThrow('Run npm ci');
        expect(readTree(repo)).toEqual(before);
    });

    it('cannot be put back: the copies stay, and the message says where', async () => {
        const temporary = scratchFolder({});
        vi.stubEnv('TMPDIR', temporary);
        onTestFinished(() => {
            vi.unstubAllEnvs();
        });
        const { repo, run } = setUp();
        const manifest = JSON.stringify({
            ...(JSON.parse(REPO['package.json']) as object),
            scripts: { gen: 'exit 3' }
        });
        writeTree(repo, { 'package.json': manifest });
        /** The folder of the copies, once there is one. */
        const shelf = (): string =>
            path.join(
                temporary,
                readdirSync(temporary).find((name) => name.startsWith('css-ui-refresh-'))!,
                'shelf'
            );

        const broken = run(
            {},
            once('Running gen', () => rmSync(path.join(shelf(), 'package-lock.json')))
        );
        const error = (await broken.catch((error_: unknown) => error_)) as Error;

        expect(error.message).toContain('Putting the repo back failed too');
        expect(error.message).toContain(shelf());
        expect((error.cause as Error).message).toContain('gen');
        expect(readFileSync(path.join(shelf(), 'package.json'), 'utf8')).toBe(manifest);
    });

    it('is stopped while it writes', async () => {
        const { from, repo, run } = setUp();
        await run();
        writeTree(from, { [BUTTON]: '.button { color: green }' });
        const before = readTree(repo);
        const stop = new AbortController();

        const stopped = run(
            { signal: stop.signal },
            once('Running gen', () => stop.abort(new Error('stopped by SIGINT')))
        );

        await expect(stopped).rejects.toThrow('stopped by SIGINT');
        expect(readTree(repo)).toEqual(before);
    });
});

describe('the start checks', () => {
    it.each([
        { what: 'tarball', file: 'vendor/', message: 'is not the package' },
        {
            what: 'copied docs page',
            file: 'tests/reference/css-ui/components/atoms/button.md',
            message: 'tests/reference/css-ui/ was changed by hand'
        }
    ])('refuse a $what edited by hand', async ({ file, message }) => {
        const { repo, run } = setUp();
        await run();
        const target = file === 'vendor/' ? (readOrigin(repo)?.tarball ?? '') : file;
        writeTree(repo, { [target]: 'edited' });

        await expect(run()).rejects.toThrow(message);
    });

    it('refuse a folder that is not css-ui, or lies in the repo', async () => {
        const { repo, run } = setUp();
        const inside = path.join(repo, 'copy');
        writeTree(inside, CSS_UI_SOURCE);

        await expect(run({ from: path.join(repo, 'gone') })).rejects.toThrow('no package.json');
        await expect(run({ from: repo })).rejects.toThrow('holds made-up-library, not');
        await expect(run({ from: inside })).rejects.toThrow('lies inside this repo');
    });
});
