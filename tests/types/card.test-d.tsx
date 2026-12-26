/**
 * The types of `UiCard` and of the rows it shares: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import { UiCard } from '@guebbit/vue-ui';
import { cardRows, cardVars } from '../../src/components/card/card-base.options';
import type { OptionTable, OptionValue, Vars, VarTable } from '../../src/internal/index';

const picture = { src: '/a.svg', alt: '' };

/** Right. */
export const right = () => [
    <UiCard variant="tonal" shape="rounded" color="primary" title="T" headingLevel={2} />,
    <UiCard border={{ when: 'hover' }} />,
    <UiCard
        border={[
            { side: 'top', when: 'always' },
            { side: 'bottom', when: 'always' }
        ]}
    />,
    <UiCard href="/x" target="_blank" current />,
    <UiCard to={{ name: 'home' }} />,
    <UiCard
        image={{
            ...picture,
            fetchpriority: 'high',
            decoding: 'async',
            crossorigin: 'anonymous',
            referrerpolicy: 'no-referrer'
        }}
    />,
    <UiCard image={{ ...picture, loading: 'lazy' }} activeImage={picture} direction="media-left" />,
    <UiCard vars={{ 'main-color': 'var(--x)', 'tonal-opacity': '12%', 'overlay-opacity': 0.4 }} />,
    <UiCard contentAttrs={{ class: 'mine', id: 'c' }} tabindex={0} as="li" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- no handler among the attributes
    <UiCard image={{ src: '/a.svg', alt: '', onLoad: () => undefined }} />,
    // @ts-expect-error -- no such word
    <UiCard variant="ghost" />,
    // @ts-expect-error -- css-ui's Card has no `once`
    <UiCard animate="once" />,
    // @ts-expect-error -- css-ui's Card has large corners alone
    <UiCard shape="pill" />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCard image="/a.svg" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCard image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- a side alone does not say when
    <UiCard border="left" />,
    // @ts-expect-error -- it needs `when`
    <UiCard border={{ side: 'left' }} />,
    // @ts-expect-error -- a role nobody declared
    <UiCard color="brand" />,
    // @ts-expect-error -- a heading inside a button is lost
    <UiCard as="button" />,
    // @ts-expect-error -- HTML has six levels
    <UiCard headingLevel={7} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCard vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a private variable
    <UiCard vars={{ edge: '1px' }} />,
    // @ts-expect-error -- the picture is above by itself
    <UiCard direction="media-top" />
];

/** Another card's table, with the rows its own css-ui page lists. */
export const options = {
    variant: cardRows.variant,
    shape: cardRows.shape,
    direction: { 'media-right': cardRows.direction['media-right'] }
} as const satisfies OptionTable;

/** Its variables, under its own prefix. */
export const vars = { prefix: 'card-x', names: { ...cardVars.names } } as const satisfies VarTable;

/** The words arrive as they are written, and only those taken. */
export const words: {
    variant: OptionValue<typeof options, 'variant'>;
    direction: OptionValue<typeof options, 'direction'>;
    vars: Vars<typeof vars>;
}[] = [
    { variant: 'outlined', direction: 'media-right', vars: { padding: '4px' } },
    // @ts-expect-error -- `tonal` is Card's alone
    { variant: 'tonal', direction: 'media-right', vars: {} },
    // @ts-expect-error -- a word it did not take
    { variant: 'plain', direction: 'row', vars: {} },
    // @ts-expect-error -- so is its variable
    { variant: 'plain', direction: 'media-right', vars: { 'tonal-opacity': '12%' } }
];
