#!/usr/bin/env tsx
/**
 * The type check and the unit tests on another Vue than the lock file's.
 *
 * - `npm run test:oldest-vue`: the oldest one the package promises.
 * - `npm run test:next-vue`: the newest one there is, a release candidate or a beta too.
 * - `npm run test:oldest-vue -- --vue=3.6.0-rc.20`: that one. A tag of npm, such as `rc`, is one too.
 *
 * They run in a copy of the working tree outside the repo, so the installed packages stay as they
 * are. A folder to make the copy in may follow `--`. Every package of Vue is held at that one version:
 * `npm install vue@3.5.0` alone leaves a second, newer set beside it, and a component of one set draws
 * nothing on the server renderer of the other.
 */
import { execFile, execFileSync } from 'node:child_process';
import {
    constants,
    cpSync,
    existsSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    writeFileSync
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { z } from 'zod';

const ROOT = path.resolve(import.meta.dirname, '../..');

/** Room for the output of one command. */
const MAX_BUFFER = 64 * 1024 * 1024;

/** The packages Vue is published as, one version for all. */
const VUE_PACKAGES = [
    'compiler-core',
    'compiler-dom',
    'compiler-sfc',
    'compiler-ssr',
    'reactivity',
    'runtime-core',
    'runtime-dom',
    'server-renderer',
    'shared'
].map((name) => `@vue/${name}`);

/** The part of an installed `package.json` read here. */
const installedShape = z.object({ version: z.string() });

/** The part of `package.json` the copy changes. */
const manifestShape = z.looseObject({
    peerDependencies: z.looseObject({ vue: z.string().regex(/^\^\d+\.\d+\.\d+$/) }),
    devDependencies: z.record(z.string(), z.string()),
    overrides: z.record(z.string(), z.unknown()).default({})
});

/** The part of npm's answer about all versions read here. They come from the oldest to the newest. */
const publishedShape = z.object({
    versions: z.array(z.string()),
    time: z.record(z.string(), z.string())
});

/** Which Vue, and the folder for the copy. */
const { values, positionals } = parseArgs({
    options: { vue: { type: 'string' } },
    allowPositionals: true
});

/** Where everything below happens. */
const copy = mkdtempSync(path.join(positionals[0] ?? os.tmpdir(), 'vue-ui-other-vue-'));

/** Asks npm, in the repo: its settings are there. */
const askNpm = (...args: string[]): unknown =>
    JSON.parse(
        execFileSync('npm', [...args, '--json'], {
            cwd: ROOT,
            encoding: 'utf8',
            maxBuffer: MAX_BUFFER
        })
    );

/**
 * The newest Vue npm would install: `.npmrc` refuses one that is only days old. No tag of npm's says
 * it: `rc` stays where it is when the release is out.
 */
const newestVue = (): string => {
    const days = z.coerce.number().parse(askNpm('config', 'get', 'min-release-age') ?? 0);
    const { versions, time } = publishedShape.parse(askNpm('view', 'vue', 'versions', 'time'));
    const limit = Date.now() - days * 24 * 60 * 60 * 1000;
    const newest = versions.findLast((version) => Date.parse(time[version]) <= limit);
    if (!newest) throw new Error('npm names no version of Vue that is old enough');
    return newest;
};

/** The version to take: `undefined` for the oldest of the peer range. */
const chosenVue = (): string | undefined => {
    const { vue } = values;
    if (vue === undefined) return undefined;
    if (vue === 'newest') return newestVue();
    return z.string().parse(askNpm('view', `vue@${vue}`, 'version'));
};

/** Copies what git knows or would take, and the installed packages. */
const fillCopy = (): void => {
    const files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], {
        cwd: ROOT,
        encoding: 'utf8',
        maxBuffer: MAX_BUFFER
    })
        .split('\0')
        .filter((file) => file && existsSync(path.join(ROOT, file)));
    for (const file of [...files, 'node_modules'])
        cpSync(path.join(ROOT, file), path.join(copy, file), {
            recursive: true,
            verbatimSymlinks: true,
            mode: constants.COPYFILE_FICLONE
        });
    // Some specs ask git for the files of the repo.
    execFileSync('git', ['init', '--quiet'], { cwd: copy });
};

/**
 * Holds every package of Vue at one version, and gives it. The type checker keeps the parser it was
 * installed with: it cannot read a `v-model.trim` with an old one.
 *
 * @param chosen - the version; unset, the oldest of the peer range
 */
const pinVue = (chosen: string | undefined): string => {
    const file = path.join(copy, 'package.json');
    const manifest = manifestShape.parse(JSON.parse(readFileSync(file, 'utf8')));
    const vue = chosen ?? manifest.peerDependencies.vue.slice(1);
    manifest.devDependencies.vue = vue;
    for (const name of ['vue', ...VUE_PACKAGES]) manifest.overrides[name] = vue;
    const { version } = installedShape.parse(
        JSON.parse(
            readFileSync(path.join(ROOT, 'node_modules/@vue/compiler-dom/package.json'), 'utf8')
        )
    );
    manifest.overrides['@vue/language-core'] = {
        '@vue/compiler-dom': {
            '.': version,
            '@vue/compiler-core': { '.': version, '@vue/shared': version },
            '@vue/shared': version
        }
    };
    writeFileSync(file, JSON.stringify(manifest, undefined, 4));
    return vue;
};

/** Runs one npm script in the copy, prints what it said once it is done, and tells if it passed. */
const run = (script: string): Promise<boolean> =>
    new Promise((resolve) => {
        execFile(
            'npm',
            ['run', script],
            { cwd: copy, maxBuffer: MAX_BUFFER },
            (error, stdout, stderr) => {
                // The first line: npm's own exit, one that never started, or an output too long.
                const end = error ? `failed (${error.message.split('\n', 1)[0]})` : 'passed';
                console.log(`${stdout}${stderr}\n${script}: ${end}`);
                resolve(!error);
            }
        );
    });

try {
    fillCopy();
    console.log(`Vue ${pinVue(chosenVue())}, in a copy of the repo.`);
    execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund'], {
        cwd: copy,
        stdio: 'inherit'
    });
    const results = await Promise.all([run('type-check'), run('test:unit')]);

    if (results.includes(false)) process.exitCode = 1;
} finally {
    rmSync(copy, { recursive: true, force: true });
}
