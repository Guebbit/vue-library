import { h } from 'vue';
import {
    UiButton,
    type UiButtonProps,
    UiCardFan
} from '@guebbit/vue-ui';

const photos = [
    {
        id: 7,
        title: 'Harbour',
        href: '#harbour',
        image: { src: '/art/card-fan-coast.svg', alt: '' }
    },
    {
        id: 9,
        title: 'Market',
        href: '#market',
        image: { src: '/art/card-fan-dune.svg', alt: '' }
    }
];

/** `h()` takes a whole object of props. */
export const SaveButton = (props: UiButtonProps) =>
    h(UiButton, props, () => 'Save');

/**
 * JSX knows the type of an item: `id` is a number here. In `h()`
 * write `(photo: Photo) => photo.id`.
 */
export const PhotoFan = () => (
    <UiCardFan items={photos} itemKey={({ id }) => id} label="Photos" />
);
