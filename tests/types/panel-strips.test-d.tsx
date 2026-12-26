/**
 * The types of `UiPanelStrips`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run.
 */
import {
    UiPanelStrips,
    type UiPanelStripsItem,
    type UiPanelStripsLinkItem,
    type UiPanelStripsPlainItem,
    type UiPanelStripsProps
} from '@guebbit/vue-ui';

const texts = [{ title: 'A', text: 'x' }, { title: 'B' }];

const links = [
    { title: 'A', href: '/a' },
    { title: 'B', to: '/b', current: true }
];

const words = [
    { title: 'A', value: 'a' },
    { title: 'B', value: 'b' }
];

const exact: { title: string; value: 'a' | 'b' }[] = [{ title: 'A', value: 'a' }];

const counted = [{ title: 'A', value: 1 }];

const typedLinks: UiPanelStripsLinkItem[] = [{ title: 'A', to: '/a' }];

const typedTexts: UiPanelStripsPlainItem[] = [{ title: 'A', active: true }];

/** A list of any kind belongs to no mode. */
const anyKind: UiPanelStripsItem[] = [];

/** An app's own list, with more fields than ours. */
const cards = [{ id: 7, title: 'A' }];

const spread: UiPanelStripsProps = { mode: 'links', label: 'L', items: links };

/** Right. */
export const right = () => [
    <UiPanelStrips items={texts} animate="hover" shape="slanted" />,
    <UiPanelStrips mode="plain" label="L" items={typedTexts} onClick={() => undefined} />,
    <UiPanelStrips mode="links" label="L" items={links} class="x" id="y" />,
    <UiPanelStrips mode="links" label="L" items={typedLinks} />,
    <UiPanelStrips items={texts} itemKey={(item) => item.title} />,
    <UiPanelStrips mode="links" label="L" items={links} itemKey={(_item, index) => index} />,
    <UiPanelStrips items={cards} itemKey={(item) => item.id} />,
    <UiPanelStrips mode="links" aria-labelledby="heading" items={links} />,
    <UiPanelStrips mode="choice" aria-labelledby="heading" items={words} />,
    <UiPanelStrips mode="choice" label="L" items={words} modelValue="a" />,
    <UiPanelStrips mode="choice" label="L" items={exact} modelValue={exact[0]?.value} />,
    <UiPanelStrips
        mode="choice"
        label="L"
        items={counted}
        modelValue={1}
        onUpdate:modelValue={(value: number) => value}
    />,
    <UiPanelStrips mode="choice" label="L" items={words} modelValue={null} name="n" form="f" />,
    <UiPanelStrips mode="choice" label="L" items={words} required vars={{ gap: '0px', grow: 3 }} />,
    <UiPanelStrips {...spread} />,
    <UiPanelStrips
        items={texts}
        v-slots={{ media: ({ item, index }) => <img src={item.title} alt={String(index)} /> }}
    />
];

/** One wrong thing each: a mix of modes. */
export const mixed = () => [
    // @ts-expect-error -- a link needs an address
    <UiPanelStrips mode="links" label="L" items={[{ title: 'A' }]} />,
    // @ts-expect-error -- a ready-made list of texts is no list of links
    <UiPanelStrips mode="links" label="L" items={texts} />,
    // @ts-expect-error -- choices are no links
    <UiPanelStrips mode="links" label="L" items={words} />,
    // @ts-expect-error -- links need a name for the gallery
    <UiPanelStrips mode="links" items={links} />,
    // @ts-expect-error -- links hold no value
    <UiPanelStrips mode="links" label="L" items={links} modelValue="a" />,
    // @ts-expect-error -- links are not sent with a form
    <UiPanelStrips mode="links" label="L" items={links} name="n" />,
    // @ts-expect-error -- a choice needs a name for the gallery
    <UiPanelStrips mode="choice" items={words} />,
    // @ts-expect-error -- links are no choices
    <UiPanelStrips mode="choice" label="L" items={links} />,
    // @ts-expect-error -- a choice needs a value
    <UiPanelStrips mode="choice" label="L" items={texts} />,
    // @ts-expect-error -- plain strips are no links
    <UiPanelStrips items={links} />,
    // @ts-expect-error -- plain strips are no choices
    <UiPanelStrips items={words} />,
    // @ts-expect-error -- plain strips hold no value
    <UiPanelStrips items={texts} modelValue="a" />,
    // @ts-expect-error -- `required` asks for a choice
    <UiPanelStrips items={texts} required />,
    // @ts-expect-error -- nothing says which mode the list is for
    <UiPanelStrips mode="choice" label="L" items={anyKind} />
];

/** One wrong thing each: values and words. */
export const wrong = () => [
    // @ts-expect-error -- a choice has its `value` for a key
    <UiPanelStrips mode="choice" label="L" items={words} itemKey={() => 1} />,
    // @ts-expect-error -- the app's item has no such field
    <UiPanelStrips items={cards} itemKey={(item) => String(item.key)} />,
    // @ts-expect-error -- a number beside texts
    <UiPanelStrips mode="choice" label="L" items={words} modelValue={1} />,
    // @ts-expect-error -- a text beside numbers
    <UiPanelStrips mode="choice" label="L" items={counted} modelValue="a" />,
    <UiPanelStrips
        mode="choice"
        label="L"
        modelValue={exact[0]?.value}
        // @ts-expect-error -- a list with a value outside the bound type
        items={[{ title: 'C', value: 'c' }]}
    />,
    <UiPanelStrips
        mode="choice"
        label="L"
        items={counted}
        modelValue={1}
        // @ts-expect-error -- a listener for another type
        onUpdate:modelValue={(value: string) => value}
    />,
    // @ts-expect-error -- no such mode
    <UiPanelStrips mode="tabs" items={texts} />,
    // @ts-expect-error -- `items` is required
    <UiPanelStrips />,
    // @ts-expect-error -- the three shapes are its own
    <UiPanelStrips items={texts} shape="pill" />,
    // @ts-expect-error -- `hover` only
    <UiPanelStrips items={texts} animate="always" />,
    // @ts-expect-error -- a role nobody declared
    <UiPanelStrips items={texts} color="brand" />,
    // @ts-expect-error -- the field is `title`
    <UiPanelStrips items={[{ titel: 'A' }]} />,
    // @ts-expect-error -- the field is `text`, in a literal too
    <UiPanelStrips items={[{ title: 'A', txt: 'x' }]} />,
    // @ts-expect-error -- a picture needs `alt`
    <UiPanelStrips items={[{ title: 'A', image: { src: '/a.svg' } }]} />,
    // @ts-expect-error -- a length with its unit
    <UiPanelStrips items={texts} vars={{ gap: 0 }} />,
    // @ts-expect-error -- `grow` counts closed strips
    <UiPanelStrips items={texts} vars={{ grow: '5px' }} />,
    // @ts-expect-error -- css-ui wants one line of text for a title
    <UiPanelStrips items={texts} v-slots={{ title: () => 'x' }} />
];
