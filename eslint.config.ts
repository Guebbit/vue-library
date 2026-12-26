import eslint from '@eslint/js';
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import pluginStylistic from '@stylistic/eslint-plugin';
import pluginVitest from '@vitest/eslint-plugin';
import {
    configureVueProject,
    defineConfigWithVueTs,
    vueTsConfigs
} from '@vue/eslint-config-typescript';
import boundaries from 'eslint-plugin-boundaries';
import pluginJsdoc from 'eslint-plugin-jsdoc';
import pluginJsxA11y from 'eslint-plugin-jsx-a11y-x';
import pluginRegexp from 'eslint-plugin-regexp';
import pluginUnicorn from 'eslint-plugin-unicorn';
import pluginVue from 'eslint-plugin-vue';
import pluginVueA11y from 'eslint-plugin-vuejs-accessibility';
import type { Linter } from 'eslint';
import { globalIgnores } from 'eslint/config';
import globals from 'globals';
import localRules from './scripts/eslint/index';

/**
 * The bodies that own most of a file, where "top-level" means their outermost level, not the
 * file's: a composable (`const useX = () => {…}` or `function useX() {…}`).
 */
const OWNING_BODY =
    'VariableDeclarator[id.name=/^use[A-Z]/] > ArrowFunctionExpression > BlockStatement, FunctionDeclaration[id.name=/^use[A-Z]/] > BlockStatement';

/** A statement directly in the file or directly in an {@link OWNING_BODY}. */
const LAYOUT_LEVEL = `:matches(Program, ${OWNING_BODY})`;

/**
 * What the blank-line rule counts as a declaration at that level: `const`, function, class, type
 * and interface, exported or not. Imports, bare `export { a }` and `export * from` are not
 * declarations of ours.
 *
 * Scoped by selector, not by statement kind: `padding-line-between-statements` otherwise applies
 * inside every block, and a function body's own consecutive `const`s are the author's call.
 */
const LAYOUT_DECLARATION = `${LAYOUT_LEVEL} > :matches(VariableDeclaration, FunctionDeclaration, ClassDeclaration, TSInterfaceDeclaration, TSTypeAliasDeclaration, TSModuleDeclaration, ExportNamedDeclaration[declaration], ExportDefaultDeclaration)`;

/** Any statement at that level: the other side of a {@link LAYOUT_DECLARATION} pair. */
const LAYOUT_STATEMENT = `${LAYOUT_LEVEL} > *`;

/**
 * A function overload signature, bare or exported: it and its implementation are one declaration
 * written in several lines, so no blank line is asked between them.
 */
const LAYOUT_OVERLOAD =
    'Program > :matches(TSDeclareFunction, ExportNamedDeclaration:has(> TSDeclareFunction))';

/**
 * The project-local rules as one plugin object. Flat config refuses two different objects under
 * the same plugin key, so every block that uses `local/*` shares this one.
 */
const localPlugin = { rules: localRules };

/**
 * The layers of `src`, lowest first: `internal`, `composables`, `components`, then the entry files.
 *
 * ORDER IS SIGNIFICANT: the first descriptor to match a path wins, so the fixture must come before
 * the `internal` folder that holds it. `partialMatch: false` anchors each pattern at the repo root.
 */
const boundariesElements = [
    { type: 'fixture', pattern: 'src/internal/fixture', partialMatch: false },
    { type: 'internal', pattern: 'src/internal', partialMatch: false },
    { type: 'composables', pattern: 'src/composables', partialMatch: false },
    {
        type: 'component',
        pattern: 'src/components/*',
        capture: ['component'],
        partialMatch: false
    },
    { type: 'generated', pattern: 'src/generated', partialMatch: false }
];

/** Files with rights of their own, whatever folder they sit in. */
const boundariesFiles = [
    { pattern: 'src/*.ts', category: 'entry' },
    { pattern: 'src/components/*/*.options.ts', category: 'options' }
];

/**
 * Who may import whom. `default: 'disallow'` below refuses every edge; each entry here opens or
 * words one, and the LAST matching one wins. Types count too, not only run-time imports.
 */
