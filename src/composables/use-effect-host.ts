/**
 * @module
 * The host of an effect wrapper: line, popup, rollup and border draw on a tag or on another
 * component, without an element of their own.
 *
 * A word both sides know (`disabled`, `color`, …) goes to a host that declares it, which then has
 * its full behaviour. Elsewhere it becomes the wrapper's class or attribute. A host may know the prop
 * `animate` and not the word: its `validator` tells, and without one the wrapper writes its class.
 */
import { type Component, computed, type ComputedRef, shallowRef } from 'vue';
import type { Color } from '../internal/color';
import type { HostRuntime } from '../internal/component-types';
import { takesDisabled, type To } from '../internal/links';
import type { Animate } from '../internal/option-table';
import { warn } from '../internal/warn';
import { neverShows } from '../internal/warning-texts';
import { useColorCheck } from './use-color-check';
import { useMisuseCheck } from './use-misuse-check';
import { useNameCheck } from './use-name-check';
import { useNestedControlCheck } from './use-nested-control-check';
import { useRoot } from './use-root';

/** The words of `animate` the wrappers take. */
type EffectAnimate = Exclude<Animate, 'once'>;

/** The props every wrapper has. */
export interface EffectHostProps {
    as: HostRuntime;
    href?: string;
    to?: To;
    current?: boolean;
    color?: Color;
    active: boolean;
    disabled: boolean;
}

/** What differs between the wrappers. */
export interface EffectHostSettings {
    /** The wrapper's Vue name, for warnings. */
    name: string;
    /** The tag when there is no link and no `as`. */
    tag: string;
    /** The `animate` in use: Rollup drops it beside `openOn`. */
    animate: () => EffectAnimate | undefined;
    /** Whether another option waits for `active` too, as Rollup's `openOn`. */
    answersToActive?: () => boolean;
    /** Whether the effect never shows without `animate`: then it warns. Unset: yes. */
    needsAnimate?: () => boolean;
}

/** What a wrapper renders. */
export interface EffectHost {
    /** What `h` draws: a tag or the component. */
    tag: Component;
    /** Spread on the root: what the host is told, or what a tag gets. */
    attrs: Record<string, unknown>;
    /** What the wrapper writes as classes: the words the host does not draw. */
    words: { color?: Color; animate?: EffectAnimate; active: boolean; disabled: boolean };
}

/**
 * Whether a component declares a prop, in the list or the object form. A tag declares none. One
 * that is loaded later says nothing yet, so it counts as knowing every word: it may be our button,
 * which must be really disabled from the start.
 */
const declares = (host: HostRuntime, word: string): boolean => {
    if (typeof host === 'string') return false;
    if ('__asyncLoader' in host) return true;
    const { props } = host as { props?: readonly string[] | Record<string, unknown> };
    if (!props) return false;
    return Array.isArray(props) ? props.includes(word) : Object.hasOwn(props, word);
};

/**
 * Whether a component says of this `animate` that it writes the class on its root. `undefined`: it
 * has no `validator`, so nobody knows.
 */
const drawsAnimate = (host: HostRuntime, word: string | undefined): boolean | undefined => {
    if (typeof host === 'string') return false;
    const { props } = host as { props?: { animate?: { validator?: (value: unknown) => boolean } } };
    return props?.animate?.validator?.(word);
};

/**
 * Decides what the host of an effect gets, for a tag and for a component alike. `as` may change
 * while mounted.
 *
 * @example
 * const host = useEffectHost(props, { name: 'UiHighlightLine', tag: 'span', animate: () => props.animate });
 */
export const useEffectHost = (
    props: Readonly<EffectHostProps>,
    settings: EffectHostSettings
): ComputedRef<EffectHost> => {
    const element = shallowRef<HTMLElement | null>(null);

    /** The host; the wrapper's own tag where data that is not there yet gave `null`. */
    const hostOf = (): HostRuntime => (props.as as HostRuntime | null) ?? settings.tag;

    /** A prop, unless the host takes it itself. */
    const unlessDeclared = <TWord extends 'current' | 'disabled'>(
        word: TWord
    ): Readonly<EffectHostProps>[TWord] | undefined =>
        declares(hostOf(), word) ? undefined : props[word];

    /** A prop that makes a tag a link. On a component's element it would be a dead address. */
    const onTagOnly = <TWord extends 'href' | 'to' | 'color'>(
        word: TWord
    ): Readonly<EffectHostProps>[TWord] | undefined =>
        typeof hostOf() === 'string' ? props[word] : undefined;

    // Getters, so that one path serves a tag and a component.
    const root = useRoot(
        {
            get as() {
                const host = hostOf();
                return typeof host === 'string' ? host : undefined;
            },
            get href() {
                return onTagOnly('href');
            },
            get to() {
                return onTagOnly('to');
            },
            get current() {
                return unlessDeclared('current');
            },
            get disabled() {
                return unlessDeclared('disabled');
            }
        },
        settings
    );

    // A component as host has these three checks of its own; `element` is empty then.
    useColorCheck(settings.name, element, () => onTagOnly('color'));

    useNameCheck(settings.name, element, root);

    useNestedControlCheck(settings.name, element, root);

    useMisuseCheck(() => {
        if (settings.needsAnimate?.() !== false && !settings.animate())
            warn(settings.name, neverShows('the effect'));
        const host = hostOf();
        if (typeof host === 'string') return;
        for (const word of ['href', 'to'] as const)
            if ((props[word] ?? undefined) !== undefined && !declares(host, word))
                warn(
                    settings.name,
                    `the component in \`as\` has no \`${word}\`, so no link is made. Put the link around it, or use \`as="a"\`.`
                );
    });

    return computed(() => {
        const { color, current, disabled, href, to } = props;
        const host = hostOf();
        const isTag = typeof host === 'string';
        const animate = settings.animate();
        const isDrawn = drawsAnimate(host, animate);
        const waitsForActive = settings.answersToActive?.() === true || animate === 'active';
        const active = props.active || (current === true && waitsForActive);

        // `false` is what a host has anyway, but not for `current`, where unset is another answer.
        const passed = Object.entries({
            color,
            animate: isDrawn === false ? undefined : animate,
            active: active || undefined,
            disabled: disabled || undefined,
            current,
            href,
            to
        }).filter(([word, value]) => (value ?? undefined) !== undefined && declares(host, word));

        const target: HostRuntime = isTag ? root.value.tag : host;
        return {
            tag: target as Component,
            attrs: {
                ...root.value.attrs,
                ...Object.fromEntries(passed),
                ...(isTag && { ref: element })
            },
            words: {
                color: declares(host, 'color') ? undefined : color,
                animate: isDrawn ? undefined : animate,
                active: active && !declares(host, 'active'),
                // A link and a form tag say it by an attribute, which css-ui reads.
                disabled:
                    disabled &&
                    !declares(host, 'disabled') &&
                    !(isTag && (root.value.isLink || takesDisabled(root.value.tag)))
            }
        };
    });
};
