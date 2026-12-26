/** `scripts/run-all.ts`: it goes on after a failure, and says at its end what failed. */
// @vitest-environment node
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { expect, it } from 'vitest';
import { ROOT } from '../../../scripts/docs/repo-references';
import { scratchFolder } from '../../support/unit/made-up-css-ui';

/** Runs two scripts of a made-up package. */
const run = (first: string, environment: NodeJS.ProcessEnv = {}) =>
    spawnSync(
        process.execPath,
        [
            path.join(ROOT, 'node_modules/tsx/dist/cli.mjs'),
            path.join(ROOT, 'scripts/run-all.ts'),
            'first',
            'last'
        ],
        {
            cwd: scratchFolder({
                'package.json': JSON.stringify({ scripts: { first, last: 'echo the last ran' } })
            }),
            encoding: 'utf8',
            env: { ...process.env, ...environment }
        }
    );

it('runs the rest after a failure and names what failed', () => {
    const { status, stdout, stderr } = run('exit 3');

    expect(stdout).toContain('the last ran');
    expect(stderr).toContain('Failed: first');
    expect(status).toBe(1);
});

it('is silent when all pass', () => {
    const { status, stderr } = run('exit 0');

    expect(stderr).toBe('');
    expect(status).toBe(0);
});

it('says so when npm itself cannot be started', () => {
    const { status, stderr } = run('exit 0', { PATH: '' });

    expect(stderr).toContain('first did not start');
    expect(stderr).toContain('Failed: first, last');
    expect(status).toBe(1);
});