const layerPolicies = [
    // npm packages belong to no layer. What the published types may name is `tests/package`'s check.
    { allow: { to: { module: { origin: 'external' } } } },
    {
        from: { element: { type: 'internal' } },
        allow: { to: { element: { type: 'internal' } } }
    },
    {
        from: { element: { type: 'composables' } },
        allow: { to: { element: { type: ['composables', 'internal'] } } }
    },
    {
        from: { element: { type: ['component', 'fixture'] } },
        allow: { to: { element: { type: ['composables', 'internal'] } } }
    },
    // The written-out props are made from the components and are their public types: a component may
    // name them, as a type, and nothing else that is generated.
    {
        from: { element: { type: 'component' } },
        allow: {
            to: { element: { type: 'generated', fileInternalPath: 'props.ts' } },
            dependency: { kind: 'type' }
        }
    },
    // Another component only through its own entry…
    {
        from: { element: { type: ['component', 'fixture'] } },
        disallow: { to: { element: { type: 'component' } } },
        message:
            'Import another component through its own entry, `../<folder>/index`, never one of its files.'
    },
    {
        from: { element: { type: ['component', 'fixture'] } },
        allow: { to: { element: { type: 'component', fileInternalPath: 'index.ts' } } }
    },
    // …while its own files are open to it, and an options file may read another's table: a plain
    // script must be able to load it, and `index.ts` would bring the component along.
    {
        from: { element: { type: 'component' } },
        allow: {
            to: {
                element: {
                    type: 'component',
                    captured: { component: '{{ from.element.captured.component }}' }
                }
            }
        }
    },
    {
        from: { file: { categories: ['options'] } },
        allow: { to: { file: { categories: ['options'] } } }
    },
    // css-ui builds its other panels on Panel: they draw the same layers with the same function,
    // which is no component and so cannot be in `index.ts`, where it would be public.
    {
        from: { element: { type: 'component', captured: { component: 'panel-*' } } },
        allow: {
            to: {
                element: {
                    type: 'component',
                    captured: { component: 'panel' },
                    fileInternalPath: 'draw-layers.ts'
                }
            }
        }
    },
    // css-ui's other disclosures ask whether they stand in a group: its key is private too.
    {
        from: { element: { type: 'component', captured: { component: 'disclosure-*' } } },
        allow: {
            to: {
                element: {
                    type: 'component',
                    captured: { component: 'disclosure' },
                    fileInternalPath: 'disclosure-group-context.ts'
                }
            }
        }
    },
    {
        from: { file: { categories: ['entry'] } },
        allow: {
            to: [
                { element: { type: ['internal', 'composables', 'generated'] } },
                { element: { type: 'component', fileInternalPath: 'index.ts' } }
            ]
        }
    },
    // The fixture is a test double: nothing that ships may know it, not even as a type.
    {
        disallow: { to: { element: { type: 'fixture' } } },
        message:
            'The fixture is private: nothing in `src` imports it. Specs, examples and scripts may.'
    },
    {
        from: { element: { type: 'fixture' } },
        allow: { to: { element: { type: 'fixture' } } }
    }
];

/**
 * `x as unknown as T` — the double cast that erases the type system's objection instead of
 * answering it — is banned everywhere, tests included. `no-restricted-syntax` does not merge
 * across configs (the last match REPLACES the list), so every block that sets it spreads this in.
 */
const bannedDoubleCasts = [
    {
        selector: 'TSAsExpression > TSAsExpression[typeAnnotation.type="TSUnknownKeyword"]',
        message:
            '`as unknown as T` erases the type error instead of answering it. Type the source honestly — or, for a hand-built test stub, use the one sanctioned seam: `asStub<T>()` from tests/support/stub.ts.'
    },
    {
        selector: 'TSAsExpression > TSAsExpression[typeAnnotation.type="TSAnyKeyword"]',
        message:
            '`as any as T` erases the type error instead of answering it. Type the source honestly — or, for a hand-built test stub, use `asStub<T>()` from tests/support/stub.ts.'
    }
];

/** The types of the one cast a component file may have: what gives a component its public types. */
const PUBLIC_CAST =
    ':matches([typeAnnotation.typeName.name=/^(?:PublicComponent|WrapperComponent)$/], [typeAnnotation.type="TSConstructorType"][typeAnnotation.returnType.typeAnnotation.typeName.name="GenericInstance"])';

/** {@link bannedDoubleCasts} for `src`, where {@link PUBLIC_CAST} alone may go through `unknown`. */
const bannedDoubleCastsInSource = bannedDoubleCasts.map(({ selector, message }) => ({
    selector: selector.includes('TSUnknownKeyword')
        ? `:not(${PUBLIC_CAST}) > ${selector.slice(selector.indexOf('>') + 1).trim()}`
        : selector,
    message
}));

/** Every node that names another module: static, dynamic, re-export and `import('…')` as a type. */
const MODULE_REFERENCE =
    ':matches(ImportDeclaration, ExportNamedDeclaration, ExportAllDeclaration, ImportExpression, TSImportType)';

/**
 * Text that ends up as a class name: quoted, not a number or `null`. What it is compared with, the
 * key it is read by and another function's argument are no class names.
 */
const CLASS_TEXT =
    ':not(BinaryExpression, MemberExpression, CallExpression[callee.name!=/^(?:uiClass|classProp)$/]) > :matches(Literal[raw=/^["\']/], TemplateLiteral)';

/** What a class name written in place says. */
const CLASS_TEXT_MESSAGE =
    'No class name is written here. Put it in the options file, in `options` or `parts`, and pass that to `uiClass`.';

/** The attributes whose text a reader hears or sees. */
const READER_ATTRIBUTE = 'JSXAttribute[name.name=/^(?:aria-label|title|alt|placeholder)$/]';

/** What text written in a component says. */
const BUILT_IN_WORD_MESSAGE =
    'A built-in word is a prop with an English default, so an app can translate it.';

/** What a layout read inside `computed()` says. */
const LAYOUT_READ_MESSAGE =
    'A layout read inside `computed()` forces a reflow on every render. Measure in a ResizeObserver or `onMounted`, or let css-ui do it.';

