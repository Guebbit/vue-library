/**
 * The source rules of `eslint.config.ts`: a rule that is switched on but never fires looks the same
 * as a clean library. One mistake per rule is planted in a throw-away project with this repo's own
 * config, and each must come back with the message that names the way out.
 *
 * Refused:  the planted mistake, by rule and message.
 * Accepted: the right way to write the same thing, and the files that hold an exception.
 */
// @vitest-environment node
import { execFileSync } from 'node:child_process';
import {
    copyFileSync,
    cpSync,
    mkdirSync,
    mkdtempSync,
    rmSync,
    symlinkSync,
    writeFileSync
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ESLint } from 'eslint';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ROOT } from '../../../../scripts/docs/repo-references.ts';
import { gitEnvironment } from '../../../../scripts/git-base.ts';

/** A planted file: where it lies and what it holds. */
interface Planted {
    /** Path in the project. */
    file: string;
    /** Its source. */
    code: string;
}

/** A mistake, and the finding it must cause. */
interface Mistake extends Planted {
    /** What the mistake is, for the test title. */
    mistake: string;
    /** The rule that must fire. */
    rule: string;
    /** A piece of the message that must be shown. */
    says: string;
}

/** Wraps an expression in a documented component, so nothing but the planted mistake is wrong. */
const component = (name: string, jsx: string, before = ''): string =>
    `import { defineComponent } from 'vue';
import { uiClass } from '../../internal/ui-class';
import { parts } from '../button/index';
${before}
/** A planted component. */
export const ${name} = defineComponent({
    name: '${name}',
    setup() {
        return () => <div class={uiClass(parts.root)}>${jsx}</div>;
    }
});
`;

/** A file of the planted component folder. */
const planted = (name: string): string => `src/components/planted/${name}`;

/** The general ban list. */
const SYNTAX = 'no-restricted-syntax';

/** The layer rule. */
const LAYERS = 'boundaries/dependencies';

/** Files the planted ones import; ESLint itself passes them over. */
const GENERATED: Planted[] = [
    {
        file: 'src/generated/props.ts',
        code: 'export interface UiButtonProps {\n    size?: string;\n}\n'
    },
    { file: 'src/generated/component-map.ts', code: 'export const componentMap = {};\n' }
];

