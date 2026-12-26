/**
 * @module
 * What a docs page's text alone can get wrong, as pure checks: a script `package.json` does not
 * have, a heading lost in a paragraph, the sign of a line break in a comment, and a pointer to plans
 * nobody else has. `check-references.ts` supplies the pages and the script names and reports what
 * fails here.
 *
 * Kept apart from the file-path sweep because these need no file tree, only a page's text and a
 * list of names, which makes each rule a plain function a spec can drive with a fixture.
 */
import { createFenceReader } from './fence-reader';

/**
 * A text and where it lives, the unit every check below reports against.
 */
export interface DocumentPage {
    /** Repo-relative path, for the report. */
    path: string;
    /** Its text: a page's markdown, or a source file. */
    text: string;
}

/**
 * One claim that does not hold, with the page that makes it.
 */
export interface FactFinding {
    /** Page the claim is on. */
    page: string;
    /** What is wrong, in one line. */
    problem: string;
}

/** Opt-out for a line about the reader's own app: its files and scripts are not ours. */
export const IGNORE_LINE = '<!-- doc-paths:ignore -->';

/**
 * Every `npm run <script>` a page names, inline or in a fence, but on a line of {@link IGNORE_LINE}.
 * A trailing `--` argument list is not part of the name.
 *
 * @param text - A page's markdown.
 * @returns The distinct script names cited.
 */
export const npmScriptsCited = (text: string): string[] => [
    ...new Set(
        text
            .split('\n')
            .filter((line) => !line.includes(IGNORE_LINE))
            .flatMap((line) => [...line.matchAll(/\bnpm run ([\w.:-]+)/g)])
            .map(([, name]) => name)
    )
];

/**
 * Scripts a page tells a reader to run that `package.json` does not have.
 *
 * @param pages - The pages to sweep.
 * @param known - The script names of `package.json`.
 * @returns One finding per page and missing script.
 */
export const missingScripts = (pages: DocumentPage[], known: ReadonlySet<string>): FactFinding[] =>
    pages.flatMap(({ path, text }) =>
        npmScriptsCited(text)
            .filter((name) => !known.has(name))
            .map((name) => ({ page: path, problem: `\`npm run ${name}\` is not a script` }))
    );

/**
 * Headings that stand after other text on their line: Markdown prints them as part of the
 * paragraph, and the page loses the section. Code, fenced or inline, is left out.
 *
 * @param pages - The pages to sweep.
 * @returns One finding per line.
 */
export const lostHeadings = (pages: DocumentPage[]): FactFinding[] =>
    pages.flatMap(({ path, text }) => {
        const isCode = createFenceReader();
        return text.split('\n').flatMap((line, index) => {
            if (isCode(line)) return [];
            const heading = /\S\s*(?<!#)(#{2,3}\s.*)/.exec(line.replaceAll(/`[^`]*`/g, '``'))?.[1];
            return heading
                ? [
                      {
                          page: `${path}:${String(index + 1)}`,
                          problem: `the heading "${heading}" stands after other text: give it a line of its own`
                      }
                  ]
                : [];
        });
    });

/**
 * Comments that hold the sign of a line break. It comes from a text cut out of a table, and an
 * editor shows it to whoever points at the name.
 *
 * @param sources - The source files to sweep.
 * @returns One finding per line with the sign.
 */
export const lineBreakSigns = (sources: DocumentPage[]): FactFinding[] =>
    sources.flatMap(({ path, text }) =>
        text.split('\n').flatMap((line, index) =>
            line.includes('\u23CE')
                ? [
                      {
                          page: path,
                          problem: `line ${String(index + 1)} holds the sign U+23CE: break the line`
                      }
                  ]
                : []
        )
    );

/**
 * What the plans of this library were numbered by: a rule (`AD-` and a number), a requirement or a
 * scenario (`FR-`, `S-` and a name), a decision (a name, a slash, `C` and a number), and their folder.
 */
const PLAN_MARK =
    /\bAD-\d+|\b(?:FR|S)-[a-z]+(?:-[a-z]+)*[.-]\d+|\b[a-z]{3,}(?:-[a-z\d]+)*\/[CDW]\d{1,2}\b|\([CDW]\d{1,2}\)|\.work\//;

/**
 * Pointers to the plans, which are not in the repo: whoever reads one cannot look it up. The reason
 * itself belongs in its place.
 *
 * @param sources - The files to sweep.
 * @returns One finding per line with a pointer.
 */
export const planMarks = (sources: DocumentPage[]): FactFinding[] =>
    sources.flatMap(({ path, text }) =>
        text.split('\n').flatMap((line, index) => {
            const mark = PLAN_MARK.exec(line)?.[0];
            return mark === undefined
                ? []
                : [
                      {
                          page: `${path}:${String(index + 1)}`,
                          problem: `"${mark}" points to a plan nobody can read here: write the reason`
                      }
                  ];
        })
    );