/** The source rules of the library: what no file under `src` may contain. */
const bannedInSource = [
    ...bannedDoubleCastsInSource,
    {
        selector: `${MODULE_REFERENCE}[source.value=/\\.(?:css|scss|sass|less|styl|pcss)(?:\\?|$)|^@guebbit\\u002Fcss-ui(?:\\u002F|$)/]`,
        message:
            'Components import no CSS: plain Node cannot load it. The app imports css-ui, or the resolver adds its files.'
    },
    {
        selector: `${MODULE_REFERENCE}[source.value=/^vue-router(?:\\u002F|$)/]`,
        message:
            'vue-router is an optional peer: never import it, not even for a type. Find the router at run time, and read the type of `to` from `GlobalComponents`.'
    },
    {
        selector: `JSXAttribute[name.name="class"] ${CLASS_TEXT}`,
        message: CLASS_TEXT_MESSAGE
    },
    {
        selector: 'JSXAttribute[name.name="class"] > Literal',
        message: CLASS_TEXT_MESSAGE
    },
    {
        selector: `CallExpression[callee.name=/^(?:uiClass|classProp)$/] ${CLASS_TEXT}`,
        message: CLASS_TEXT_MESSAGE
    },
    {
        selector:
            'CallExpression[callee.name=/^(?:uiClass|classProp)$/] > :matches(Literal[raw=/^["\']/], TemplateLiteral)',
        message: CLASS_TEXT_MESSAGE
    },
    {
        selector: 'CallExpression[callee.name="defineComponent"][arguments.0.type=/Function/]',
        message:
            'Use the object form of `defineComponent`: the function form loses lint, defaults and API tables.'
    },
    {
        selector: 'TSEnumDeclaration',
        message: 'No `enum`: a union read from the option table erases at build time.'
    },
    {
        selector: 'ThrowStatement',
        message: 'Components never throw. Warn once through `warn` and go on.'
    },
    {
        selector:
            ':matches(JSXAttribute[name.name="innerHTML"], MemberExpression[property.name="innerHTML"])',
        message: '`innerHTML` runs whatever markup it is given. Use a slot.'
    },
    {
        selector: 'JSXAttribute[name.name=/^autofocus$/i]',
        message:
            '`autofocus` moves the focus without asking. The app decides: the attribute falls through to the control.'
    },
    {
        selector: String.raw`:matches(JSXText[value=/\p{L}/u], :matches(JSXElement, JSXFragment) > JSXExpressionContainer > Literal[value=/\p{L}/u])`,
        message: BUILT_IN_WORD_MESSAGE
    },
    {
        selector: String.raw`:matches(${READER_ATTRIBUTE} > Literal[value=/\p{L}/u], ${READER_ATTRIBUTE} > JSXExpressionContainer > Literal[value=/\p{L}/u])`,
        message: BUILT_IN_WORD_MESSAGE
    },
    {
        selector: 'TryStatement',
        message:
            'try/catch in production code is for the rare spot where a throwing API has no safe wrapper and the failure has a local answer. If this spot truly needs one, disable this rule on the line with a description of what is being contained.'
    },
    {
        selector:
            "CallExpression[callee.name='computed'] CallExpression:matches([callee.name='getComputedStyle'], [callee.property.name='getBoundingClientRect'], [callee.property.name='getComputedStyle'])",
        message: LAYOUT_READ_MESSAGE
    },
    {
        selector:
            "CallExpression[callee.name='computed'] MemberExpression[property.name=/^(?:offset|client|scroll)(?:Width|Height|Top|Left)$/]",
        message: LAYOUT_READ_MESSAGE
    }
];

/**
 * The files a plain script reads without a build: options files, and the class words they share.
 * Node loads them as they are, so every import must be erased or name a real `.ts` file.
 */
const PLAIN_NODE_FILES = ['src/**/*.options.ts', 'src/internal/animate-classes.ts'];

/** What the ordinary source files may not do, and {@link PLAIN_NODE_FILES} must. */
const bannedTsEnding = {
    selector: String.raw`${MODULE_REFERENCE}[source.value=/^\..*\.tsx?$/]`,
    message:
        'Leave the `.ts` ending out: the build writes the path. Only options files need it, so a plain script can read them.'
};

/** What {@link PLAIN_NODE_FILES} may not do. */
const bannedInOptionsFiles = [
    {
        selector: String.raw`ImportDeclaration[importKind!="type"][source.value!=/(?:\.options|\u002Fanimate-classes)\.ts$/]`,
        message:
            'An options file takes `import type`, or a value from a path ending in `.options.ts` or `/animate-classes.ts`: a plain script must be able to read it.'
    },
    {
        selector: 'ImportExpression',
        message: 'An options file is a plain table: it imports nothing at run time.'
    },
    {
        selector: ':matches(ExportAllDeclaration, ExportNamedDeclaration[source])',
        message:
            'An options file re-exports nothing: whoever needs the other table imports it from there.'
    }
];

/** The one place for each global the components may not touch, and what to use instead. */
const BANNED_GLOBALS = {
    console: {
        name: 'console',
        message: 'Misuse is reported by `warn` in `src/internal/warn.ts`: once, in development.'
    },
    intl: {
        name: 'Intl',
        message:
            'Dates and numbers are formatted by the helpers of `src/internal/dates.ts`: one locale, one time zone rule.'
    },
    process: {
        name: 'process',
        message:
            'A browser has no `process`. The development check lives in `src/internal/warn.ts`; use its helper.'
    }
};

/** `no-restricted-globals` for a file, `globalThis.Intl` and its like included. */
const bannedGlobals = (names: (keyof typeof BANNED_GLOBALS)[]): Linter.RulesRecord => ({
    'no-restricted-globals': [
        'error',
        { globals: names.map((name) => BANNED_GLOBALS[name]), checkGlobalObject: true }
    ]
});

