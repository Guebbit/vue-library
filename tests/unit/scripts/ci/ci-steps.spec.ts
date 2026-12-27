/**
 * `.github/workflows/ci.yml` against `npm run complete`: what passes on a computer is what CI runs.
 * A step added to one and not the other would let a red `main` look green.
 */
// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { BROWSERS } from '../../../support/browser/projects';

/** One part of the browser tests: the specs whose path the pattern `files` finds, in one engine. */
interface Part {
    part: string;
    browser: string;
    files: string;
}

/** The part of a workflow the checks read. */
interface Workflow {
    jobs: Record<
        string,
        {
            needs?: string[];
            strategy?: { matrix: { include: Part[] } };
            steps: { run?: string; env?: Record<string, string> }[];
        }
    >;
}

const { jobs } = parse(
    readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8')
) as Workflow;

const { scripts } = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
    scripts: Record<string, string>;
};

/** The commands of `complete`, in order. */
const completeSteps = scripts.complete.split(' && ');

/** Every command some job of the workflow runs. */
const ciSteps = Object.values(jobs).flatMap(({ steps }) => steps.map(({ run }) => run));

/** The step that is one command for all here, and a part of it in each of several jobs there. */
const IN_PARTS = 'npm run test:visual';

const { visual } = jobs;

const parts = visual.strategy?.matrix.include ?? [];

/** Every spec of `playwright.config.ts`, as its path is searched. */
const browserSpecs = readdirSync(path.join(ROOT, 'tests/browser'), {
    recursive: true,
    encoding: 'utf8'
})
    .filter((file) => file.endsWith('.spec.ts'))
    .map((file) => `/tests/browser/${file.replaceAll(path.sep, '/')}`);

describe('ci.yml', () => {
    it('reads a real list of steps', () => {
        expect(completeSteps).toHaveLength(10);
    });

    it.each(completeSteps)('runs `%s`', (step) => {
        expect(step).toMatch(/^npm run [\w:-]+$/);
        expect(ciSteps).toContain(
            step === IN_PARTS ? `${step} -- "$FILES" --project="$BROWSER"` : step
        );
    });

    it('gives each part of the browser tests its files and its browser', () => {
        expect(visual.steps.find(({ run }) => run?.startsWith(IN_PARTS))?.env).toEqual({
            FILES: '${{ matrix.files }}',
            BROWSER: '${{ matrix.browser }}'
        });
        expect(new Set(parts.map(({ browser }) => browser))).toEqual(new Set(BROWSERS));
        expect(browserSpecs.length).toBeGreaterThan(70);
    });

    it.each(BROWSERS)('runs each browser test once in %s', (engine) => {
        const patterns = parts
            .filter(({ browser }) => browser === engine)
            .map(({ files }) => new RegExp(files));
        const wrong = browserSpecs.filter(
            (spec) => patterns.filter((pattern) => pattern.test(spec)).length !== 1
        );

        expect(wrong).toEqual([]);
    });

    it('waits for every other job in the one required check', () => {
        const { ci, ...others } = jobs;

        expect(ci.needs?.toSorted()).toEqual(Object.keys(others).toSorted());
    });
});
