/**
 * @module
 * The shuffle seed of the unit suite: the commit's, so one commit is one order and a red run can be
 * replayed (`npx vitest run --sequence.seed=<seed>`) by anyone on that commit. A new commit is a new
 * order, so a test that leans on its neighbour fails on the commit that makes it lean.
 */
import { spawnSync } from 'node:child_process';
import { gitEnvironment } from '../../../scripts/git-base.ts';

/** What a checkout without any commit shuffles by. */
const NO_COMMIT = '0000000';

/**
 * The seed a commit shuffles by: its first 28 bits, a non-negative integer well inside any 32-bit signed seed.
 *
 * @param sha - the commit's hex sha
 * @returns an integer vitest accepts as `sequence.seed`
 */
export const seedOf = (sha: string): number => Number.parseInt(sha.slice(0, 7), 16);

/**
 * The commit a checkout is on.
 *
 * @param directory - a folder of the checkout
 * @returns its sha, or zeros where nothing was committed yet
 * @throws {Error} when git does not run or does not know the folder
 */
export const headOf = (directory: string): string => {
    // `--verify --quiet` prints nothing and exits 1 when `HEAD` names no commit.
    // https://git-scm.com/docs/git-rev-parse
    const { status, stdout, stderr, error } = spawnSync(
        'git',
        ['rev-parse', '--verify', '--quiet', 'HEAD'],
        {
            cwd: directory,
            encoding: 'utf8',
            env: gitEnvironment()
        }
    );
    if (status === 0) return stdout.trim();
    if (status === 1) return NO_COMMIT;
    // No git, or a folder git refuses: one seed for every commit would look like a shuffle.
    throw new Error(`git cannot name the commit of ${directory}: ${error?.message ?? stderr}`);
};

/** The seed of the commit under test: `GITHUB_SHA` in CI (the PR's merge commit there), `HEAD` locally. */
export const commitSeed = (): number => seedOf(process.env.GITHUB_SHA ?? headOf(process.cwd()));

/** Vitest global setup: print the seed before the first test can fail. */
export const setup = (): void => {
    // eslint-disable-next-line no-console -- the seed must reach the terminal before the first test can fail
    console.info(`order seed: ${String(commitSeed())}`);
};
