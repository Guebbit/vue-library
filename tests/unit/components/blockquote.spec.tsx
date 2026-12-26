/**
 * `UiBlockquote`: what it draws as its cite, and the line break of the badge. That the markup equals
 * css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { UiBlockquote } from '@guebbit/vue-ui/blockquote';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({ components: { UiBlockquote }, template });

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the root', () => {
    it('takes what the app writes, beside its own', () => {
        const wrapper = mount(() => (
            <UiBlockquote id="q" class="mine" style="top: 1px" vars={{ padding: '2em' }} />
        ));

        expect(wrapper.attributes()).toEqual({
            id: 'q',
            class: 'blockquote mine',
            style: '--blockquote-padding: 2em; top: 1px;'
        });
    });

    it('has the address of the source as its native `cite`, never the name', () => {
        expect(htmlOf('<UiBlockquote cite="Ada" cite-url="/x">T</UiBlockquote>')).toBe(
            '<blockquote cite="/x" class="blockquote">T<cite>Ada</cite></blockquote>'
        );
        expect(htmlOf('<UiBlockquote cite="Ada">T</UiBlockquote>')).toBe(
            '<blockquote class="blockquote">T<cite>Ada</cite></blockquote>'
        );
    });

    it.each([
        ['a word', 'border="left"', 'blockquote border-left'],
        ['a list of one', `:border="['left']"`, 'blockquote border-left'],
        ['an empty list', ':border="[]"', 'blockquote']
    ])('takes %s in `border`', (_, attributes, classes) => {
        expect(htmlOf(`<UiBlockquote ${attributes}>T</UiBlockquote>`)).toBe(
            `<blockquote class="${classes}">T</blockquote>`
        );
    });
});

describe('the cite', () => {
    it.each([
        ['the slot before the prop', '<b>Slot</b>', 'cite="Prop"', '<cite><b>Slot</b></cite>'],
        ['the prop for an empty slot', '<b v-if="false" />', 'cite="Prop"', '<cite>Prop</cite>'],
        ['nothing for an empty slot alone', '<b v-if="false" />', '', ''],
        ['nothing for an empty prop', '<!-- none -->', 'cite=""', '']
    ])('is %s', (_, slot, attributes, drawn) => {
        expect(
            htmlOf(
                `<UiBlockquote ${attributes}><template #default>T</template><template #cite>${slot}</template></UiBlockquote>`
            )
        ).toBe(`<blockquote class="blockquote">T${drawn}</blockquote>`);
    });

    it('has a line of its own as a badge, unless it is aligned', async () => {
        const wrapper = mount(UiBlockquote, { props: { cite: 'Ada', citeTag: true } });
        expect(wrapper.find('br + cite').exists()).toBe(true);

        await wrapper.setProps({ citeAlign: 'right' });
        expect(wrapper.find('br').exists()).toBe(false);

        await wrapper.setProps({ citeAlign: undefined });
        expect(wrapper.find('br + cite').exists()).toBe(true);
    });

    it.each(['cite=""', ''])('leaves no line behind without words: %s', (attributes) => {
        expect(htmlOf(`<UiBlockquote cite-tag ${attributes}>T</UiBlockquote>`)).toBe(
            '<blockquote class="blockquote cite-tag">T</blockquote>'
        );
    });
});

describe('`quotePlacement`', () => {
    it('warns once without `quotes`, and still writes its class', () => {
        const warnings = collectWarnings();
        const quote = '<UiBlockquote quote-placement="center">T</UiBlockquote>';

        expect(htmlOf(`<div>${quote}${quote}</div>`)).toContain('class="blockquote center-quote"');
        expect(warnings).toEqual([expect.stringContaining('`quotes` is not set')]);
    });

    it('does not warn with them', () => {
        const warnings = collectWarnings();

        htmlOf('<UiBlockquote quotes="both" quote-placement="center">T</UiBlockquote>');
        expect(warnings).toEqual([]);
    });
});
