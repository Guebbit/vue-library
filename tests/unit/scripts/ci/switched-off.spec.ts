/**
 * The two workflows that send something out, `release.yml` and `docs.yml`: each job asks for the
 * variable only the owner sets, no secret is named, and what is right only for a beta goes with it.
 */
// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { ROOT } from '../../../../scripts/docs/repo-references';

/** The part of a workflow the checks read. */
interface Workflow {
    on: Record<string, unknown>;
    jobs: Record<string, { if?: string }>;
}

/** Reads a file of the repo. */
const read = (file: string): string => readFileSync(path.join(ROOT, file), 'utf8');

/** The jobs that run without the variable: its question must stand first, and nothing may go round it. */
const unguarded = ({ jobs }: Workflow, variable: string): string[] =>
    Object.entries(jobs)
        .filter(([, { if: condition = '' }]) => {
            const [first, ...others] = condition.split('&&').map((part) => part.trim());
            return (
                first !== `vars.${variable} == 'on'` || others.some((part) => part.includes('||'))
            );
        })
        .map(([name]) => name);

const WORKFLOWS = [
    { file: '.github/workflows/release.yml', variable: 'NPM_RELEASE' },
    { file: '.github/workflows/docs.yml', variable: 'DOCS_HOSTING' }
];

describe.each(WORKFLOWS)('$file', ({ file, variable }) => {
    const source = read(file);
    const workflow = parse(source) as Workflow;

    it(`has jobs, and each asks for ${variable}`, () => {
        expect(Object.keys(workflow.jobs)).not.toHaveLength(0);
        expect(unguarded(workflow, variable)).toEqual([]);
    });

    it('names no secret', () => {
        expect(source).not.toMatch(/secrets\s*[.[]/);
    });
});

describe('the check itself', () => {
    it.each([
        ['no condition', undefined],
        ['another variable', "vars.OTHER == 'on'"],
        ['a way round', "vars.X == 'on' || always()"],
        ['a way round further on', "vars.X == 'on' && github.ref == 'a' || always()"]
    ])('names a job with %s', (_, condition) => {
        expect(unguarded({ on: {}, jobs: { send: { if: condition } } }, 'X')).toEqual(['send']);
    });
});

describe('the release', () => {
    const { on } = parse(read('.github/workflows/release.yml')) as Workflow;
    const { version } = JSON.parse(read('package.json')) as { version: string };

    it('starts only by hand', () => {
        expect(Object.keys(on)).toEqual(['workflow_dispatch']);
    });

    it('counts from the version of the package', () => {
        expect(JSON.parse(read('.release-please-manifest.json'))).toEqual({ '.': version });
    });

    it('has the settings of a beta as long as the version is one, and no longer', () => {
        const isBeta = version.includes('-beta.');
        const settings = JSON.parse(read('release-please-config.json')) as Record<string, unknown>;

        expect(read('.github/workflows/release.yml').includes('--tag beta')).toBe(isBeta);
        expect(settings.versioning === 'prerelease').toBe(isBeta);
        expect(settings.prerelease === true).toBe(isBeta);
    });
});