/** Correct files, exceptions included. None may cause a finding. */
const ACCEPTED: Planted[] = [
    {
        // The tags the API data is read from.
        file: 'src/internal/comment-tags.ts',
        code: `/** Props whose tables need more than the type says. */
export interface TaggedProps {
    /**
     * Where it leads.
     *
     * @docType string | RouteLocationRaw
     */
    to?: string;
    /**
     * How large it is.
     *
     * @docDefault md
     * @docGroup look
     */
    size?: string;
}
`
    },
    { file: 'src/index.ts', code: "export { UiButton } from './components/button/index';\n" },
    {
        file: 'src/internal/ui-class.ts',
        code: `/** Joins class names. */
export const uiClass = (...names: (string | false | undefined)[]): string | undefined =>
    names.filter(Boolean).join(' ') || undefined;
`
    },
    {
        file: 'src/internal/animate-classes.ts',
        code: `/** What a component adds to its root to move on hover. */
export const animateClasses = { hover: 'animate-on-hover' } as const;
`
    },
    {
        file: 'src/internal/dates.ts',
        code: `/** A day in words. */
export const dayName = (date: Date): string =>
    new Intl.DateTimeFormat('en', { weekday: 'long' }).format(date) + date.toLocaleDateString('en');
`
    },
    {
        file: 'src/internal/warn.ts',
        code: `declare const process: { env: Record<string, string | undefined> };

/** Warns in development. */
export const warn = (message: string): void => {
    if (process.env.NODE_ENV !== 'production') console.warn(message);
};
`
    },
    {
        // Vue owns the spelling of these names, and their values are functions.
        file: planted('events.ts'),
        code: `/** The events of a component that holds a value. */
export const emits = {
    /** The new value. */
    'update:modelValue': (_value: string) => true
};

/** Its listener. */
export interface Listeners {
    'onUpdate:modelValue'?: (value: string) => void;
}
`
    },
    {
        file: 'src/components/panel/draw-layers.ts',
        code: '/** What lies behind the text. */\nexport const drawLayers = (): undefined => undefined;\n'
    },
    {
        // The panels share how a layer is drawn.
        file: 'src/components/panel-planted/planted-layers.ts',
        code: "export { drawLayers } from '../panel/draw-layers';\n"
    },
    {
        // Its public props are written out by `gen:props`.
        file: 'src/components/planted-props/index.ts',
        code: "export type { UiButtonProps } from '../../generated/props';\n"
    },
    {
        file: 'src/components/disclosure/disclosure-group-context.ts',
        code: "/** The key of a group. */\nexport const disclosureGroupKey = Symbol('group');\n"
    },
    {
        // A disclosure asks whether it stands in a group.
        file: 'src/components/disclosure-planted/planted-context.ts',
        code: "export { disclosureGroupKey } from '../disclosure/disclosure-group-context';\n"
    },
    {
        file: 'src/internal/fixture/UiFixture.tsx',
        code: `import { defineComponent } from 'vue';
import { uiClass } from '../ui-class';

/** A component only the specs know. */
export const UiFixture = defineComponent({
    name: 'UiFixture',
    props: { look: { type: String, default: undefined } },
    setup(props) {
        return () => <div class={uiClass(props.look)} />;
    }
});
`
    },
    {
        file: 'src/composables/use-color-check.ts',
        code: `import { warn } from '../internal/warn';

declare const process: { env: Record<string, string | undefined> };

/** Checks a colour in development. */
export const useColorCheck = (): void => {
    if (process.env.NODE_ENV !== 'production') warn('checked');
};
`
    },
    {
        file: 'src/components/button/UiButton.options.ts',
        code: `import { animateClasses } from '../../internal/animate-classes.ts';

/** What each prop value adds to the root. */
export const options = { animate: { hover: animateClasses.hover } } as const;

/** The class of every element inside. */
export const parts = { root: 'button', 'icon-left': 'button-icon' } as const;
`
    },
    {
        file: 'src/components/button/UiButton.tsx',
        code: `import { defineComponent } from 'vue';
import { useColorCheck } from '../../composables/use-color-check';
import { uiClass } from '../../internal/ui-class';
import { parts } from './UiButton.options';

/** A button, written the right way. */
export const UiButton = defineComponent({
    name: 'UiButton',
    props: {
        kind: { type: String, default: undefined },
        label: { type: String, default: 'Close' }
    },
    setup(props) {
        useColorCheck();
        return () => (
            <button
                type="button"
                class={uiClass(parts.root, props.kind === 'icon' && parts['icon-left'])}
                aria-label={props.label}
            >
                <img src="/a.png" alt="" />
                {props.label} · 1
            </button>
        );
    }
});
`
    },
    {
        file: 'src/components/button/index.ts',
        code: "export { UiButton } from './UiButton';\nexport { parts } from './UiButton.options';\n"
    },
    {
        file: 'src/components/card/card-base.options.ts',
        code: `/** What several cards share: no component's name, so kebab-case. */
export const cardParts = { title: 'card-title' } as const;
`
    },
    {
        file: 'src/components/card/UiCard.options.ts',
        code: `import { parts as buttonParts } from '../button/UiButton.options.ts';
import type { ClassValue } from 'vue';

/** The class of every element inside, one shared with the button. */
export const parts = { root: 'card', icon: buttonParts['icon-left'] } as const satisfies Record<
    string,
    ClassValue
>;
`
    },
    {
        file: planted('UiCasts.tsx'),
        code: `import { defineComponent } from 'vue';

type PublicComponent<TComponent> = Omit<TComponent, never>;

type WrapperComponent<TOptions> = new (props: TOptions) => { $props: TOptions };

interface GenericInstance<TProps> {
    $props: TProps;
}

const Raw = defineComponent({
    name: 'UiCasts',
    setup(_, { slots }) {
        return () => <div>{slots.default?.()}</div>;
    }
});

/** The public types of a plain component. */
export const UiCasts = Raw as unknown as PublicComponent<typeof Raw>;

/** The public types of a wrapper. */
export const UiCastsWrapper = Raw as unknown as WrapperComponent<{ as?: string }>;

/** The public types of a generic component. */
export const UiCastsGeneric = Raw as unknown as new <T>(props: T) => GenericInstance<T>;
`
    },
    {
        file: 'src/internal/planted-names.ts',
        code: `/** The variables on offer. */
export interface VarTable {
    names: string[];
}

/** Splits what the app gave. */
export const splitAttrs = (attrs: string[], vars: VarTable): string[] =>
    attrs.filter((name) => !vars.names.includes(name));
`
    }
];

