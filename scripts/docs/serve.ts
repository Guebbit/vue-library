/**
 * @module
 * `npm run dev`, or `docs:dev`: the site and Storybook together. When one stops, so does the other.
 */
import { spawn } from 'node:child_process';
import process from 'node:process';

const isWindows = process.platform === 'win32';

const servers = ['docs:dev:site', 'docs:dev:storybook'].map((script) =>
    spawn('npm', ['run', script], {
        stdio: 'inherit',
        shell: isWindows,
        // A group of its own, so that npm's child stops with it.
        detached: !isWindows
    })
);

const stop = (code: number): void => {
    for (const { pid } of servers) {
        if (pid === undefined) continue;
        try {
            process.kill(isWindows ? pid : -pid, 'SIGTERM');
        } catch {
            // It has already stopped.
        }
    }
    // With both gone nothing holds this process.
    process.exitCode = code;
};

for (const server of servers) server.on('exit', (code) => stop(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.on(signal, () => stop(0));
