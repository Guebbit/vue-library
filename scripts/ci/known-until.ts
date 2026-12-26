#!/usr/bin/env tsx
/**
 * Dates the repo wrote down for looking again — `npm run check:expiry`. A dependency held back
 * "until 2027-03-31" is only honest while someone reads the day: this warns 14 days ahead and fails
 * once the date has passed, so the renewal is a deliberate commit.
 *
 * Read: every `# known-until: <date> <why>` comment in the YAML files of `.github`, also behind code.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** One day, in milliseconds. */
const DAY_MS = 24 * 60 * 60 * 1000;

/** How many days ahead a date starts to warn. */
const WARN_DAYS = 14;

/** A date as the files write it. */
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** One written-down date, and where to find it. */
export interface Expiry {
    /** `file:line why` — enough to find it. */
    label: string;
    /** `YYYY-MM-DD`, UTC. */
    date: string;
}

/**
 * Every expiry a file states.
 *
 * @param file - the repo-relative path, for the label
 * @param text - the file's content
 * @returns the dates found, in file order; a line that has the word and cannot be read stands as its
 *   own date, which {@link judgeExpiries} refuses
 */
export const expiriesIn = (file: string, text: string): Expiry[] =>
    text.split('\n').flatMap((line, index) => {
        if (!line.includes('known-until:')) return [];
        const [, date = line.trim(), why = ''] =
            /(?:^|\s)#\s*known-until:\s*(\S+)(?:\s+(\S.*))?$/.exec(line) ?? [];
        return [{ label: `${file}:${String(index + 1)} ${why}`.trimEnd(), date }];
    });

/**
 * Which dates are close or past.
 *
 * @param entries - the dates found
 * @param today - `YYYY-MM-DD`, UTC
 * @returns `failures` for a passed date (or one that is not a date), `warnings` for one within 14 days
 */
export const judgeExpiries = (
    entries: Expiry[],
    today: string
): { failures: string[]; warnings: string[] } => {
    const failures: string[] = [];
    const warnings: string[] = [];
    for (const { label, date } of entries) {
        const daysLeft = Math.round((Date.parse(date) - Date.parse(today)) / DAY_MS);
        if (!DATE.test(date) || Number.isNaN(daysLeft))
            failures.push(`${label}: "${date}" is not a YYYY-MM-DD date`);
        else if (daysLeft < 0)
            failures.push(`${label}: expired on ${date}. Fix it, or renew the date on purpose.`);
        else if (daysLeft <= WARN_DAYS)
            warnings.push(`${label}: expires on ${date} (${String(daysLeft)} days).`);
    }
    return { failures, warnings };
};

// Runs only as the entry point: a test imports the two functions above without reading the repo.
if (path.basename(process.argv[1] ?? '') === 'known-until.ts') {
    const github = path.resolve(path.dirname(process.argv[1] ?? ''), '../../.github');
    const files = readdirSync(github, { recursive: true, encoding: 'utf8' }).filter((file) =>
        /\.ya?ml$/.test(file)
    );
    const entries = files.flatMap((file) =>
        expiriesIn(`.github/${file}`, readFileSync(path.join(github, file), 'utf8'))
    );
    const { failures, warnings } = judgeExpiries(entries, new Date().toISOString().slice(0, 10));
    if (files.length === 0) failures.push('no YAML file in .github: the sweep reads nothing');
    for (const warning of warnings) console.warn(`[expiry] warning: ${warning}`);
    for (const failure of failures) console.error(`[expiry] ${failure}`);
    console.info(`[expiry] ${String(entries.length)} dates in ${String(files.length)} files.`);
    process.exitCode = failures.length > 0 ? 1 : 0;
}
