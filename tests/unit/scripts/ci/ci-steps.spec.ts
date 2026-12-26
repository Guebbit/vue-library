/**
 * `.github/workflows/ci.yml` against `npm run complete`: what passes on a computer is what CI runs.
 * A step added to one and not the other would let a red `main` look green.
 */
// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { ROOT } from '../../../../scripts/docs/repo-references';

/** The part of a workflow the checks read. */
interface Workflow {
    jobs: Record<string, { needs?: string[]; steps: { run?: string }[] }>;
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

describe('ci.yml', () => {
    it('reads a real list of steps', () => {
        expect(completeSteps).toHaveLength(10);
    });

    it.each(completeSteps)('runs `%s`', (step) => {
        expect(step).toMatch(/^npm run [\w:-]+$/);
        expect(ciSteps).toContain(step);
    });

    it('waits for every other job in the one required check', () => {
        const { ci, ...others } = jobs;

        expect(ci.needs?.toSorted()).toEqual(Object.keys(others).toSorted());
    });
});
