/**
 * `UiProgressCircularSvg`: its value, and the picture and the word in its middle. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`; the number is `progress.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import {
    UiProgressCircularSvg,
    type UiProgressCircularSvgProps
} from '@guebbit/vue-ui/progress-circular-svg';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const RANGE = 'UiProgressCircularSvg: `value` goes from 0 to 100.';

const NO_NUMBER =
    'UiProgressCircularSvg: `value` is not a number, so no progress is shown. Is it a division by zero?';

/** What the ring draws and what it tells a screen reader. */
const shown = (wrapper: VueWrapper) => ({
    drawn: wrapper.attributes('style'),
    read: wrapper.attributes('aria-valuenow')
});

/** The middle of a ring in an app's template, without Vue's comments. */
const middleOf = (attributes: string, content = ''): string =>
    mount({
        components: { UiProgressCircularSvg },
        template: `<UiProgressCircularSvg :value="60" label="Upload" ${attributes}>${content}</UiProgressCircularSvg>`
    })
        .get('.progress-bar-header')
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the value', () => {
    it.each([
        [0, 0, []],
        [28.999999, 29, []],
        [99.6, 99, []],
        [100.0001, 100, [RANGE]],
        [-3, 0, [RANGE]],
        [250, 100, [RANGE]]
    ])('%d is drawn and read as %d', (value, number, expected) => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <UiProgressCircularSvg value={value} label="Upload" />);

        expect(shown(wrapper)).toEqual({
            drawn: `--progress-circular-svg-value: ${number};`,
            read: String(number)
        });
        expect(warnings).toEqual(expected);
    });

    it('moves the same ring, and leaves nothing while it is no number', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(UiProgressCircularSvg, { props: { value: 60, label: 'Upload' } });
        const nodes = wrapper.findAll('div, path').map(({ element }) => element);
        expect(nodes).toHaveLength(4);

        for (const value of [NaN, Infinity]) {
            await wrapper.setProps({ value });
            expect(wrapper.attributes()).toMatchObject({
                role: 'progressbar',
                'aria-label': 'Upload'
            });
            expect(
                Object.keys(wrapper.attributes()).filter((name) => name.startsWith('aria-value'))
            ).toEqual([]);
            expect(wrapper.attributes('style') ?? '').toBe('');
        }

        await wrapper.setProps({ value: 70 });
        expect(shown(wrapper)).toEqual({
            drawn: '--progress-circular-svg-value: 70;',
            read: '70'
        });
        expect(wrapper.findAll('div, path').map(({ element }) => element)).toEqual(nodes);
        expect(warnings).toEqual([NO_NUMBER]);
    });
});

describe('the middle', () => {
    const image = `:image="{ src: '/a.svg', alt: '' }"`;
    const picture = '<img src="/a.svg" alt="">';

    it.each([
        ['nothing', '', '', ''],
        ['the picture before the word', `caption="Used" ${image}`, '', `${picture}<div>Used</div>`],
        ['no word for a blank one', 'caption=" "', '', ''],
        ['no word for a comment', '', '<template #caption><!-- later --></template>', ''],
        [
            'the props where the slots draw nothing',
            `caption="Used" ${image}`,
            '<template #caption><b v-if="false" /></template><template #media><!-- --></template>',
            `${picture}<div>Used</div>`
        ],
        [
            'the slots before the props',
            `caption="Used" ${image}`,
            '<template #caption>Sent</template><template #media><img src="/b.svg" alt=""></template>',
            '<img src="/b.svg" alt=""><div>Sent</div>'
        ]
    ])('holds %s', (_name, attributes, content, expected) => {
        expect(middleOf(attributes, content)).toBe(
            `<div class="progress-bar-header">${expected}</div>`
        );
    });
});

it('misses a blank label once, and writes none', () => {
    const warnings = collectWarnings();
    const wrapper = mount(() => <UiProgressCircularSvg value={60} label=" " />);
    mount(() => <UiProgressCircularSvg value={60} label="" />);

    expect(wrapper.attributes()).not.toHaveProperty('aria-label');
    expect(warnings).toEqual([
        'UiProgressCircularSvg: `label` is empty: say what is measured, or a screen reader reads a number without a meaning.'
    ]);
});

it('puts what the app writes on the root, beside its own', () => {
    const wrapper = mount(() => (
        <UiProgressCircularSvg
            value={60}
            label="Upload"
            id="ring"
            class="mine"
            style="margin: 1px"
            vars={{ size: '7rem' }}
            aria-valuetext="3 of 5"
            aria-disabled="true"
        />
    ));

    expect(wrapper.attributes()).toMatchObject({
        id: 'ring',
        class: 'progress-circular-svg mine',
        style: '--progress-circular-svg-size: 7rem; --progress-circular-svg-value: 60; margin: 1px;',
        'aria-valuetext': '3 of 5',
        'aria-disabled': 'true'
    });
});

it('says nothing about `disabled` by itself', () => {
    const wrapper = mount(() => <UiProgressCircularSvg value={60} label="Upload" disabled />);

    expect(wrapper.classes()).toContain('disabled');
    expect(wrapper.attributes()).not.toHaveProperty('aria-disabled');
});

it.each<Partial<UiProgressCircularSvgProps>>([
    {},
    { caption: 'Used', image: { src: '/a.svg', alt: '' } }
])('is woken up as the server drew it: %o', async (props) => {
    const { html, unmount } = await hydrate(() => (
        <UiProgressCircularSvg value={60} label="Upload" {...props} />
    ));

    expect(html).toContain('aria-valuenow="60"');
    unmount();
});
