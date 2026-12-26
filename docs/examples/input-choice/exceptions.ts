import type { ExampleException } from '../types';

/** What all of them share. */
const SHARED = {
    example: 'input-choice-states-default',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

/** What the controls without a `value` share. */
const NO_VALUE = {
    check: 'adds',
    tag: 'input',
    attributes: ['value'],
    reason: 'without a `value` a form sends `on` for each of them, and nobody knows which was chosen',
    endsWhen: 'each radio has a `value`',
    ...SHARED
} as const;

export default [
    { region: 'sizes-of-all', ...NO_VALUE },
    { region: 'disabled', ...NO_VALUE },
    { region: 'error', ...NO_VALUE },
    {
        region: 'readonly',
        check: 'adds',
        tag: 'input',
        attributes: ['aria-readonly'],
        reason: 'a read-only box is announced, or a screen reader says that it can be changed',
        endsWhen: 'the boxes have `aria-readonly="true"`',
        ...SHARED
    },
    {
        region: 'in-a-field',
        check: 'markup',
        from: `aria-describedby="c-meal-error">
    <legend class="field-label">Meal</legend>
    <div class="field-group">
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="veg" aria-invalid="true" /> Vegetarian</label>
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="fish" aria-invalid="true" /> Fish</label>
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="none" aria-invalid="true" /> No meal</label>
    </div>
    <p class="field-help">`,
        to: `aria-describedby="c-meal-help c-meal-error">
    <legend class="field-label">Meal</legend>
    <div class="field-group">
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="veg" required aria-invalid="true" /> Vegetarian</label>
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="fish" required aria-invalid="true" /> Fish</label>
        <label class="input-choice animate-on-hover"><input type="radio" name="c-meal" value="none" required aria-invalid="true" /> No meal</label>
    </div>
    <p class="field-help" id="c-meal-help">`,
        count: 1,
        reason: 'the star promises that an answer is needed, so the radios ask for one; and the hint has an id, or no screen reader reads it',
        endsWhen: 'the radios are `required`, and `aria-describedby` names the hint',
        ...SHARED
    }
] satisfies ExampleException[];
