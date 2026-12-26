/**
 * The types of `UiPanelWall` and `UiPanelWallQuote`: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run.
 */
import { UiPanelWall, UiPanelWallQuote, type UiPanelWallProps } from '@guebbit/vue-ui';

/** A list nobody may change, as an app's store gives it. */
const reviews: readonly { id: number; text: string }[] = [{ id: 1, text: 'Fast.' }];

/** Right. */
export const right = (all: UiPanelWallProps) => [
    <UiPanelWall {...all} id="reviews" style="color: red" onClick={() => undefined} />,
    <UiPanelWall
        items={reviews}
        label="Reviews"
        v-slots={{
            item: ({ item, index, copy }) => (
                <p id={copy ? undefined : `r${item.id.toFixed(0)}`}>{item.text.trim() + index}</p>
            )
        }}
    />,
    <UiPanelWall items={reviews} label="Reviews" itemKey={(item) => item.id.toFixed(0)} />,
    <UiPanelWall
        items={[]}
        label="Reviews"
        tracks={6}
        layout="rows"
        animate="always"
        paused
        onUpdate:paused={(value: boolean) => value}
        vars={{ duration: '9s', scale: 1.2, 'main-color': '255 82 120' }}
    />,
    <UiPanelWallQuote as="blockquote" quote="Fast." image={{ src: '/a.svg', alt: '' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- an item has no such field
    <UiPanelWall items={reviews} label="Reviews" itemKey={(item) => String(item.author)} />,
    <UiPanelWall
        items={reviews}
        label="Reviews"
        // @ts-expect-error -- an item has no such field
        v-slots={{ item: ({ item }) => String(item.author) }}
    />,
    // @ts-expect-error -- the cards are required
    <UiPanelWall label="Reviews" />,
    // @ts-expect-error -- the name is required
    <UiPanelWall items={reviews} />,
    // @ts-expect-error -- css-ui stops under the pointer, it cannot start there
    <UiPanelWall items={reviews} label="Reviews" animate="hover" />,
    // @ts-expect-error -- six at most
    <UiPanelWall items={reviews} label="Reviews" tracks={7} />,
    // @ts-expect-error -- the word is `layout`
    <UiPanelWall items={reviews} label="Reviews" variant="steep" />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelWall items={reviews} label="Reviews" color="brand" />,
    // @ts-expect-error -- the event sends yes or no
    <UiPanelWall items={reviews} label="Reviews" onUpdate:paused={(value: string) => value} />,
    // @ts-expect-error -- a colour is three numbers
    <UiPanelWall items={reviews} label="Reviews" vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- not in the closed list of tags
    <UiPanelWallQuote as="div" />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanelWallQuote image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- the colour is the wall's
    <UiPanelWallQuote color="primary" />
];
