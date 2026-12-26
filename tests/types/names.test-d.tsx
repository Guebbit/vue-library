/**
 * A component that needs a name takes `label`, or `aria-labelledby` with the id of a heading that is
 * there already; with neither it is an error. And `as` takes a tag, but no word that is none.
 */
import {
    UiButtonGroup,
    UiCardCountdown,
    UiHighlightLine,
    UiInputSelectTags,
    UiPanelStrips,
    UiPanelWall,
    UiProgressCircularCss,
    UiProgressCircularSvg
} from '@guebbit/vue-ui';

const links = [{ title: 'Rome', href: '/rome' }];

const quotes = [{ id: 1, quote: 'Fast.' }];

export const named = [
    <UiButtonGroup label="Align" />,
    <UiButtonGroup aria-labelledby="heading" />,
    <UiCardCountdown label="Sale" />,
    <UiCardCountdown aria-labelledby="heading" />,
    <UiPanelStrips mode="links" label="Places" items={links} />,
    <UiPanelStrips mode="links" aria-labelledby="heading" items={links} />,
    <UiPanelWall label="Reviews" items={quotes} />,
    <UiPanelWall aria-labelledby="heading" items={quotes} />,
    <UiProgressCircularCss value={40} label="Upload" />,
    <UiProgressCircularCss value={40} aria-labelledby="heading" />,
    <UiProgressCircularSvg value={40} label="Upload" />,
    <UiProgressCircularSvg value={40} aria-labelledby="heading" />
];

export const nameless = [
    // @ts-expect-error -- neither name
    <UiButtonGroup />,
    // @ts-expect-error -- neither name
    <UiCardCountdown />,
    // @ts-expect-error -- neither name
    <UiPanelStrips mode="links" items={links} />,
    // @ts-expect-error -- neither name
    <UiPanelWall items={quotes} />,
    // @ts-expect-error -- neither name
    <UiProgressCircularCss value={40} />,
    // @ts-expect-error -- neither name
    <UiProgressCircularSvg value={40} />
];

/** A list nobody may change is as good as another. */
const tags: readonly string[] = ['a', 'b'];

export const readonlyTags = <UiInputSelectTags modelValue={tags} />;

const Link = (_props: { href: string }) => <a />;

export const hosts = [
    <UiHighlightLine position="top" as="span" />,
    <UiHighlightLine position="top" as="my-element" />,
    <UiHighlightLine position="top" as={Link} href="/x" />
];

// @ts-expect-error -- `buton` is no tag
export const typo = <UiHighlightLine position="top" as="buton" />;