/** Formatting that follows the machine's locale: the same words as {@link BANNED_GLOBALS}' `Intl`. */
const bannedLocaleMethods = [
    'toLocaleString',
    'toLocaleDateString',
    'toLocaleTimeString',
    'toLocaleLowerCase',
    'toLocaleUpperCase'
].map((property) => ({ property, message: BANNED_GLOBALS.intl.message }));

/**
 * The plugin's tuning, in one place: the house list, shared with the boilerplates.
 *
 *   no-null              — an option table writes `null` for "no class", the DOM returns it, and
 *                          `ref<T | null>(null)` is Vue's own idiom.
 *   no-useless-undefined — a prop whose absence means something declares `default: undefined`.
 */
const unicornTuningRules: Linter.RulesRecord = {
    'unicorn/no-null': 'off',
    'unicorn/no-useless-undefined': 'off',
    'no-nested-ternary': 'off',
    'unicorn/no-nested-ternary': 'off',
    'unicorn/prefer-top-level-await': 'off',

    // `unicorn/recommended` rules turned off, with the reason for each group. A rule not listed
    // here either passes as it is or was fixed where it fired.
    //   Contradicts a house rule: prefer-await (the house prefers `.then` chains for one or two
    //     awaits), single-line-block-comment-style (docblocks are the house comment shape),
    //     prefer-then-catch (`.then(ok, fail)` and `.then(ok).catch(fail)` differ: a rewrite).
    //   Deliberate here: prefer-https (tests use `http://` on purpose), no-error-property-assignment
    //     (tests build error stubs by setting `name`), no-exports-in-scripts (`scripts/` files
    //     export for their own unit tests), prefer-string-repeat (reads worse on `'    '`),
    //     prefer-combined-guards (loses the one-line-per-reason early exits).
    //   Opinion, no bug behind it, each a judgement call at hundreds of sites: every rule below
    //     that is not named above.
    'unicorn/prefer-await': 'off',
    'unicorn/single-line-block-comment-style': 'off',
    'unicorn/prefer-then-catch': 'off',
    'unicorn/prefer-https': 'off',
    'unicorn/no-error-property-assignment': 'off',
    'unicorn/no-exports-in-scripts': 'off',
    'unicorn/prefer-string-repeat': 'off',
    'unicorn/prefer-combined-guards': 'off',
    'unicorn/no-top-level-side-effects': 'off',
    'unicorn/no-top-level-assignment-in-function': 'off',
    'unicorn/consistent-boolean-name': 'off',
    'unicorn/consistent-conditional-object-spread': 'off',
    'unicorn/prefer-ternary': 'off',
    'unicorn/max-nested-calls': 'off',
    'unicorn/no-unreadable-for-of-expression': 'off',
    'unicorn/require-array-sort-compare': 'off',
    'unicorn/prefer-iterator-to-array': 'off',
    'unicorn/no-computed-property-existence-check': 'off',
    'unicorn/prefer-simple-condition-first': 'off',
    'unicorn/no-non-function-verb-prefix': 'off',
    'unicorn/prefer-promise-try': 'off',
    'unicorn/prefer-promise-with-resolvers': 'off',
    'unicorn/prefer-logical-operator-over-ternary': 'off',
    'unicorn/prefer-minimal-ternary': 'off',
    'unicorn/prefer-else-if': 'off',
    'unicorn/prefer-includes-over-repeated-comparisons': 'off',
    'unicorn/prefer-number-is-safe-integer': 'off',
    'unicorn/no-return-array-push': 'off',
    'unicorn/no-this-outside-of-class': 'off',
    'unicorn/no-duplicate-loops': 'off',
    'unicorn/no-break-in-nested-loop': 'off',
    'unicorn/no-unsafe-promise-all-settled-values': 'off',
    'unicorn/no-declarations-before-early-exit': 'off',
    'unicorn/prefer-number-coercion': 'off',
    'unicorn/no-incorrect-template-string-interpolation': 'off',
    'unicorn/no-global-object-property-assignment': 'off',
    'unicorn/consistent-class-member-order': 'off',
    'unicorn/prefer-queue-microtask': 'off',
    'unicorn/prefer-smaller-scope': 'off',
    'unicorn/prefer-unicode-code-point-escapes': 'off',
    'unicorn/prefer-iterator-helpers': 'off',
    'unicorn/prefer-set-methods': 'off',

    // Arrived with unicorn 77-80. Every one with no hit in this repo is ON; the rest are off, one
    // reason each (hit counts from the run that set this list).
    // 7,960 hits: it would strip the leading asterisk from every docblock line, the house shape.
    'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
    // 22 hits: the `flatMap((x) => cond ? [v] : [])` filter-and-map idiom: one pass, and the types narrow.
    'unicorn/no-unnecessary-array-flat-map': 'off',
    // 12 hits: `param ?? fallback` is not a default parameter; a default fires on `undefined` only, so the rewrite is not null-safe.
    'unicorn/prefer-default-parameters': 'off',
    // 21 hits: positional arguments that mirror a library's own signature.
    'unicorn/prefer-options-parameter': 'off',

    // False positives:
    //   no-optional-chaining-on-undeclared-variable — flags `process.env.X?.trim()` and
    //     `process.getuid?.()` in Node scripts: `process` is declared, so it is a false positive.
    //   prefer-scoped-selector — `document.body.querySelector(...)` in tests already starts at a
    //     fixed root; a `:scope` prefix there adds noise and no isolation.
    'unicorn/no-optional-chaining-on-undeclared-variable': 'off',
    'unicorn/prefer-scoped-selector': 'off',
    //   require-css-escape — its autofix wraps every interpolated selector in `CSS.escape`, which
    //     jsdom does not implement, so every unit test touching one would throw; the values are constants and `data-test`
    //     names, never user input.
    'unicorn/require-css-escape': 'off',

    // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/HEAD/docs/rules/consistent-destructuring.md
    'unicorn/consistent-destructuring': 'error',

    // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/HEAD/docs/rules/filename-case.md
    // Every file is kebab-case, `tests/**` included. Components and their options files are the
    // one exception, and they are PascalCase rather than unchecked (see below).
    //
    // `.spec.ts` / `.test-d.ts` need no exemption: `multipleFileExtensions`
    // defaults on, so only the part before the FIRST dot is checked — `<name>`
    // in `<name>.spec.ts`. A spec is therefore named after the file it covers,
    // spelled identically, which is what makes the pair greppable.
    'unicorn/filename-case': [
        'error',
        {
            case: 'kebabCase'
        }
    ],

    // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/HEAD/docs/rules/catch-error-name.md
    'unicorn/catch-error-name': [
        'error',
        {
            name: 'error'
        }
    ],

    // https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/name-replacements.md
    'unicorn/name-replacements': [
        'error',
        {
            replacements: {
                i: false,
                e: false,
                len: false,
                prop: false,
                props: false,
                prev: false,
                // The components' own words: the prop `vars` and its `VarTable`, `splitAttrs`.
                args: false,
                attrs: false,
                var: false,
                vars: false,
                opts: {
                    options: true
                },
                ref: {
                    reference: false
                },
                // 76 added `repository -> repo` and `configuration -> config`: both stay as written.
                repository: false,
                configuration: false,
                // 80 added the reverse, `repo -> repository`.
                repo: false,
                // The folder `docs`, and the specs named after it.
                docs: false
            }
        }
    ]
};

