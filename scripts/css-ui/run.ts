/**
 * @module
 * Runs one outside command for the refresh, and waits until it and its children have ended.
 */
import { spawn } from 'node:child_process';
import { gitEnvironment } from '../git-base';

/** Where a command runs, and what stops it. */
export interface RunOptions {
    cwd: string;
    signal?: AbortSignal;
    /** Added to the environment. */
    environment?: NodeJS.ProcessEnv;
}

/**
 * The environment without what an outer `npm run` or git hook left in it: npm passes its own
 * settings down as `npm_*` variables, and they would steer an npm that works in another folder.
 */
const cleanEnvironment = (): NodeJS.ProcessEnv =>
    Object.fromEntries(
        Object.entries(gitEnvironment()).filter(([name]) => !name.startsWith('npm_'))
    );

/**
 * Runs a command and gives its standard output.
 *
 * It settles on `close`, not on the abort: whoever puts files back afterwards must know that
 * nothing is writing any more. https://nodejs.org/api/child_process.html#event-close
 *
 * @param command - the program
 * @param parameters - its arguments
 * @param options - folder, stop signal, extra environment
 * @returns the standard output
 */
export const run = (
    command: string,
    parameters: string[],
    { cwd, signal, environment }: RunOptions
): Promise<string> =>
    new Promise((resolve, reject) => {
        signal?.throwIfAborted();
        const child = spawn(command, parameters, {
            cwd,
            env: { ...cleanEnvironment(), ...environment },
            stdio: ['ignore', 'pipe', 'pipe']
        });
        const stop = () => child.kill();
        signal?.addEventListener('abort', stop, { once: true });

        let output = '';
        let everything = '';
        child.stdout.setEncoding('utf8').on('data', (text: string) => {
            output += text;
            everything += text;
        });
        child.stderr.setEncoding('utf8').on('data', (text: string) => {
            everything += text;
        });
        child.on('error', reject);
        child.on('close', (code) => {
            signal?.removeEventListener('abort', stop);
            if (signal?.aborted) reject(signal.reason as Error);
            else if (code === 0) resolve(output);
            else reject(new Error(`${[command, ...parameters].join(' ')} failed:\n${everything}`));
        });
    });
