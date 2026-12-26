/**
 * @module
 * A comment citing a `.ts`/`.tsx` file is checked against the files that exist, the same way
 * `scripts/docs/check-references.ts` checks every docs page: `scripts/docs/repo-references.ts`
 * holds what the two share.
 *
 * Skipped: a path with a `<placeholder>` segment (`src/components/<folder>/index.ts`), which says
 * "this part varies", and anything inside a URL. Not type-aware: comments are not in the AST, so
 * this walks the token stream.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { ESLintUtils } from '@typescript-eslint/utils';
import { allowed, claimsAPath, repoTargets, resolves, ROOT } from '../docs/repo-references';

/** Anything that looks like a URL. Blanked before scanning, so their paths are never matched. */
const URL_LIKE = /\w+:\/\/\S+|\bwww\.\S+/g;

/**
 * One path segment of a `.ts`/`.tsx` reference: an ordinary word, or a `<placeholder>` standing in
 * for whatever varies — a component, an example filename. Built into the reference regex itself
 * (rather than filtered out afterwards) so `src/components/<folder>/index.ts` is captured and skipped WHOLE, instead of leaving a dangling trailing segment behind once `<name>`
 * is thrown away.
 */
const TS_SEGMENT = String.raw`(?:[\w.-]+|<[\w-]+>)`;

/** A `.ts`/`.tsx` filename, with whatever path (real or `<placeholder>`) it was given. */
const TS_REFERENCE = new RegExp(String.raw`(?:${TS_SEGMENT}/)*${TS_SEGMENT}\.tsx?\b`, 'g');

/** The repo's files, read once per lint run, not per file. */
let targetsCache: { targets: Set<string>; roots: Set<string> } | undefined;

/** Reads {@link targetsCache}, populating it from `repoTargets` on the first call. */
const targets = (): { targets: Set<string>; roots: Set<string> } =>
    (targetsCache ??= repoTargets(ROOT));

/**
 * Whether a `.ts`/`.tsx` reference resolves. A `<placeholder>` is skipped, a `./` or `../` path is
 * read from the file the comment lives in, and everything else the way a docs page's citation is:
 * by suffix, against every file of the repo.
 */
const resolvesTsReference = (reference: string, filename: string): boolean => {
    if (reference.includes('<')) return true;

    if (reference.startsWith('./') || reference.startsWith('../'))
        return existsSync(path.resolve(path.dirname(filename), reference));

    const { targets: own, roots } = targets();
    return !claimsAPath(roots, reference) || allowed(reference) || resolves(own, reference);
};

/** `RuleCreator`'s two type parameters: this rule takes no options and reports one message. */
type Options = [];

/** The one message this rule reports: a comment names a file that does not exist. */
type MessageIds = 'stale';

/** Flags a `.ts`/`.tsx` reference inside a comment that does not resolve to a file of the repo. */
export const commentLinks = ESLintUtils.RuleCreator.withoutDocs<Options, MessageIds>({
    meta: {
        type: 'problem',
        docs: {
            description: 'Comments may only reference a .ts/.tsx file that exists'
        },
        schema: [],
        messages: {
            stale:
                '`{{reference}}` does not exist. A renamed or removed file leaves this comment ' +
                'pointing at nothing — fix the reference, or wrap the varying part in ' +
                '`<angle-brackets>` if it names a placeholder rather than a real file.'
        },
        defaultOptions: []
    },
    create(context) {
        return {
            Program() {
                for (const comment of context.sourceCode.getAllComments()) {
                    const text = comment.value.replaceAll(URL_LIKE, ' ');

                    for (const match of text.matchAll(TS_REFERENCE)) {
                        if (resolvesTsReference(match[0], context.filename)) continue;
                        context.report({
                            loc: comment.loc,
                            messageId: 'stale',
                            data: { reference: match[0] }
                        });
                    }
                }
            }
        };
    }
});