/**
 * `@typescript-eslint` accommodations that relax `strictTypeChecked`/`stylisticTypeChecked`
 * for shapes this codebase relies on: numbers stringify one way; `=> emit(...)` is the
 * idiom, not a confusion; `_`-prefixed means "unused on purpose"; `value || fallback` on a
 * STRING is the spelling of "empty means unset"; and destructuring is required for objects
 * but not arrays.
 */
const typeScriptStrictnessReliefRules: Linter.RulesRecord = {
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/use-unknown-in-catch-callback-variable': 'off',

    '@typescript-eslint/restrict-plus-operands': [
        'error',
        {
            allowNumberAndString: true
        }
    ],

    '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
    '@typescript-eslint/no-unused-vars': [
        'error',
        {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_'
        }
    ],
    '@typescript-eslint/prefer-nullish-coalescing': [
        'error',
        { ignorePrimitives: { string: true } }
    ],
    'prefer-destructuring': 'off',
    '@typescript-eslint/prefer-destructuring': [
        'error',
        {
            VariableDeclarator: { array: false, object: true },
            AssignmentExpression: { array: false, object: false }
        }
    ]
};

/**
 * `@typescript-eslint/naming-convention`, the 78-line ladder covering every syntax kind
 * this codebase names: default identifiers, quoted wire keys, variables, classes/types,
 * functions, interfaces, type aliases, enums, type parameters and class/enum members.
 */
const namingConventionRule: Linter.RulesRecord = {
    '@typescript-eslint/naming-convention': [
        'error',
        /*
         * `allowSingleOrDouble`, not `allow`. A single leading underscore was permitted
         * and a double one was not — but `__esModule` and friends are fixed spellings
         * owned by other ecosystems, not names this codebase gets to choose.
         */
        {
            selector: 'default',
            format: ['camelCase', 'PascalCase'],
            leadingUnderscore: 'allowSingleOrDouble',
            trailingUnderscore: 'allow'
        },
        /*
         * Quoted keys are spelled by whoever owns the wire: `'Content-Type'`,
         * `'x-request-id'`, `'data-test'`. Requiring camelCase there asks the codebase to
         * rename an HTTP header, which is why this rule was being disabled inline at
         * every one of those call sites instead.
         * Vue owns `'update:modelValue'`, whose value is a function: the last two kinds.
         */
        {
            selector: [
                'objectLiteralProperty',
                'typeProperty',
                'objectLiteralMethod',
                'typeMethod'
            ],
            modifiers: ['requiresQuotes'],
            format: null
        },
        {
            selector: 'variable',
            format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
            leadingUnderscore: 'allowSingleOrDouble',
            trailingUnderscore: 'allow'
        },
        {
            selector: ['class', 'typeLike', 'enum'],
            format: ['PascalCase']
        },
        {
            selector: ['function'],
            format: ['camelCase'],
            leadingUnderscore: 'allow'
        },
        {
            selector: 'interface',
            format: ['PascalCase'],
            custom: {
                regex: '^I[A-Z]',
                match: false
            }
        },
        {
            selector: 'typeAlias',
            format: ['PascalCase'],
            custom: {
                regex: '^[TI][A-Z]',
                match: false
            }
        },
        {
            selector: 'enum',
            format: ['PascalCase'],
            custom: {
                regex: '^E[A-Z]',
                match: false
            }
        },
        {
            selector: 'typeParameter',
            format: ['PascalCase'],
            custom: {
                regex: '^T[A-Z]?',
                match: true
            }
        },
        {
            selector: ['memberLike', 'enumMember'],
            format: ['camelCase', 'PascalCase', 'UPPER_CASE', 'snake_case'],
            leadingUnderscore: 'allowSingleOrDouble',
            trailingUnderscore: 'allow'
        }
    ]
};

