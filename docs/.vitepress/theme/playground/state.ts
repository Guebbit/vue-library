/**
 * @module
 * What a playground holds, and what one move of a control makes of it. The page and the check of
 * all printed code (`tests/contract/printed-code.spec.ts`) share it.
 */
import type { ApiProp } from '../../../../scripts/docs/api/types.ts';
import { hasSide } from './controls.ts';
import { modelsOf } from './print.ts';
import { type ControlSettings, isNeeded, type Playground, restingWord } from './rule.ts';

/** The props the component has now. Always replaced, never changed inside. */
export type Values = Readonly<Record<string, unknown>>;

/** What the `controls` file starts it with. */
export const firstValues = ({ initial }: ControlSettings): Values => ({ ...initial });

/** What the present values bring along, by the `brings` of the `controls` file. */
const broughtBy = (values: Values, playground: Playground, prop?: string): Values =>
    Object.fromEntries(
        Object.entries(playground.settings.brings ?? {})
            .filter(
                ([side]) =>
                    (prop === undefined || side.startsWith(`${prop}=`)) &&
                    hasSide(side, values, playground)
            )
            .flatMap(([, others]) => Object.entries(others))
    );

/** Sets some props; an `undefined` takes one away. */
const merge = (values: Values, others: Values): Values =>
    Object.fromEntries(
        Object.entries({ ...values, ...others }).filter(([, value]) => value !== undefined)
    );

/**
 * Sets a prop, or takes it away with `undefined`. One the component needs gets its first value back.
 *
 * @param values - the present ones
 * @param name - of the prop
 * @param value - its new value
 * @param playground - whose
 */
export const withValue = (
    values: Values,
    name: string,
    value: unknown,
    playground: Playground
): Values => {
    const { component, settings } = playground;
    const prop = component.props.find((candidate) => candidate.name === name);
    if (value !== undefined || !prop || !isNeeded(prop, settings))
        return merge(values, { [name]: value });
    const first = { ...settings.initial, ...broughtBy(values, playground) };
    return merge(values, { [name]: first[name] });
};

/** With `multiple` a choice holds a list, without it one value: the held value moves along. */
const fitModel = (values: Values, isMultiple: boolean, playground: Playground): Values => {
    const { modelValue: held } = values;
    if (isMultiple === Array.isArray(held)) return values;
    const fitting = Array.isArray(held)
        ? (held as unknown[])[0]
        : [held].filter((value) => value !== undefined && value !== null);
    return withValue(values, 'modelValue', fitting, playground);
};

/** The other way round: a list or one value, chosen for the model, sets `multiple`. */
const fitMultiple = (values: Values, value: unknown, { component }: Playground): Values => {
    const multiple = component.props.find(({ name }) => name === 'multiple');
    if (!multiple || value === undefined) return values;
    const isList = Array.isArray(value);
    return merge(values, { multiple: String(isList) === multiple.default ? undefined : isList });
};

/** Whether a value is what the component does without the prop. */
const isInForce = (prop: ApiProp, value: unknown, settings: ControlSettings): boolean => {
    if (prop.kind === 'boolean') return String(value) === prop.default;
    const resting = restingWord(prop, settings);
    return resting !== undefined && resting[1] === value;
};

/**
 * Whether a value says nothing: a switch at its default, or the word that is in force anyway. A model
 * and a prop the component needs always say something.
 *
 * @param prop - whose value
 * @param value - what it is set to
 * @param playground - whose
 */
export const saysNothing = (
    prop: ApiProp,
    value: unknown,
    { component, settings }: Playground
): boolean =>
    isInForce(prop, value, settings) &&
    modelsOf(component).every(({ name }) => name !== prop.name) &&
    !isNeeded(prop, settings);

/**
 * One move of a control, and what it brings along. A value that {@link saysNothing} is left out.
 *
 * @param values - the present ones
 * @param prop - whose control
 * @param value - its new value; `undefined` unsets it
 * @param playground - whose
 */
export const withChange = (
    values: Values,
    prop: ApiProp,
    value: unknown,
    playground: Playground
): Values => {
    const models = new Set(modelsOf(playground.component).map(({ name }) => name));
    const said = saysNothing(prop, value, playground) ? undefined : value;
    const next = withValue(values, prop.name, said, playground);
    if (models.has('modelValue')) {
        if (prop.name === 'multiple')
            return fitModel(
                next,
                value === undefined ? prop.default === 'true' : value === true,
                playground
            );
        if (prop.name === 'modelValue') return fitMultiple(next, value, playground);
    }
    return merge(next, broughtBy(next, playground, prop.name));
};
