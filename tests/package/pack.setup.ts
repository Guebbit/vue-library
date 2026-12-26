/**
 * Vitest global setup: packs the library and unpacks it where an app would have it installed.
 *
 * `tests/package/package.json` must stay. A package may import itself by name, so without that file
 * Node would take `@guebbit/vue-ui` for this repo and load `dist`, and every spec would pass on
 * files the tarball lacks. https://nodejs.org/api/packages.html#self-referencing-a-package-using-its-name
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT, UNPACKED } from './unpacked';

/** Packs, empties the folder of the run before, unpacks. */
export const setup = (): void => {
    if (!existsSync(path.join(ROOT, 'dist'))) throw new Error('run npm run build first');

    const packed = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-pack-'));
    try {
        // `--ignore-scripts`: packing must not run `prepare`.
        execFileSync(
            'npm',
            ['pack', '--ignore-scripts', '--silent', '--pack-destination', packed],
            {
                cwd: ROOT,
                stdio: ['ignore', 'ignore', 'inherit']
            }
        );
        const [tarball] = readdirSync(packed);

        rmSync(UNPACKED, { recursive: true, force: true });
        mkdirSync(UNPACKED, { recursive: true });
        // Everything in an npm tarball lies under `package/`.
        execFileSync('tar', [
            '-xzf',
            path.join(packed, tarball),
            '-C',
            UNPACKED,
            '--strip-components=1'
        ]);
    } finally {
        rmSync(packed, { recursive: true, force: true });
    }
};