/**
 * The Vue rules that read a component's script: `.vue` in the docs, `.tsx` in the library.
 * They recognise the object form of `defineComponent` only, which is why that form is the rule.
 */
const vueScriptRules: Linter.RulesRecord = {
    'vue/component-definition-name-casing': 'error',
    'vue/one-component-per-file': 'error',
    'vue/prop-name-casing': 'error',
    'vue/require-explicit-emits': 'error',
    'vue/require-prop-types': 'error',
    'vue/no-required-prop-with-default': 'error',
    // A `ref().value` or a prop read once in the root of `setup` is a snapshot: the later change
    // never reaches the code that copied it.
    'vue/no-ref-object-reactivity-loss': 'error',
    'vue/no-setup-props-reactivity-loss': 'error'
};

/** The non-layout rules of the Vue style guide for templates: Prettier owns layout. */
const vueTemplateRules: Linter.RulesRecord = {
    'vue/attribute-hyphenation': 'error',
    'vue/html-end-tags': 'error',
    'vue/no-template-shadow': 'error',
    'vue/v-bind-style': 'error',
    'vue/v-on-event-hyphenation': 'error',
    'vue/v-on-style': 'error',
    'vue/v-slot-style': 'error',
    'vue/no-lone-template': 'error',
    'vue/no-multiple-slot-args': 'error',
    'vue/attributes-order': 'error',
    'vue/this-in-template': 'error',
    'vue/no-v-html': 'error',
    'vue/block-order': ['error', { order: ['script', 'template', 'style'] }]
};

/**
 * The preset's own default (`allowComponentTypeUnsafety: true`) turns off the five `no-unsafe-*`
 * rules for every `.ts` AND `.vue` file. This repo bans `any` outright, so they stay on. Must run
 * before `defineConfigWithVueTs`: it sets module-level state the preset reads. `rootDir` is where
 * the preset looks for `.vue` files; its default is the folder ESLint was started from.
 */
configureVueProject({
    allowComponentTypeUnsafety: false,
    // The docs' theme is in `docs/.vitepress`.
    includeDotFolders: true,
    rootDir: import.meta.dirname
});

/**
 * The flat config. `defineConfigWithVueTs` composes the Vue and typescript-eslint presets with the
 * entries below, in order; later entries win.
 * https://github.com/vuejs/eslint-config-typescript
 */
