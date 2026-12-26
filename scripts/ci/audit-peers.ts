#!/usr/bin/env tsx
/**
 * Known advisories in what an app installs with us: `npm run audit:peers`.
 *
 * We ship no dependency, only peers. In our own lock file those are development packages, so
 * `npm audit --omit=dev` skips each of them and is green without asking the registry anything. This
 * audits a throw-away package that depends on the peers, as an app does, at the newest version the
 * ranges allow. https://docs.npmjs.com/cli/commands/npm-audit
 *
 * A peer we hold as a file is left out, by name: no registry knows it.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { z } from 'zod';

/** What is read of our `package.json`. */
const manifestShape = z.object({
    peerDependencies: z.record(z.string(), z.string()),
    devDependencies: z.partialRecord(z.string(), z.string())
});

/** What is read of the lock file npm writes. */
const lockShape = z.object({ packages: z.record(z.string(), z.unknown()) });

const manifest = manifestShape.parse(
    JSON.parse(readFileSync(path.join(import.meta.dirname, '../../package.json'), 'utf8'))
);

const peers = Object.entries(manifest.peerDependencies);

/** The peers the registry can judge. */
const asked = Object.fromEntries(
    peers.filter(([name]) => !manifest.devDependencies[name]?.startsWith('file:'))
);

/** A package of its own, in the system's temporary folder. */
const folder = mkdtempSync(path.join(os.tmpdir(), 'vue-ui-audit-'));

/** Runs npm there, its words on this terminal. */
const npm = (...args: string[]): boolean => {
    const { status, error } = spawnSync('npm', args, { cwd: folder, stdio: 'inherit' });
    if (error) console.error(`npm did not run: ${error.message}`);
    return status === 0;
};

/** The packages npm put in the lock file. */
const lockedPackages = (): string[] => {
    const lock: unknown = JSON.parse(readFileSync(path.join(folder, 'package-lock.json'), 'utf8'));
    return Object.keys(lockShape.parse(lock).packages);
};

/** Whether every asked peer was looked at, and none of them has a known fault. */
const audit = (): boolean => {
    writeFileSync(
        path.join(folder, 'package.json'),
        JSON.stringify({ name: 'audited-app', private: true, dependencies: asked })
    );
    if (!npm('install', '--package-lock-only', '--ignore-scripts', '--no-audit', '--no-fund'))
        return false;
    const locked = lockedPackages();
    const missing = Object.keys(asked).filter((name) => !locked.includes(`node_modules/${name}`));
    if (missing.length > 0 || Object.keys(asked).length === 0) {
        console.error(`Nothing was audited of: ${missing.join(', ') || 'any peer'}.`);
        return false;
    }
    console.info(`Auditing ${locked.length - 1} packages: ${Object.keys(asked).join(', ')}.`);
    for (const [name] of peers) if (!(name in asked)) console.info(`Left out, a file: ${name}.`);
    return npm('audit', '--audit-level=moderate');
};

try {
    if (!audit()) process.exitCode = 1;
} finally {
    rmSync(folder, { recursive: true, force: true });
}
