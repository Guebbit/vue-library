/**
 * The types of `UiHighlightLine`: those of its host come with it. Compiled by
 * `npm run type-check`, never run. A tag that does not exist is no error: Vue's own types take any.
 */
import { UiButton, UiHighlightLine } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiHighlightLine position="bottom" animate="hover" from="center" />,
    <UiHighlightLine position="middle" animate="always" from="start" as="s" />,
    <UiHighlightLine position="left" animate="active" active from="afar" />,
    <UiHighlightLine position="full" from="afar-start" color="primary" />,
    <UiHighlightLine position="bottom" href="/x" current />,
    <UiHighlightLine position="bottom" as="a" href="/x" target="_blank" />,
    <UiHighlightLine position="bottom" to={{ name: 'home' }} />,
    <UiHighlightLine
        position="bottom"
        as={UiButton}
        variant="tonal"
        onClick={(event: MouseEvent) => event.preventDefault()}
        v-slots={{ icon: () => <svg /> }}
    />,
    <UiHighlightLine position="bottom" vars={{ 'main-color': '0 188 212', distance: '2px' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- without a position there is no line
    <UiHighlightLine animate="hover" />,
    // @ts-expect-error -- no such word
    <UiHighlightLine position="under" />,
    // @ts-expect-error -- no such word
    <UiHighlightLine position="bottom" from="end" />,
    // @ts-expect-error -- the line has no `once`
    <UiHighlightLine position="bottom" animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiHighlightLine position="bottom" color="brand" />,
    // @ts-expect-error -- css-ui calls it `size`
    <UiHighlightLine position="bottom" vars={{ thickness: '2px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiHighlightLine position="bottom" vars={{ 'main-color': '#036' }} />,
    // @ts-expect-error -- the words of the host are checked too
    <UiHighlightLine position="bottom" as={UiButton} variant="ghost" />,
    // @ts-expect-error -- the word of another effect
    <UiHighlightLine position="bottom" motion="fill" />,
    // @ts-expect-error -- the types follow the tag, and a span has no `target`
    <UiHighlightLine position="bottom" href="/x" target="_blank" />
];
