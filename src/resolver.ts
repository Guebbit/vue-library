/**
 * @module
 * `@guebbit/vue-ui/resolver`: loads the components an app's templates name, with css-ui's css for
 * each. For `unplugin-vue-components`, https://github.com/unplugin/unplugin-vue-components.
 *
 * It loads in plain Node, inside a Vite config: neither Vue nor a component is imported here.
 */
import { componentMap } from './generated/component-map';
import { type CssUiFolder, cssUiLevels } from './generated/css-ui-levels';

/** What the resolver is asked to add. */
export interface VueUiResolverOptions {
    /** Whether css-ui's css comes with each component. `true` when unset. */
    css?: boolean;
}

/** Where one component is imported from. */
export interface VueUiResolved {
    /** The export's name. */
    name: string;
    /** The entry that has it. */
    from: string;
    /** The css files it needs, imported beside it. */
    sideEffects?: string[];
}

/**
 * The resolver object the tool takes. A type of our own: naming the tool's would break the types
 * of every app that does not have it installed.
 */
export interface VueUiComponentResolver {
    /** The tool also resolves directives; this one does not. */
    type: 'component';
    /** Answers our component names, `undefined` for any other. */
    resolve: (name: string) => VueUiResolved | undefined;
}

/** The map by any name: with no component yet, its own key type would be `never`. */
const components: Readonly<
    Record<string, { folder: CssUiFolder; styles: readonly CssUiFolder[] }>
> = componentMap;

/** The long path: TypeScript 6 refuses the short one while css-ui ships no type for it. */
const cssFile = (folder: CssUiFolder): string =>
    `@guebbit/css-ui/dist/${cssUiLevels[folder]}/${folder}.css`;

/**
 * Makes the resolver. It never adds css-ui's `roles` or `reset`, nor a theme: the app imports
 * those. Neither does it add css for a component the app imports by hand.
 *
 * @example Components({ resolvers: [VueUiResolver()] })
 */
export const VueUiResolver = ({
    css = true
}: VueUiResolverOptions = {}): VueUiComponentResolver => ({
    type: 'component',
    resolve: (name) => {
        if (!Object.hasOwn(components, name)) return undefined;
        const { folder, styles } = components[name];
        return {
            name,
            from: `@guebbit/vue-ui/${folder}`,
            ...(css && { sideEffects: styles.map((style) => cssFile(style)) })
        };
    }
});
