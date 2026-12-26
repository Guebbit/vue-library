import type { ExampleException } from '../types';

/** Every region css-ui draws, each with a drawing of its own. */
const REGIONS = [
    ...['front', 'back', 'hover', 'active', 'disabled', 'elevated'].map((region) => ({
        example: 'card-credit-regular-default',
        region
    })),
    { example: 'card-credit-email-default', region: 'email' },
    { example: 'card-credit-email-primary', region: 'email' }
];

const ACCEPTED = { by: 'architect', on: '2026-12-25' } as const;

const UNSTYLED = {
    check: 'markup',
    to: '',
    count: 1,
    reason: 'no css of css-ui names this class',
    endsWhen: 'the drawing is without it',
    accepted: ACCEPTED
} as const;

const exceptions: ExampleException[] = [
    {
        example: '*',
        check: 'adds',
        tag: 'div',
        attributes: ['role', 'aria-label', 'aria-hidden'],
        reason: 'without them a screen reader meets two pictures without a name, and the texts of both sides',
        endsWhen: 'its examples name the card and hide the drawing',
        accepted: ACCEPTED
    },
    {
        example: 'card-credit-regular-default',
        region: 'hover',
        check: 'markup',
        from: 'role="group"',
        to: 'role="img"',
        count: 1,
        reason: 'a group says "look inside", and what is inside is hidden',
        endsWhen: 'the example says `img` too',
        accepted: ACCEPTED
    },
    ...REGIONS.flatMap((region): ExampleException[] => [
        { ...UNSTYLED, ...region, from: ' class="top-card"' },
        { ...UNSTYLED, ...region, from: 'svg-label-holder ' }
    ]),
    ...REGIONS.filter(({ region }) => region === 'email').map((region): ExampleException => ({
        ...region,
        check: 'markup',
        from: '>10/25<',
        to: '><',
        count: 1,
        reason: 'in email mode there is no date: css-ui hides one that nobody gave',
        endsWhen: 'the example leaves the date out',
        accepted: ACCEPTED
    })),
    ...['vue-turn', 'vue-saved'].flatMap((example) =>
        (['light', 'dark'] as const).map((surface): ExampleException => ({
            example,
            check: 'axe',
            rule: 'label-content-name-mismatch',
            surface,
            count: 1,
            reason: 'the drawn words are a picture of a card, not the label of the button or link: read out, the number would come digit by digit',
            endsWhen: 'axe passes over texts with `aria-hidden`',
            accepted: ACCEPTED
        }))
    )
];

export default exceptions;
