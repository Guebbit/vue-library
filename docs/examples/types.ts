/**
 * @module
 * The types of the two files a folder of examples may hold beside its `.vue` files: `exceptions`
 * and `controls`. What a type cannot say, the contract tests check.
 */

/** What every accepted difference says. */
interface AcceptedDifference {
    /** File name without `.vue`. `'*'`: every example of the folder, for `adds` only. */
    example: string;
    /** Required when the file has regions. */
    region?: string;
    /** Why ours is right. */
    reason: string;
    /** What css-ui must change. */
    endsWhen: string;
    accepted: { by: 'architect' | 'user'; on: string };
}

/** The seven kinds of difference. */
type AcceptedCheck =
    /** Exact text in css-ui's region, changed before anything is compared. */
    | { check: 'markup'; from: string; to: string; count: number }
    /**
     * The words alone: css-ui's text names a class where our reader writes a prop. The tags in both
     * texts are the same.
     */
    | { check: 'text'; from: string; to: string; count: number }
    /** Ours adds `role`, `aria-*`, or `value` on an `input`, that css-ui's example lacks. */
    | { check: 'adds'; tag: string; attributes: readonly string[] }
    /** The region is not reproduced. */
    | { check: 'region' }
    /** `part` and `property` as the comparison of styles names them. */
    | { check: 'style'; part: string; property: string }
    | { check: 'pixels'; maxRatio: number }
    /** `count`: every element of ours that fails the rule, those css-ui has too included. */
    | { check: 'axe'; rule: string; surface: 'light' | 'dark'; count: number };

/**
 * One accepted difference between an example and css-ui, in the folder's `exceptions` file. It needs
 * the word of the library's owner. It turns red as soon as the difference is gone.
 */
export type ExampleException = AcceptedDifference & AcceptedCheck;

/** The settings of a folder's playgrounds, in its `controls` file, by export name. */
export type Controls = Record<
    string,
    {
        /**
         * The values it starts with. Must hold every required prop. A css variable in its `vars` has
         * a control in `vars` below, or a reason in `skip`: `'vars=padding'`.
         */
        initial?: Record<string, unknown>;
        /** Variable name as in the `vars` prop, from and to; `true` for a colour. */
        vars?: Record<string, `${string} ${string}` | true>;
        /** Prop, then the name shown, then the value. A component prints as `:as="Name"`. */
        samples?: Record<string, Record<string, unknown>>;
        /**
         * Prop, one word of it or one css variable, then the reason, printed in the group "Not here": "`to`, it takes
         * …". A reason leads on: to a title of the page, `"Links" below`, or by a link.
         *
         * @example { to: 'It takes a route of your app. See "Links" below.', 'type=number': '…' }
         */
        skip?: Record<string, string>;
        /**
         * Pairs the types refuse together: a prop, or one word of it, `unset` too. Beside the control stands
         * "Not with `effect`: the types refuse it".
         *
         * @example [['size=xs', 'effect']]
         */
        apart?: readonly (readonly [string, string])[];
        /**
         * What a component cannot do without, though the API lists it as optional: a `label` that
         * names it. A reader who empties its control gets the first value back.
         */
        keeps?: readonly string[];
        /**
         * What a word needs beside it, for types that take the two only together: the panel sets
         * both. `unset` is a word too, and so is the name of a sample. An `undefined` takes a prop
         * away.
         *
         * @example { 'mode=links': { items: links, modelValue: undefined } }
         */
        brings?: Record<string, Record<string, unknown>>;
    }
>;
