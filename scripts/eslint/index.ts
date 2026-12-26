/**
 * @module
 * The lint rules of this repo's own. One file per rule, so each can be tested alone with
 * `RuleTester`: see `tests/unit/scripts/eslint/`.
 */
import { commentLinks } from './comment-links';
import { maxDepthThroughClosures } from './max-depth-through-closures';

/** The plugin's rule table: rule name (as used in `eslint.config.ts`) to implementation. */
export default {
    'comment-links': commentLinks,
    'max-depth-through-closures': maxDepthThroughClosures
};