/** One mistake per rule. */
const MISTAKES: Mistake[] = [
    {
        mistake: 'a stylesheet import',
        file: planted('UiCss.tsx'),
        code: component('UiCss', '', "import './button.css';\n"),
        rule: SYNTAX,
        says: 'Components import no CSS'
    },
    {
        mistake: 'a css-ui import by its short path',
        file: planted('UiShortCss.tsx'),
        code: component('UiShortCss', '', "import '@guebbit/css-ui/button';\n"),
        rule: SYNTAX,
        says: 'Components import no CSS'
    },
    {
        mistake: 'text in `class`',
        file: planted('UiClassText.tsx'),
        code: component('UiClassText', '<i class="button" />'),
        rule: SYNTAX,
        says: 'No class name is written here'
    },
    {
        mistake: 'text inside an expression in `class`',
        file: planted('UiClassExpression.tsx'),
        code: component('UiClassExpression', "<i class={[parts.root, 'button']} />"),
        rule: SYNTAX,
        says: 'No class name is written here'
    },
    {
        mistake: 'a template literal in `class`',
        file: planted('UiClassTemplate.tsx'),
        code: component('UiClassTemplate', '<i class={`${parts.root}-x`} />'),
        rule: SYNTAX,
        says: 'No class name is written here'
    },
    {
        mistake: 'text given to `uiClass`',
        file: planted('UiClassCall.tsx'),
        code: component('UiClassCall', "<i {...{ class: uiClass('button') }} />"),
        rule: SYNTAX,
        says: 'No class name is written here'
    },
    {
        mistake: 'a template literal given to `uiClass` inside a condition',
        file: planted('UiClassCondition.tsx'),
        code: component(
            'UiClassCondition',
            '<i {...{ class: uiClass(parts.root && `${parts.root}-x`) }} />'
        ),
        rule: SYNTAX,
        says: 'No class name is written here'
    },
    {
        mistake: '`defineComponent` with a function first',
        file: planted('UiFunctionForm.tsx'),
        code: `import { defineComponent } from 'vue';

/** A planted component. */
export const UiFunctionForm = defineComponent(() => () => <div />);
`,
        rule: SYNTAX,
        says: 'Use the object form'
    },
    {
        mistake: 'an `enum`',
        file: 'src/internal/planted-enum.ts',
        code: '/** Sizes. */\nexport enum Size {\n    Sm\n}\n',
        rule: SYNTAX,
        says: 'No `enum`'
    },
    {
        mistake: 'a `throw`',
        file: 'src/internal/planted-throw.ts',
        code: `/**
 * Fails.
 *
 * @throws {Error} always
 */
export const fail = (): never => {
    throw new Error('no');
};
`,
        rule: SYNTAX,
        says: 'Components never throw'
    },
    {
        mistake: 'a static vue-router import',
        file: 'src/internal/planted-router.ts',
        code: "import { useRouter } from 'vue-router';\n\n/** The router. */\nexport const router = useRouter;\n",
        rule: SYNTAX,
        says: 'vue-router is an optional peer'
    },
    {
        mistake: 'a dynamic vue-router import',
        file: 'src/internal/planted-router-dynamic.ts',
        code: "/** The router. */\nexport const router = () => import('vue-router');\n",
        rule: SYNTAX,
        says: 'vue-router is an optional peer'
    },
    {
        mistake: 'a vue-router type import',
        file: 'src/internal/planted-router-type.ts',
        code: "import type { RouteLocationRaw } from 'vue-router';\n\n/** A target. */\nexport type Target = RouteLocationRaw;\n",
        rule: SYNTAX,
        says: 'vue-router is an optional peer'
    },
    {
        mistake: 'a vue-router type named in place',
        file: 'src/internal/planted-router-inline.ts',
        code: "/** A target. */\nexport type Target = import('vue-router').RouteLocationRaw;\n",
        rule: SYNTAX,
        says: 'vue-router is an optional peer'
    },
    {
        mistake: '`innerHTML`',
        file: planted('UiInnerHtml.tsx'),
        code: component('UiInnerHtml', '<i innerHTML={parts.root} />'),
        rule: SYNTAX,
        says: '`innerHTML` runs'
    },
    {
        mistake: '`autofocus`',
        file: planted('UiAutofocus.tsx'),
        code: component('UiAutofocus', '<button autofocus />'),
        rule: SYNTAX,
        says: '`autofocus` moves the focus'
    },
    {
        mistake: 'words as JSX text',
        file: planted('UiWords.tsx'),
        code: component('UiWords', 'Close'),
        rule: SYNTAX,
        says: 'A built-in word is a prop'
    },
    ...['aria-label', 'title', 'alt', 'placeholder'].map((attribute, index) => ({
        mistake: `a literal \`${attribute}\``,
        file: planted(`UiWord${String(index)}.tsx`),
        code: component(`UiWord${String(index)}`, `<i ${attribute}="Close" />`),
        rule: SYNTAX,
        says: 'A built-in word is a prop'
    })),
    {
        mistake: '`Intl` outside `dates.ts`',
        file: 'src/internal/planted-intl.ts',
        code: "/** A format. */\nexport const format = new Intl.NumberFormat('en');\n",
        rule: 'no-restricted-globals',
        says: 'src/internal/dates.ts'
    },
    {
        mistake: '`toLocaleString` outside `dates.ts`',
        file: 'src/internal/planted-locale.ts',
        code: '/** A number in words. */\nexport const text = (n: number): string => n.toLocaleString();\n',
        rule: 'no-restricted-properties',
        says: 'src/internal/dates.ts'
    },
    {
        mistake: '`console` outside `warn.ts`',
        file: 'src/internal/planted-console.ts',
        code: "/** Says something. */\nexport const say = (): void => console.warn('x');\n",
        rule: 'no-restricted-globals',
        says: 'src/internal/warn.ts'
    },
    {
        mistake: '`process` outside its three files',
        file: 'src/composables/use-planted.ts',
        code: `declare const process: { env: Record<string, string | undefined> };

/** The mode. */
export const usePlanted = (): string | undefined => globalThis.process.env.NODE_ENV;
`,
        rule: 'no-restricted-globals',
        says: 'A browser has no `process`'
    },
    {
        mistake: 'an import against the layer order',
        file: 'src/internal/planted-layer.ts',
        code: "export { useColorCheck } from '../composables/use-color-check';\n",
        rule: LAYERS,
        says: 'Imports go one way'
    },
    {
        mistake: 'an import against the layer order, as a type',
        file: 'src/composables/use-planted-type.ts',
        code: "import type { UiButton } from '../components/button/index';\n\n/** The button. */\nexport type Planted = typeof UiButton;\n",
        rule: LAYERS,
        says: 'Imports go one way'
    },
    {
        mistake: "another component's own file",
        file: 'src/components/planted/planted-door.ts',
        code: "export { UiButton } from '../button/UiButton';\n",
        rule: LAYERS,
        says: 'through its own entry'
    },
    {
        mistake: "the panels' layers, from a component that is no panel",
        file: 'src/components/planted/planted-layers.ts',
        code: "export { drawLayers } from '../panel/draw-layers';\n",
        rule: LAYERS,
        says: 'through its own entry'
    },
    {
        mistake: "the disclosures' group key, from a component that is no disclosure",
        file: 'src/components/planted/planted-context.ts',
        code: "export { disclosureGroupKey } from '../disclosure/disclosure-group-context';\n",
        rule: LAYERS,
        says: 'through its own entry'
    },
    {
        mistake: "another component's options, from a file that is no options file",
        file: 'src/components/planted/planted-options-door.ts',
        code: "export { parts } from '../button/UiButton.options';\n",
        rule: LAYERS,
        says: 'through its own entry'
    },
    {
        mistake: 'a generated file that is not the props',
        file: 'src/components/planted/planted-map.ts',
        code: "export type { componentMap } from '../../generated/component-map';\n",
        rule: LAYERS,
        says: 'Imports go one way'
    },
    {
        mistake: 'the written-out props, not as a type',
        file: 'src/components/planted/planted-props.ts',
        code: "export * from '../../generated/props';\n",
        rule: LAYERS,
        says: 'Imports go one way'
    },
    {
        mistake: 'an import of the fixture',
        file: 'src/planted.ts',
        code: "export { UiFixture } from './internal/fixture/UiFixture';\n",
        rule: LAYERS,
        says: 'The fixture is private'
    },
    {
        mistake: 'an import of the fixture, as a type, from the lowest layer',
        file: 'src/internal/planted-fixture.ts',
        code: "import type { UiFixture } from './fixture/UiFixture';\n\n/** The fixture. */\nexport type Fixture = typeof UiFixture;\n",
        rule: LAYERS,
        says: 'The fixture is private'
    },
    {
        mistake: 'a file in no layer',
        file: 'src/helpers/planted.ts',
        code: '/** One. */\nexport const one = 1;\n',
        rule: 'boundaries/no-unknown-files',
        says: ''
    },
    {
        mistake: 'a `.ts` ending in an ordinary file',
        file: 'src/internal/planted-ending.ts',
        code: "export { animateClasses } from './animate-classes.ts';\n",
        rule: SYNTAX,
        says: 'Leave the `.ts` ending out'
    },
    {
        mistake: 'a value import in an options file',
        file: planted('UiValue.options.ts'),
        code: "import { uiClass } from '../../internal/ui-class.ts';\n\n/** The parts. */\nexport const parts = { root: uiClass() } as const;\n",
        rule: SYNTAX,
        says: 'An options file takes `import type`'
    },
    {
        mistake: 'an options import without its ending',
        file: planted('UiEnding.options.ts'),
        code: "import { parts as button } from '../button/UiButton.options';\n\n/** The parts. */\nexport const parts = { root: button.root } as const;\n",
        rule: SYNTAX,
        says: 'An options file takes `import type`'
    },
    {
        mistake: 'a re-export in an options file',
        file: planted('UiReexport.options.ts'),
        code: "export { parts } from '../button/UiButton.options.ts';\n",
        rule: SYNTAX,
        says: 'An options file re-exports nothing'
    },
    {
        mistake: 'a general ban inside an options file',
        file: planted('UiThrow.options.ts'),
        code: "/** The parts. */\nexport const parts = { root: 'x' as unknown as number } as const;\n",
        rule: SYNTAX,
        says: '`as unknown as T` erases'
    },
    {
        mistake: 'a Vue script rule: a prop without a type',
        file: planted('UiPropType.tsx'),
        code: `import { defineComponent } from 'vue';

/** A planted component. */
export const UiPropType = defineComponent({
    name: 'UiPropType',
    props: { kind: {} },
    setup: () => () => <div />
});
`,
        rule: 'vue/require-prop-types',
        says: 'type'
    },
    {
        mistake: 'a Vue script rule: a prop read once in `setup`',
        file: planted('UiSnapshot.tsx'),
        code: `import { defineComponent } from 'vue';

/** A planted component. */
export const UiSnapshot = defineComponent({
    name: 'UiSnapshot',
    props: { kind: { type: String, default: undefined } },
    setup(props) {
        const copy = props.kind;
        return () => <div>{copy}</div>;
    }
});
`,
        rule: 'vue/no-setup-props-reactivity-loss',
        says: 'reactivity'
    },
    {
        mistake: 'an accessibility rule: a click on a plain element',
        file: planted('UiClick.tsx'),
        code: component('UiClick', '<i onClick={() => undefined} />'),
        rule: 'jsx-a11y-x/click-events-have-key-events',
        says: 'keyboard'
    },
    {
        mistake: 'a double cast',
        file: 'src/internal/planted-cast.ts',
        code: "/** A cast. */\nexport const cast = 'x' as unknown as number;\n",
        rule: SYNTAX,
        says: '`as unknown as T` erases'
    },
    ...['UiButton', 'new () => { $props: object }'].map((type, index) => ({
        mistake: `a double cast of a component to \`${type}\``,
        file: planted(`UiCast${String(index)}.tsx`),
        code: `import { defineComponent } from 'vue';
import type { UiButton as Button } from '../button/index';

type UiButton = typeof Button;

const Raw = defineComponent({ name: 'UiCast', setup: () => () => <div /> });

/** The button's types on another component. */
export const UiCast = Raw as unknown as ${type};

/** The type it borrows. */
export type Borrowed = UiButton;
`,
        rule: SYNTAX,
        says: '`as unknown as T` erases'
    })),
    {
        mistake: 'an abbreviation that is no word of the components',
        file: 'src/internal/planted-name.ts',
        code: '/** What was asked. */\nexport const opts = 1;\n',
        rule: 'unicorn/name-replacements',
        says: 'options'
    },
    {
        mistake: 'a try/catch',
        file: 'src/internal/planted-try.ts',
        code: `/** Tries. */
export const attempt = (run: () => void): void => {
    try {
        run();
    } catch {
        // nothing
    }
};
`,
        rule: SYNTAX,
        says: 'try/catch in production code'
    },
    {
        mistake: 'a layout read in `computed`',
        file: 'src/internal/planted-layout.ts',
        code: "import { computed } from 'vue';\n\n/** The width. */\nexport const width = computed(() => document.body.offsetWidth);\n",
        rule: SYNTAX,
        says: 'forces a reflow'
    },
    {
        mistake: 'nesting past three levels',
        file: 'src/internal/planted-depth.ts',
        code: `/** Counts. */
export const count = (rows: number[][][]): number => {
    let total = 0;
    for (const row of rows) for (const cell of row) for (const n of cell) if (n > 1) total += n;
    return total;
};
`,
        rule: 'local/max-depth-through-closures',
        says: 'levels deep'
    },
    {
        mistake: 'a comment tag that no table reads',
        file: 'src/internal/comment-tags-unknown.ts',
        code: `/** Props with a misspelt tag. */
export interface MisspeltProps {
    /**
     * How large it is.
     *
     * @docDefaults md
     */
    size?: string;
}
`,
        rule: 'jsdoc/check-tag-names',
        says: 'docDefaults'
    },
    {
        mistake: 'an exported component without JSDoc',
        file: planted('UiUndocumented.tsx'),
        code: `import { defineComponent } from 'vue';

export const UiUndocumented = defineComponent({
    name: 'UiUndocumented',
    setup: () => () => <div />
});
`,
        rule: 'jsdoc/require-jsdoc',
        says: 'JSDoc'
    },
    {
        mistake: 'a component file in kebab-case',
        file: planted('ui-kebab.tsx'),
        code: component('UiKebab', ''),
        rule: 'unicorn/filename-case',
        says: 'pascal case'
    },
    {
        mistake: 'an options file in camel case',
        file: planted('cardBase.options.ts'),
        code: `/** The parts. */
export const parts = { root: 'card' } as const;
`,
        rule: 'unicorn/filename-case',
        says: 'kebab case'
    },
    {
        mistake: 'a function under an unquoted key in mixed case',
        file: planted('mixed-events.ts'),
        code: `/** The events of a component, one spelled wrong. */
export const emits = {
    /** The new value. */
    Value_changed: (_value: string) => true
};
`,
        rule: '@typescript-eslint/naming-convention',
        says: 'Value_changed'
    },
    {
        mistake: '`autofocus` on a native element in the docs',
        file: 'docs/examples/button/planted-focus.vue',
        code: '<template>\n    <input aria-label="Name" autofocus />\n</template>\n',
        rule: 'vuejs-accessibility/no-autofocus',
        says: 'autofocus'
    },
    {
        mistake: 'a label in an example with neither a control in it nor `for`',
        file: 'docs/examples/field/planted-label.vue',
        code: '<template>\n    <label>Name</label>\n</template>\n',
        rule: 'vuejs-accessibility/label-has-for',
        says: 'associated control'
    },
    {
        mistake: 'a label in the panel of the playground without `for`',
        file: 'docs/.vitepress/theme/playground/planted-control.vue',
        code: '<template>\n    <label>Name</label>\n</template>\n',
        rule: 'vuejs-accessibility/label-has-for',
        says: 'associated control'
    },
    {
        mistake: 'a control without a name in an example that is not on the list',
        file: 'docs/examples/field/planted-control.vue',
        code: '<template>\n    <input type="text" />\n</template>\n',
        rule: 'vuejs-accessibility/form-control-has-label',
        says: 'associated label'
    }
];

