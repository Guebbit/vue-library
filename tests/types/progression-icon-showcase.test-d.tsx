/**
 * The types of `UiProgressionIconShowcase`: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run.
 */
import { type ShowcaseItem, UiProgressionIconShowcase } from '@guebbit/vue-ui';

const picture = { src: '/a.svg', alt: '' };

const asConst = ['A', picture, 'B'] as const;

const typed: [ShowcaseItem, ShowcaseItem, ShowcaseItem] = ['A', 'B', 'C'];

const loose: string[] = ['A', 'B', 'C'];

/** Right. */
export const right = () => [
    <UiProgressionIconShowcase items={['A', 'B', 'C']} />,
    <UiProgressionIconShowcase items={asConst} />,
    <UiProgressionIconShowcase items={typed} />,
    <UiProgressionIconShowcase items={['A', picture, 'B']} />,
    <UiProgressionIconShowcase
        items={['a', 'b', 'c']}
        v-slots={{
            item: ({ item, index }: { item: ShowcaseItem; index: number }) =>
                typeof item === 'string' ? item.toUpperCase() + String(index) : item.alt
        }}
    />,
    <UiProgressionIconShowcase items={['A', 'B', 'C']} animate="hover" />,
    <UiProgressionIconShowcase items={['A', 'B', 'C']} animate="active" />,
    <UiProgressionIconShowcase items={['A', 'B', 'C']} animate="always" />,
    <UiProgressionIconShowcase items={['A', 'B', 'C']} animate="once" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- two items, one is missing
    <UiProgressionIconShowcase items={['A', 'B']} />,
    // @ts-expect-error -- four items, one too many
    <UiProgressionIconShowcase items={['A', 'B', 'C', 'D']} />,
    // @ts-expect-error -- a loose list may have any length
    <UiProgressionIconShowcase items={loose} />,
    // @ts-expect-error -- required
    <UiProgressionIconShowcase label="Loading" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiProgressionIconShowcase items={['A', { src: '/a.svg' }, 'B']} />,
    // @ts-expect-error -- a number is no text
    <UiProgressionIconShowcase items={[1, 2, 3]} />,
    // @ts-expect-error -- no such word
    <UiProgressionIconShowcase items={['A', 'B', 'C']} animate="loop" />,
    // @ts-expect-error -- a role nobody declared
    <UiProgressionIconShowcase items={['A', 'B', 'C']} color="brand" />,
    // @ts-expect-error -- a length needs its unit
    <UiProgressionIconShowcase items={['A', 'B', 'C']} vars={{ size: 80 }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiProgressionIconShowcase items={['A', 'B', 'C']} vars={{ surface: '#fff' }} />
];