export default defineConfigWithVueTs(
    {
        files: ['**/*.{ts,mts,tsx,vue}']
    },

    /** Build output, copies of css-ui, generated files and tools' own folders. */
    globalIgnores([
        'dist',
        'reports',
        'test-results',
        'playwright-report',
        'docs/.vitepress/dist',
        'docs/.vitepress/cache',
        '.stryker-tmp',
        'vendor',
        'tests/reference',
        'tests/package/node_modules',
        '**/generated/**',
        '**/*.timestamp-*.mjs',
        '.claude',
        '.work'
    ]),

    eslint.configs.recommended,
    pluginVue.configs['flat/essential'],
    // The strict and stylistic TYPE-CHECKED tiers: they catch what a syntax-only pass cannot.
    vueTsConfigs.strictTypeChecked,
    vueTsConfigs.stylisticTypeChecked,
    pluginUnicorn.configs.recommended,
    // ReDoS-prone and useless patterns. https://ota-meshi.github.io/eslint-plugin-regexp/
    pluginRegexp.configs['flat/recommended'],

    /** Every `eslint-disable` says why, and one that no longer silences anything is an error. */
    comments.recommended,
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'error',
            reportUnusedInlineConfigs: 'error'
        }
    },

    {
        languageOptions: {
            globals: { ...globals.browser },
            ecmaVersion: 'latest',
            sourceType: 'module',
            parserOptions: { extraFileExtensions: ['.vue'] }
        }
    },

    /** Rules for every file. */
    {
        plugins: { local: localPlugin },
        rules: {
            // A comment naming a `.ts`/`.tsx` file must name one that exists.
            'local/comment-links': 'error',
            'no-restricted-syntax': ['error', ...bannedDoubleCasts],
            // `as X` narrows a value that exists; an object literal cast to a type claims fields it
            // may not have. Type a variable, or use `satisfies`, so the compiler checks the literal.
            '@typescript-eslint/consistent-type-assertions': [
                'error',
                { assertionStyle: 'as', objectLiteralTypeAssertions: 'never' }
            ],
            // `void p` is checked like `p`: `void` alone hides a rejection.
            '@typescript-eslint/no-floating-promises': ['error', { ignoreVoid: false }],
            'no-console': 'error',
            'no-debugger': 'error',
            /** Nesting: blocks at 3 counted through callbacks, callbacks at 4; tests get 4 below. */
            'local/max-depth-through-closures': ['error', { max: 3 }],
            'max-nested-callbacks': ['error', 4],
            '@eslint-community/eslint-comments/require-description': 'error',

            'vue/multi-word-component-names': 'off',
            'vue/require-default-prop': 'off',
            ...unicornTuningRules,
            ...typeScriptStrictnessReliefRules,
            ...namingConventionRule
        }
    },

    /** The library: what a source file may contain. */
    {
        files: ['src/**/*.{ts,tsx}'],
        rules: {
            'no-restricted-syntax': ['error', ...bannedInSource, bannedTsEnding],
            'no-restricted-properties': ['error', ...bannedLocaleMethods],
            ...bannedGlobals(['console', 'intl', 'process']),
            // The entry above says where to go instead.
            'no-console': 'off'
        }
    },
    {
        files: PLAIN_NODE_FILES,
        rules: {
            'no-restricted-syntax': ['error', ...bannedInSource, ...bannedInOptionsFiles]
        }
    },
    {
        files: ['src/internal/warn.ts'],
        rules: bannedGlobals(['intl'])
    },
    {
        files: ['src/internal/dates.ts'],
        rules: { ...bannedGlobals(['console', 'process']), 'no-restricted-properties': 'off' }
    },
    {
        files: [
            'src/composables/use-color-check.ts',
            'src/composables/use-nested-control-check.ts'
        ],
        rules: bannedGlobals(['console', 'intl'])
    },

    /**
     * The layers: deny by default, one policy per allowed edge, and a file under `src` that
     * no descriptor claims is refused. Checked against the RESOLVED file, not the import string.
     */
    {
        files: ['src/**/*.{ts,tsx}'],
        plugins: { boundaries },
        settings: {
            'import/resolver': {
                typescript: { alwaysTryTypes: true, project: './tsconfig.src.json' }
            },
            // The default is the folder ESLint was started from, where no pattern would match.
            'boundaries/root-path': import.meta.dirname,
            'boundaries/elements': boundariesElements,
            'boundaries/files': boundariesFiles
        },
        rules: {
            'boundaries/no-unknown-files': 'error',
            'boundaries/dependencies': [
                'error',
                {
                    default: 'disallow',
                    message:
                        'Imports go one way: internal, composables, components, entries. Move the shared piece down a layer.',
                    // Without this, imports between two components are skipped entirely.
                    checkInternals: true,
                    policies: layerPolicies
                }
            ]
        }
    },

    /** Components: the Vue script rules, and accessibility on JSX. */
    {
        files: ['src/**/*.tsx'],
        rules: vueScriptRules
    },
    {
        ...pluginJsxA11y.configs.strict,
        files: ['src/**/*.tsx'],
        // Vue writes `for`, React `htmlFor`. The key is the plugin's own name.
        settings: { 'jsx-a11y-x': { attributes: { for: ['for'] } } }
    },

    /** The docs' `.vue` files: examples and theme. */
    ...pluginVueA11y.configs['flat/recommended'].map((block) => ({
        ...block,
        files: ['docs/**/*.vue']
    })),
    {
        files: ['docs/**/*.vue'],
        rules: {
            ...vueScriptRules,
            ...vueTemplateRules,
            'vue/comment-directive': ['error', { reportUnusedDisableDirectives: true }],
            // Allowed on our components: css-ui's dialog examples put it there.
            'vuejs-accessibility/no-autofocus': ['error', { ignoreNonDOM: true }]
        }
    },
    {
        // css-ui's examples put a checkbox inside its label, without `for`. That names it (WCAG
        // technique H44), and the examples must keep css-ui's markup.
        files: ['docs/examples/**/*.vue'],
        rules: {
            'vuejs-accessibility/label-has-for': [
                'error',
                { required: { some: ['nesting', 'id'] } }
            ]
        }
    },
    {
        // The "?" beside a label is a button: inside the label a press on it would press the field.
        // So the label stands apart and names its field with `for`.
        files: ['docs/.vitepress/theme/playground/*-control.vue'],
        rules: {
            'vuejs-accessibility/label-has-for': ['error', { required: 'id' }]
        }
    },
    {
        // The rule cannot see the id inside `v-bind="control"`. By name, one file at a time: each
        // is here because axe checks its names in the browser, `tests/browser/axe.spec.ts`.
        files: [
            'docs/examples/field/field-basics-default.vue',
            'docs/examples/field/field-basics-primary.vue'
        ],
        rules: { 'vuejs-accessibility/form-control-has-label': 'off' }
    },
    {
        // The rule cannot see the `<img alt>` a component draws inside the `<a>`. By name, one file
        // at a time: axe checks the name of the link in the browser.
        files: ['docs/examples/reveal-advancing-moon/reveal-advancing-moon-regular-default.vue'],
        rules: { 'vuejs-accessibility/anchor-has-content': 'off' }
    },

    /**
     * Exported API carries its own documentation, and the documentation is checked: a JSDoc block
     * on every export, components included, real tags, real parameter names.
     * `require-param` and `require-returns` stay off: a rule cannot tell when they add something.
     * https://github.com/gajus/eslint-plugin-jsdoc
     */
    {
        files: ['src/**/*.{ts,tsx}'],
        plugins: { jsdoc: pluginJsdoc },
        settings: { jsdoc: { mode: 'typescript' } },
        rules: {
            'jsdoc/require-jsdoc': [
                'error',
                {
                    publicOnly: true,
                    require: {
                        FunctionDeclaration: true,
                        ArrowFunctionExpression: true,
                        FunctionExpression: true,
                        ClassDeclaration: true
                    },
                    contexts: [
                        'TSInterfaceDeclaration',
                        'TSTypeAliasDeclaration',
                        'ExportNamedDeclaration > VariableDeclaration'
                    ]
                }
            ],
            'jsdoc/check-param-names': [
                'error',
                { checkDestructured: false, disableMissingParamChecks: true }
            ],
            'jsdoc/check-tag-names': [
                'error',
                { definedTags: ['docType', 'docDefault', 'docGroup'] }
            ],
            'jsdoc/require-param-description': 'error',
            'jsdoc/require-returns-description': 'error',
            'jsdoc/informative-docs': 'error',
            'jsdoc/require-throws': 'error'
        }
    },

    /**
     * Components and their options files are PascalCase; the folders above them are kebab. Tables
     * that several components share have no component's name, and are kebab: `card-base.options.ts`.
     */
    {
        files: ['src/**/*.tsx', 'src/**/Ui*.options.ts'],
        rules: {
            'unicorn/filename-case': ['error', { case: 'pascalCase', checkDirectories: false }]
        }
    },

    /** Shown on a docs page, where a reader copies it: the import line that must stay, no rule named. */
    {
        files: ['docs/examples/roles.d.ts', 'tests/package/apps/guide/src/brand.d.ts'],
        rules: { 'unicorn/require-module-specifiers': 'off' }
    },

    /** `npm create vue` calls it so, and the getting-started page tells the reader to replace it. */
    {
        files: ['tests/package/apps/getting-started/src/App.vue'],
        rules: { 'unicorn/filename-case': 'off' }
    },

    /** Scripts and tool configs run under Node, and a script's output IS its interface. */
    {
        files: ['scripts/**/*.{ts,mts}', 'tests/install/*.ts', '*.config.ts', '**/*.cjs'],
        languageOptions: { globals: { ...globals.node } },
        rules: { 'no-console': 'off' }
    },
    {
        files: ['**/*.cjs'],
        languageOptions: { sourceType: 'commonjs' }
    },
    {
        // Config files key objects by path glob or rule name: addresses, not identifiers.
        files: ['**/*.d.ts', '*.config.ts'],
        rules: { '@typescript-eslint/naming-convention': 'off' }
    },

    /**
     * One blank line between declarations, and between class members, so the JSDoc above each one
     * visibly belongs to the thing below it. Later entries win, so the overload entries lift the
     * requirement for a signature and its implementation.
     * https://eslint.style/rules/padding-line-between-statements
     */
    {
        files: ['**/*.{ts,mts,tsx,vue,cjs}'],
        plugins: { '@stylistic': pluginStylistic },
        rules: {
            '@stylistic/padding-line-between-statements': [
                'error',
                {
                    blankLine: 'always',
                    prev: { selector: LAYOUT_DECLARATION },
                    next: { selector: LAYOUT_STATEMENT }
                },
                {
                    blankLine: 'always',
                    prev: { selector: LAYOUT_STATEMENT },
                    next: { selector: LAYOUT_DECLARATION }
                },
                {
                    blankLine: 'any',
                    prev: { selector: LAYOUT_OVERLOAD },
                    next: { selector: LAYOUT_STATEMENT }
                },
                {
                    blankLine: 'any',
                    prev: { selector: LAYOUT_STATEMENT },
                    next: { selector: LAYOUT_OVERLOAD }
                }
            ],
            '@stylistic/lines-between-class-members': ['error', 'always']
        }
    },

    /**
     * Tests. Probing IS the assertion there, a noop callback is a legitimate fixture, and
     * `expect(mock.method)` hands methods around unbound by design. `describe`/`it` nesting is the
     * runner's shape, not logic nesting. The double-cast ban stays.
     */
    {
        files: ['tests/**/*.{ts,tsx}'],
        languageOptions: { globals: { ...globals.node } },
        rules: {
            '@typescript-eslint/no-unnecessary-condition': 'off',
            '@typescript-eslint/no-empty-function': 'off',
            '@typescript-eslint/unbound-method': 'off',
            '@typescript-eslint/no-dynamic-delete': 'off',
            'max-nested-callbacks': 'off',
            'local/max-depth-through-closures': ['error', { max: 4 }]
        }
    },
    {
        ...pluginVitest.configs.recommended,
        files: ['tests/**/*.{ts,tsx}'],
        // Playwright's, not Vitest's; type tests are compiled, never run.
        ignores: ['tests/browser/**', 'tests/support/browser/**', 'tests/types/**'],
        rules: {
            ...pluginVitest.configs.recommended.rules,
            // A blank line around each `it` / `describe`, so a spec reads as separate cases.
            'vitest/padding-around-test-blocks': 'error',
            'vitest/padding-around-describe-blocks': 'error',
            'vitest/no-focused-tests': 'error',
            'vitest/no-disabled-tests': 'error'
        }
    },
    {
        // A committed `test.only` silently drops every other browser test.
        files: ['tests/browser/**/*.ts'],
        rules: {
            'no-restricted-properties': [
                'error',
                ...['test', 'describe'].map((object) => ({
                    object,
                    property: 'only',
                    message: `Remove \`${object}.only\` before committing: it drops every other test.`
                }))
            ]
        }
    }
);