/**
 * Files the docs may hold: `autofocus` on one of our components, a control inside its label, and a
 * control that takes its id from a field, all three as css-ui's own examples draw them.
 */
const ACCEPTED_DOCS: Planted[] = [
    {
        file: 'docs/examples/button/button-default.vue',
        code: `<script setup lang="ts">
import { UiButton } from '../../../src/index';
</script>

<template>
    <UiButton autofocus />
</template>
`
    },
    {
        file: 'docs/examples/field/field-groups-default.vue',
        code: '<template>\n    <label><input type="checkbox" name="news" /> Offers</label>\n</template>\n'
    },
    {
        file: 'docs/.vitepress/theme/playground/prop-control.vue',
        code: '<template>\n    <div>\n        <label for="size">Size</label>\n        <input id="size" type="text" />\n    </div>\n</template>\n'
    },
    {
        file: 'docs/examples/field/field-basics-default.vue',
        code: `<script setup lang="ts">
const control = { id: 'name' };
</script>

<template>
    <input v-bind="control" type="text" />
</template>
`
    }
];

/** The throw-away project. */
let project: string;

/** Every finding, by file. */
let findings: Map<string, ESLint.LintResult['messages']>;

beforeAll(async () => {
    project = mkdtempSync(path.join(os.tmpdir(), 'source-rules-'));
    for (const file of [
        'eslint.config.ts',
        'package.json',
        'tsconfig.src.json',
        'scripts/git-base.ts',
        'scripts/docs/repo-references.ts'
    ]) {
        mkdirSync(path.dirname(path.join(project, file)), { recursive: true });
        copyFileSync(path.join(ROOT, file), path.join(project, file));
    }
    cpSync(path.join(ROOT, 'scripts/eslint'), path.join(project, 'scripts/eslint'), {
        recursive: true
    });
    symlinkSync(path.join(ROOT, 'node_modules'), path.join(project, 'node_modules'));
    // The source project, plus the planted docs files: enough for every file to have types.
    writeFileSync(
        path.join(project, 'tsconfig.json'),
        JSON.stringify({ extends: './tsconfig.src.json', include: ['src/**/*', 'docs/**/*.vue'] })
    );
    for (const { file, code } of [...GENERATED, ...ACCEPTED, ...ACCEPTED_DOCS, ...MISTAKES]) {
        mkdirSync(path.dirname(path.join(project, file)), { recursive: true });
        writeFileSync(path.join(project, file), code);
    }
    // `local/comment-links` reads the file list from git.
    execFileSync('git', ['init', '--quiet'], { cwd: project, env: gitEnvironment() });

    const results = await new ESLint({ cwd: project }).lintFiles(['src', 'docs']);
    findings = new Map(
        results.map(({ filePath, messages }) => [path.relative(project, filePath), messages])
    );
}, 120_000);

