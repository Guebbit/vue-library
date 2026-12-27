#!/usr/bin/env tsx
/**
 * Dates the repo wrote down for looking again — `npm run check:expiry`. A dependency held back
 * "until 2027-03-31" is only honest while someone reads the day: this warns from 14 days ahead. A date
 * that has passed is no fault of the commit at hand, so only the weekly workflow, which asks with
 * `--strict`, is red then, and opens an issue. A date nobody can read is red everywhere.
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
 * @returns `unreadable` for what is no date, `expired` for a passed one, `close` for one within 14 days
 */
export const judgeExpiries = (
    entries: Expiry[],
    today: string
): { unreadable: string[]; expired: string[]; close: string[] } => {
    const unreadable: string[] = [];
    const expired: string[] = [];
    const close: string[] = [];
    for (const { label, date } of entries) {
        const daysLeft = Math.round((Date.parse(date) - Date.parse(today)) / DAY_MS);
        if (!DATE.test(date) || Number.isNaN(daysLeft))
            unreadable.push(`${label}: "${date}" is not a YYYY-MM-DD date`);
        else if (daysLeft < 0)
            expired.push(`${label}: expired on ${date}. Fix it, or renew the date on purpose.`);
        else if (daysLeft <= WARN_DAYS)
            close.push(`${label}: expires on ${date} (${String(daysLeft)} days).`);
    }
    return { unreadable, expired, close };
};

// Runs only as the entry point: a test imports the two functions above without reading the repo.
if (path.basename(process.argv[1] ?? '') === 'known-until.ts') {
    const isStrict = process.argv.includes('--strict');
    // The test names a folder of its own.
    const github = path.resolve(
        process.argv.slice(2).find((argument) => argument !== '--strict') ??
            path.join(path.dirname(process.argv[1] ?? ''), '../../.github')
    );
    const files = readdirSync(github, { recursive: true, encoding: 'utf8' }).filter((file) =>
        /\.ya?ml$/.test(file)
    );
    const entries = files.flatMap((file) =>
        expiriesIn(`.github/${file}`, readFileSync(path.join(github, file), 'utf8'))
    );
    const { unreadable, expired, close } = judgeExpiries(
        entries,
        new Date().toISOString().slice(0, 10)
    );
    if (files.length === 0) unreadable.push('no YAML file in .github: the sweep reads nothing');
    const failures = isStrict ? [...unreadable, ...expired] : unreadable;
    for (const warning of isStrict ? close : [...expired, ...close])
        console.warn(`[expiry] warning: ${warning}`);
    for (const failure of failures) console.error(`[expiry] ${failure}`);
    console.info(`[expiry] ${String(entries.length)} dates in ${String(files.length)} files.`);
    process.exitCode = failures.length > 0 ? 1 : 0;
}
