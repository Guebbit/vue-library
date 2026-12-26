/**
 * The types of `UiCardFan` and `UiCardFanCard`: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import {
    UiCardFan,
    UiCardFanCard,
    type UiCardFanCardProps,
    type UiCardFanItem,
    type UiCardFanProps
} from '@guebbit/vue-ui';

const walks = [{ title: 'Lake', href: '#lake', price: 40 }] as const;

const image = { src: '/a.svg', alt: '' };

/** Right. */
export const right = (fan: UiCardFanProps, items: UiCardFanItem[], card: UiCardFanCardProps) => [
    <UiCardFan {...fan} id="walks" onClick={() => undefined} />,
    <UiCardFan items={items} label="Walks" closed vars={{ angle: '4deg', overlap: 0.4 }} />,
    <UiCardFan
        items={walks}
        itemKey={(item) => item.price}
        v-slots={{ item: ({ item, current }) => (current ? 'Here' : item.price.toFixed(2)) }}
    />,
    <UiCardFanCard {...card} href="/lake" target="_blank" />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the cards are required
    <UiCardFan label="Walks" />,
    // @ts-expect-error -- a card has a `title`
    <UiCardFan items={[{ text: 'Row out' }]} />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardFan items={[{ title: 'Lake', image: '/a.svg' }]} />,
    // @ts-expect-error -- a picture needs `alt`
    <UiCardFan items={[{ title: 'Lake', image: { src: '/a.svg' } }]} />,
    // @ts-expect-error -- no such field on these items
    <UiCardFan items={walks} v-slots={{ item: ({ item }) => typeof item.nope }} />,
    // @ts-expect-error -- no such field on these items
    <UiCardFan items={walks} itemKey={(item) => typeof item.nope} />,
    // @ts-expect-error -- the fan always answers to the pointer
    <UiCardFan items={walks} animate="hover" />,
    // @ts-expect-error -- one of its cards is up, not the fan
    <UiCardFan items={walks} active />,
    // @ts-expect-error -- a role nobody declared
    <UiCardFan items={walks} color="brand" />,
    // @ts-expect-error -- css-ui's own variable
    <UiCardFan items={walks} vars={{ index: 1 }} />,
    // @ts-expect-error -- an angle has a unit
    <UiCardFan items={walks} vars={{ angle: 5 }} />,
    // @ts-expect-error -- a share is a number
    <UiCardFan items={walks} vars={{ overlap: '45%' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardFan items={walks} vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- a bare address hides a missing `alt`
    <UiCardFanCard image="/a.svg" />,
    // @ts-expect-error -- css-ui draws the title as `<strong>`, no heading
    <UiCardFanCard image={image} headingLevel={2} />,
    // @ts-expect-error -- the fan writes the `<li>`
    <UiCardFanCard as="li" />,
    // @ts-expect-error -- the role is the fan's
    <UiCardFanCard color="primary" />,
    // @ts-expect-error -- up is the slot, not the card
    <UiCardFanCard active />
];