afterAll(() => {
    rmSync(project, { recursive: true, force: true });
});

describe('the source rules', () => {
    it.each(MISTAKES)('refuse $mistake', ({ file, rule, says }) => {
        const messages = findings.get(file)?.filter(({ ruleId }) => ruleId === rule) ?? [];

        expect(messages.map(({ message }) => message)).toContainEqual(
            expect.stringContaining(says)
        );
    });

    it.each([...ACCEPTED, ...ACCEPTED_DOCS])('accept $file', ({ file }) => {
        expect(findings.get(file)).toEqual([]);
    });
});

describe('the ignore list', () => {
    /** The real repo's config. */
    const eslint = new ESLint({ cwd: ROOT });

    it.each([
        'src/index.ts',
        'src/components/button/UiButton.tsx',
        'docs/examples/button/button-default.vue',
        'docs/.vitepress/config.ts',
        'scripts/git-base.ts',
        'tests/unit/scripts/git-base.spec.ts',
        'tests/package/exports.spec.ts',
        'eslint.config.ts'
    ])('leaves %s to the linter', async (file) => {
        await expect(eslint.isPathIgnored(path.join(ROOT, file))).resolves.toBe(false);
    });

    it.each([
        'dist/index.js',
        'vendor/x.ts',
        'tests/reference/css-ui/x.ts',
        'src/generated/components.ts',
        'docs/generated/x.ts',
        'tests/package/node_modules/@guebbit/vue-ui/dist/index.js'
    ])('keeps %s out', async (file) => {
        await expect(eslint.isPathIgnored(path.join(ROOT, file))).resolves.toBe(true);
    });
});
