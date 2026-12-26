import type { ExampleException } from '../types';

/** What the two regions with an error share. */
const HEARD_ERROR = {
    region: 'error',
    check: 'markup',
    count: 1,
    reason: 'not every screen reader reads `aria-errormessage`: the error is in the description too, while it shows',
    endsWhen: 'css-ui names the shown error in `aria-describedby`',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

/** What the lines that css-ui draws without an id share. */
const HEARD_HINT = {
    reason: 'css-ui draws the hint without an id, so no screen reader reads it',
    endsWhen: 'the hint has an id and `aria-describedby` names it',
    accepted: { by: 'architect', on: '2026-12-25' }
} as const;

export default [
    {
        example: 'field-basics-default',
        from: 'aria-describedby="f-card-help"',
        to: 'aria-describedby="f-card-help f-card-error"',
        ...HEARD_ERROR
    },
    {
        example: 'field-basics-primary',
        from: 'aria-describedby="fb-card-help"',
        to: 'aria-describedby="fb-card-help fb-card-error"',
        ...HEARD_ERROR
    },
    {
        example: 'field-layouts-default',
        region: 'horizontal-error',
        check: 'adds',
        tag: 'input',
        attributes: ['aria-describedby'],
        ...HEARD_HINT
    },
    {
        example: 'field-groups-default',
        region: 'checkboxes',
        check: 'adds',
        tag: 'fieldset',
        attributes: ['aria-describedby'],
        ...HEARD_HINT
    },
    {
        example: 'field-groups-default',
        region: 'radios',
        check: 'markup',
        from: `aria-describedby="f-seat-error">
    <legend class="field-label">Seat</legend>
    <div class="field-group">
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Window</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Aisle</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> No wish</label>
    </div>
    <p class="field-help">`,
        to: `aria-describedby="f-seat-help f-seat-error">
    <legend class="field-label">Seat</legend>
    <div class="field-group">
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Window</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Aisle</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> No wish</label>
    </div>
    <p class="field-help" id="f-seat-help">`,
        count: 1,
        ...HEARD_HINT
    },
    {
        example: 'field-groups-default',
        region: 'two-controls',
        check: 'adds',
        tag: 'div',
        attributes: ['aria-describedby'],
        ...HEARD_HINT
    }
] satisfies ExampleException[];
