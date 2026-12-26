/**
 * `vue-tsc` as a test asks it: what it finds, or a failure when it never got to look. A compiler
 * that was killed prints nothing, and nothing is what a right program prints too.
 */
import { execFile } from 'node:child_process';
import path from 'node:path';

const VUE_TSC = path.resolve(import.meta.dirname, '../../../node_modules/vue-tsc/bin/vue-tsc.js');

/**
 * Runs a script of Node that checks types.
 *
 * @param args - the script and its arguments
 * @param cwd - the folder it runs in
 * @returns what it prints: `''` when nothing is wrong
 * @throws {Error} when it ends badly without one `error TS`: it crashed, or could not start
 */
export const runCompiler = (args: string[], cwd: string): Promise<string> =>
    new Promise((resolve, reject) => {
        execFile(
            process.execPath,
            args,
            { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, cwd },
            (error, stdout, stderr) => {
                if (error && !/\berror TS\d/.test(stdout))
                    reject(
                        new Error(`the compiler did not finish: ${stderr || stdout}`, {
                            cause: error
                        })
                    );
                else resolve(stdout);
            }
        );
    });

/**
 * Checks a project with `vue-tsc`.
 *
 * @param project - its `tsconfig`, or its folder
 * @param cwd - the folder the paths in the answer are from
 */
export const typeErrors = (project: string, cwd: string): Promise<string> =>
    runCompiler([VUE_TSC, '--project', project], cwd);
