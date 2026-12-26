#!/usr/bin/env tsx
/**
 * Runs the npm scripts it is given, all of them, also after one has failed; exits 1 if any did.
 * `npm run check:generated` uses it, so one run names every stale file: `&&` stops at the first.
 */
import { spawnSync } from 'node:child_process';

const failed = process.argv.slice(2).filter((name) => {
    const { status, error } = spawnSync('npm', ['run', '--silent', name], { stdio: 'inherit' });
    if (error) console.error(`${name} did not start: ${error.message}`);
    return status !== 0;
});

if (failed.length > 0) console.error(`Failed: ${failed.join(', ')}`);
process.exitCode = failed.length > 0 ? 1 : 0;
